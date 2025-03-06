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
        className="btn gap-2 primary text-sm h-10"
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
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXlsb2FkIjoiWlRnd1lXVmlZamMzT0RCak9EUm1aalJtT0dKaVltTTRPR05sTlRReE9HVXdOR0UwTnpVeU1tTXpNakpqTldZd1pUVTFZakE1WldNek56UTRZemswTVRrM1pXSmlaVGMxTm1VNVl6QXhOR014WkRobVl6Um1ZbUpoTURSaU9EQXdOVGt3TmpRMk5ERXhZekExTXpsbVltVTVaVFV3WTJZMFlqYzNOamszWkdFME5ESTFZMkZrWmprd056YzFOakExT1RRM01qTXdOR00wTlRCaVpqaG1ZMkprTVRFME9ESmlObUkwTnpGbU5qQTVZVFkxTkdNMFlUQXlNamRoWW1VMk5URm1PV1JsWWpBeU1ETXpZamcxTlRka1lUSXhNV0k1TW1ZMk5Ua3hNRGd3TWpOaU1tWmlZell5TVdVd056VTNNMk5sWkdRd09EQmpPRGRtTlRJMk5HWTNNekJtTURrd056Z3pNakkzWTJGa1ptWmpPRFZpTURrMk1ERmlObUpsTW1GallUVTNaV0kwTW1KbFpqbGpNREZqWlRCbFltRmhOVFl6T0dOak5qTT0iLCJ1cmxzIjp7ImFwaSI6Imh0dHBzOi8vYXBpLmNvbXBseWN1YmUuY29tIiwic3luYyI6IndzczovL3hkcy5jb21wbHljdWJlLmNvbSIsImNyb3NzRGV2aWNlIjoiaHR0cHM6Ly94ZC5jb21wbHljdWJlLmNvbSJ9LCJvcHRpb25zIjp7ImhpZGVDb21wbHlDdWJlTG9nbyI6ZmFsc2UsImVuYWJsZUN1c3RvbUxvZ28iOnRydWUsImVuYWJsZVRleHRCcmFuZCI6dHJ1ZSwiZW5hYmxlQ3VzdG9tQ2FsbGJhY2tzIjp0cnVlLCJlbmFibGVOZmMiOmZhbHNlLCJpZGVudGl0eUNoZWNrTGl2ZW5lc3NBdHRlbXB0cyI6NSwiZG9jdW1lbnRJbmZsaWdodFRlc3RBdHRlbXB0cyI6MiwibmZjUmVhZEF0dGVtcHRzIjo1LCJlbmFibGVBZGRyZXNzQXV0b2NvbXBsZXRlIjp0cnVlLCJlbmFibGVXaGl0ZUxhYmVsaW5nIjpmYWxzZX0sImlhdCI6MTc0MTE0ODQ3MiwiZXhwIjoxNzQxMTUyMDcyfQ.jAyxXvfqlEa-qdT2AQhvYgxugxohvGm4WS-2nV7RqbI',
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
      {
        name: 'documentCapture',
        options: {
          crossDeviceOnly: true,
          documentTypes: {
            passport: true,
            driving_license: false,
            national_identity_card: true,
            residence_permit: {
              country: 'GB',
            },
          },
        },
      },
      {
        name: 'faceCapture',
        options: {
          mode: 'video',
        },
      },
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

  // if (account) {
  //   return (
  //     <button
  //       className="btn gap-2 bg-paperDarkContrast text-sm h-10 pr-4"
  //       onClick={() => startVerification()}
  //     >
  //       Start verification
  //     </button>
  //   );
  // }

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
