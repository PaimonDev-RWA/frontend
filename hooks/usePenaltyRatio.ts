import { useContractRequest } from '@/providers/ContractRequestProvider';
import { useQuery } from '@tanstack/react-query';
import { Interface } from '@ethersproject/abi';
import BigNumber from 'bignumber.js';

export function usePenaltyRatio({
  chainId,
  manager,
}: {
  chainId: number | undefined;
  manager: string | undefined;
}) {
  const { contractRequests } = useContractRequest();

  const penaltyRatioQuery = useQuery({
    queryKey: ['contract-request', 'penaltyRatio', chainId, manager],
    enabled: manager != null && chainId != null,
    queryFn: async () => {
      if (!contractRequests || !manager || chainId == null) {
        return null;
      }

      const iface = new Interface([
        'function penaltyRatio() external view returns (uint256)',
      ]);

      // 6 decimals; 1e6 = 100%;
      const penaltyRatioRaw = await contractRequests.batchCall<bigint>(
        chainId,
        manager,
        iface.encodeFunctionData('penaltyRatio'),
        [{ internalType: 'uint256', name: 'penaltyRatio', type: 'uint256' }],
      );
      if (penaltyRatioRaw == null) {
        return null;
      }

      const penaltyRatio = new BigNumber(penaltyRatioRaw.toString()).dividedBy(
        1e6,
      );
      return penaltyRatio;
    },
  });

  return penaltyRatioQuery.data;
}
