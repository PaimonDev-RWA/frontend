'use client';

import WalletIcon from '@/assets/icons/wallet.svg';
import { SINGLE_CHAIN_ID } from '@/constants/config';
import { useTransactionList } from '@/hooks/useTransactionList';
import { useKYC } from '@/providers/KYCProvider';
import { truncatePoolAddress } from '@/utils/address';
import { useGlobalStatus } from '@/utils/useGlobalStatus';
import { Loading } from '@dodoex/icons';
import { useWalletStore } from '@dodoex/wallet-web3';
import { Trans } from '@lingui/macro';
import { useRouter } from 'next/navigation';
import React from 'react';
import Tooltip from '../Tooltip';
import { TransactionList } from './ActivityList';
import WalletDialog from './WalletDialog';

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
        <div className="w-[356px] overflow-y-auto my-[-12px]">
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
        className="btn gap-2 text-sm h-10"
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

export default function ConnectWalletBtn() {
  const account = useWalletStore((state) => state.account);
  const open = useGlobalStatus((state) => state.openConnectWallet);
  const router = useRouter();

  const kyc = useKYC();

  return (
    <>
      <div className="flex items-center gap-2 bg-paperDarkContrast h-10 px-2">
        <WalletPendingBtn>
          <button
            className="btn text-sm gap-2 px-0"
            onClick={() =>
              useGlobalStatus.setState({ openConnectWallet: true })
            }
          >
            <WalletIcon />
            {account ? (
              truncatePoolAddress(account)
            ) : (
              <Trans>Connect a wallet</Trans>
            )}
          </button>
        </WalletPendingBtn>

        {(kyc.type === 'unverified' || kyc.type === 'failed') && (
          <button
            className="btn gap-1 bg-[#F990151A] px-2 py-1 rounded-[20px] hidden md:flex"
            disabled={!kyc.token}
            onClick={() => {
              router.push('/start-certification');
              // startVerification({
              //   token: kyc.token,
              //   account,
              //   callback: () => {
              //     queryClient.invalidateQueries({
              //       queryKey: ['common-kyc'],
              //     });
              //   },
              // });
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M0.75 15.75L9 1.5L17.25 15.75H0.75ZM3.3375 14.25H14.6625L9 4.5L3.3375 14.25ZM9 13.5C9.2125 13.5 9.39062 13.4281 9.53438 13.2844C9.67813 13.1406 9.75 12.9625 9.75 12.75C9.75 12.5375 9.67813 12.3594 9.53438 12.2156C9.39062 12.0719 9.2125 12 9 12C8.7875 12 8.60938 12.0719 8.46563 12.2156C8.32188 12.3594 8.25 12.5375 8.25 12.75C8.25 12.9625 8.32188 13.1406 8.46563 13.2844C8.60938 13.4281 8.7875 13.5 9 13.5ZM8.25 11.25H9.75V7.5H8.25V11.25Z"
                fill="#F99015"
              />
            </svg>
            <div className="text-xs text-[#F99015]">Verify KYC</div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M9.45024 9L6.00024 5.55L7.05024 4.5L11.5502 9L7.05024 13.5L6.00024 12.45L9.45024 9Z"
                fill="#F99015"
              />
            </svg>
          </button>
        )}
        {kyc.type === 'pending' && (
          <button
            className="btn gap-1 bg-[#0000000F] px-2 py-1 rounded-[20px] hidden md:flex"
            disabled
          >
            <Loading className="w-5 text-[#00000080] animate-spin" />
            <div className="text-xs text-[#00000080]">Verifying KYC…</div>
          </button>
        )}
      </div>
      <WalletDialog
        open={open}
        onClose={() => useGlobalStatus.setState({ openConnectWallet: false })}
      />
    </>
  );
}
