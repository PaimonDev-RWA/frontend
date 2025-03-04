'use client';

import WalletIcon from '@/assets/icons/wallet.svg';
import { truncatePoolAddress } from '@/utils/address';
import { Trans } from '@lingui/macro';
import WalletDialog from './WalletDialog';
import React from 'react';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useGlobalStatus } from '@/utils/useGlobalStatus';
import { Loading } from '@dodoex/icons';
import Tooltip from '../Tooltip';
import { TransactionList } from './ActivityList';
import { useTransactionList } from '@/hooks/useTransactionList';
import { SINGLE_CHAIN_ID } from '@/constants/config';

function WalletPendingBtn(props: React.PropsWithChildren) {
  const { account } = useWalletStore();
  const chainId = SINGLE_CHAIN_ID;
  const fetchTransactionQuery = useTransactionList({
    account,
    chainId,
  });
  const len = fetchTransactionQuery.pendingList.length;
  if (!len) return <>{props.children}</>;
  return (
    <Tooltip
      placement="bottom-end"
      title={
        <div className="w-[382px] overflow-y-auto">
          <TransactionList
            account={account}
            isLoading={
              fetchTransactionQuery.isLoading || fetchTransactionQuery.isPending
            }
            list={fetchTransactionQuery.pendingList}
          />
        </div>
      }
    >
      <button
        className="btn gap-2 primary"
        onClick={() => useGlobalStatus.setState({ openConnectWallet: true })}
      >
        <WalletIcon />
        {len}&nbsp;
        <Trans>pending...</Trans>
        <Loading className="w-5 text-primaryContract animate-spin" />
      </button>
    </Tooltip>
  );
}

let complycube = {};

function startVerification() {
  complycube = ComplyCube.mount({
    token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXlsb2FkIjoiWlRnd1lXVmlZamMzT0RCak9EUm1aalJtT0dKaVltTTRPR05sTlRReE9HVXdOR0UwTnpVeU1tTXpNakpqTldZd1pUVTFZakE1WldNek56UTRZemswTVdVMk5USmhPRFprTVRZM01UTTJObVk1WXpoak0yRXdNVFpqTm1Zd056TmxNVFU1TVRSa01HTTVOREUzWkRNNE16RmlaVGhrTTJVelkySTRObVpqWkdJNE5qZzBOek15TW1KaE9EVTBNekJtWldRM05qQmhOR1F5WVRrNFptVmpPVE13WkRWbE1XUTVNMk5qTmpOaU4yRXpZV05sWkRjMk5HWXhaakE0WkdSak16QmhOV1ppTURjNU5qazVOV0ZqT0RObU5tVTNNVGN6TURrNFl6QXpZbVJpTldVd05tTTNPV0UxT0RjeU5qazFPVEF6TmpFM09XWXdZemRqT0RneE5EQTJZVE0yTURNeVpUZGxZVGd5TlRNek0ySmpZVFpoT1RWbU16TXdNbVU1IiwidXJscyI6eyJhcGkiOiJodHRwczovL2FwaS5jb21wbHljdWJlLmNvbSIsInN5bmMiOiJ3c3M6Ly94ZHMuY29tcGx5Y3ViZS5jb20iLCJjcm9zc0RldmljZSI6Imh0dHBzOi8veGQuY29tcGx5Y3ViZS5jb20ifSwib3B0aW9ucyI6eyJoaWRlQ29tcGx5Q3ViZUxvZ28iOmZhbHNlLCJlbmFibGVDdXN0b21Mb2dvIjp0cnVlLCJlbmFibGVUZXh0QnJhbmQiOnRydWUsImVuYWJsZUN1c3RvbUNhbGxiYWNrcyI6dHJ1ZSwiZW5hYmxlTmZjIjpmYWxzZSwiaWRlbnRpdHlDaGVja0xpdmVuZXNzQXR0ZW1wdHMiOjUsImRvY3VtZW50SW5mbGlnaHRUZXN0QXR0ZW1wdHMiOjIsIm5mY1JlYWRBdHRlbXB0cyI6NSwiZW5hYmxlQWRkcmVzc0F1dG9jb21wbGV0ZSI6dHJ1ZSwiZW5hYmxlV2hpdGVMYWJlbGluZyI6ZmFsc2V9LCJpYXQiOjE3NDEwODY1ODksImV4cCI6MTc0MTA5MDE4OX0.7w681SHtlHwWrcFIPJnZS1WoN3ruU4s8AazzCkulRdY',
    containerId: 'complycube-mount',
    stages: [
      {
        name: 'intro',
        options: {
          heading: 'We need to verify your identity',
          message: [
            'In order to open an account, we need to check a few things.',
            'This will take only a moment',
          ],
          startButtonText: 'Start Verification',
        },
      },
      'userConsentCapture',
      // {
      //   name: 'documentCapture',
      //   options: {
      //     crossDeviceOnly: true,
      //     documentTypes: {
      //       passport: true,
      //       driving_license: false,
      //       national_identity_card: true,
      //       residence_permit: {
      //         country: 'GB',
      //       },
      //     },
      //   },
      // },
      // {
      //   name: 'faceCapture',
      //   options: {
      //     mode: 'video',
      //   },
      // },
      {
        name: 'poaCapture',
        options: {
          documentTypes: {
            bank_statement: true,
            utility_bill: false,
          },
        },
      },
      {
        name: 'completion',
        options: {
          heading: 'Thank you for completing the process',
          message: ['we will get in touch shortly'],
        },
      },
    ],
    onComplete: function (data) {
      // Using the data attributes returned, request your
      // backend server to perform the necessary ComplyCube checks
      console.info('Capture complete');
    },
    onModalClose: function () {
      // Handle the modal closure attempt
      //Close the modal
      complycube.updateSettings({ isModalOpen: false });
    },
    onError: function ({ type, message }) {
      if (type === 'token_expired') {
        // Request a new SDK token
      } else {
        // Handle other errors
        console.error(message);
      }
    },
  });
}

export default function ConnectWalletBtn() {
  const account = useWalletStore((state) => state.account);
  const open = useGlobalStatus((state) => state.openConnectWallet);

  if (account) {
    return (
      <button
        className="btn gap-2 bg-paperDarkContrast text-sm h-10 pr-4"
        onClick={() => startVerification()}
      >
        Start verification
      </button>
    );
  }

  return (
    <>
      <WalletPendingBtn>
        <button
          className="btn gap-2 bg-paperDarkContrast text-sm h-10 pr-4"
          onClick={() => useGlobalStatus.setState({ openConnectWallet: true })}
        >
          <WalletIcon />
          {account ? (
            truncatePoolAddress(account)
          ) : (
            <Trans>Connect a wallet</Trans>
          )}
        </button>
      </WalletPendingBtn>
      <WalletDialog
        open={open}
        onClose={() => useGlobalStatus.setState({ openConnectWallet: false })}
      />
    </>
  );
}
