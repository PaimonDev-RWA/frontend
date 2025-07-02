import { graphQLRequests } from '@/constants/api';
import { ERC20_DOMAIN } from '@/constants/config';
import { useGlobalStatus } from '@/utils/useGlobalStatus';
import { TokenApi } from '@dodoex/api';
import { TokenInfo } from '@dodoex/widgets';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

export function useFetchTokenList() {
  const chainId = useGlobalStatus((state) => state.chainId);
  const erc20Query = useQuery({
    ...graphQLRequests.getQuery(TokenApi.graphql.fetchErc20SwapCrossList, {
      where: {
        chainId,
        page: 1,
        pageSize: 1000,
      },
    }),
  });
  const tokenList = React.useMemo(
    () =>
      erc20Query.data?.erc20_swapCrossChainList
        ?.filter(
          (token) =>
            !token?.domains?.length ||
            token?.domains?.some((domain) => domain?.name === ERC20_DOMAIN),
        )
        ?.map(
          (token) =>
            ({
              ...token,
              logoURI: token?.logoImg,
            }) as TokenInfo,
        ) ?? [],
    [erc20Query.data],
  );

  return {
    tokenList,
    ...erc20Query,
  };
}
