import {
  NoticeTransactionList,
  useTransactionList,
} from '@/hooks/useTransactionList';
import {
  getTitleText,
  SubmissionStatusIcon,
  SubmissionTypeIcon,
} from '@/submission/module';
import { formatReadableTimeAgo } from '@/utils/time';
import { increaseArray } from '@/utils/utils';
import { EmptyDataIcon } from '@dodoex/components';
import { ArrowRight, Loading } from '@dodoex/icons';
import { useWalletStore } from '@dodoex/wallet-web3';
import { getEtherscanPage } from '@dodoex/widgets';
import clsx from 'clsx';

export default function ActivityList({
  fetchTransactionQuery,
}: {
  fetchTransactionQuery: ReturnType<typeof useTransactionList>;
}) {
  const { account } = useWalletStore();

  return (
    <TransactionList
      account={account}
      isLoading={fetchTransactionQuery.isLoading}
      isFetchingNextPage={false}
      list={fetchTransactionQuery.list}
    />
  );
}

export function TransactionList({
  account,
  isLoading,
  isFetchingNextPage,
  list,
}: {
  account: string | undefined;
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
  list: NoticeTransactionList;
}) {
  return (
    <>
      {isLoading && (
        <>
          {increaseArray(3).map((i, index) => (
            <div key={i} className="relative flex w-full px-3 py-5">
              {index < 2 && (
                <div className="absolute bottom-0 right-6 left-20 h-[1px] bg-border" />
              )}
              <div className="animate-pulse bg-skeleton rounded-full w-10 h-10" />
              <div className="ml-2 flex-1">
                <div className="animate-pulse bg-skeleton rounded-[2px] h-[22px]" />
                <div className="mt-1 animate-pulse bg-skeleton rounded-[2px] h-4 w-32" />
              </div>
            </div>
          ))}
        </>
      )}
      {!isLoading && !list.length && (
        <div className="flex items-center justify-center flex-col mt-14 gap-3 text-sm text-secondary">
          <EmptyDataIcon />
          <div>This is empty</div>
        </div>
      )}
      {!isLoading &&
        list?.map((item) => {
          if (!item?.txType || !item.chainId) {
            return null;
          }

          const tx = item.hash;
          const status = item.status;
          const url = getEtherscanPage(item.chainId, tx, 'tx');

          return (
            <div
              key={item.id}
              className={clsx('relative flex px-3 py-5', {
                'cursor-pointer hover:bg-hover [&:not(:hover)>svg:last-child]:invisible':
                  url,
              })}
              onClick={() => {
                if (!url) return;
                window.open(url);
              }}
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-paperContrast">
                <SubmissionTypeIcon brief={item.txType} />
                <div className="absolute -bottom-1 -right-1 flex w-4 h-4 text-primary-contrastText bg-paperContrast border rounded-full">
                  <SubmissionStatusIcon status={status} />
                </div>
              </div>
              <div className="ml-3 flex-1">
                <div className="flex items-center font-semibold">
                  {getTitleText(item.txType, status)}
                </div>
                <div className="mt-3 text-xs text-secondary">
                  {formatReadableTimeAgo({
                    time: Number(item.time * 1000),
                  })}
                </div>
              </div>
              {url ? (
                <ArrowRight className="mr-6 w-[18px] h-[18px] self-center" />
              ) : (
                <div />
              )}
            </div>
          );
        })}
      {isFetchingNextPage ? (
        <div className="flex items-center justify-center gap-1 mt-4 text-secondary text-sm">
          <Loading className="w-5 text-active animate-spin" />
          <div>Loading more</div>
        </div>
      ) : (
        ''
      )}
    </>
  );
}
