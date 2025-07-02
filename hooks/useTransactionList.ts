import { TX_ACTIVITY_URL } from '@/constants/url';
import { useQuery } from '@tanstack/react-query';

/**
{
            "id": 15346,
            "chainId": 56,
            "user": "0xF859Fb7F8811a5016e9A5380b497957343f40476",
            "txType": "RequestSubscribe",
            "hash": "0x5dc91216a07bd7fe1d2c27de70e506ad4b1b289b49de6b5c377f07c9bb504137",
            "status": 1,
            "time": 1750150973,
            "blockNumber": "51604552",
            "extras": {
                "amount": "1000000000000000000",
                "peroid": 7
            },
            "createdAt": "2025-06-17T09:03:02.394Z",
            "updatedAt": "2025-06-18T06:19:00.448Z"
        }
 */
type NoticeTransaction = {
  id: number;
  chainId: number;
  user: string;
  txType: string;
  hash: string;
  status: number;
  time: number;
};

export type NoticeTransactionList = Array<NoticeTransaction>;

export function useTransactionList({
  account,
  chainId,
}: {
  account: string | undefined;
  chainId?: number;
}) {
  const fetchQuery = useQuery({
    queryKey: ['transactionList', account, chainId],
    queryFn: async () => {
      const response = await fetch(
        `${TX_ACTIVITY_URL}?user=${account?.toLowerCase()}&chainId=${chainId}`,
        {
          method: 'GET',
          redirect: 'follow',
        },
      );
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      if (result.code != 0) {
        throw new Error(result.message);
      }
      return result.data as NoticeTransactionList;
    },
    enabled: !!account,
  });

  return {
    ...fetchQuery,
    list: fetchQuery.data ?? [],
    pendingList: [],
  };
}
