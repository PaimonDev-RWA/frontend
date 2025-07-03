import Dialog from '@/components/Dialog';
import { addChainParametersMap, ChainConfigs, ProductName, ProductTermsOfUseUrl } from '@/constants/config';
import { useContractRequest } from '@/providers/ContractRequestProvider';
import { OpCode } from '@/submission/spec';
import { useSubmissionExecute } from '@/submission/useSubmissionExecute';
import { RWATokenI, UserRequestI } from '@/utils/types';
import { convertRWAToUSDC, convertUSDCToRWA } from '@/utils/utils';
import {
  encodeRWAManagerClaimRWAToken,
  encodeRWAManagerClaimUSDC,
} from '@dodoex/dodo-contract-request';
import { useWalletStore } from '@dodoex/wallet-web3';
import { formatTokenAmountNumber } from '@dodoex/widgets';
import { Interface } from '@ethersproject/abi';
import { useMutation, useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import Image from 'next/image';
import { useMemo, useState } from 'react';

export interface ClaimModalProps {
  account: string | undefined;
  disabled: boolean;
  userRequest: UserRequestI;
  config: {
    USDCMock: RWATokenI;
    RWAToken: RWATokenI;
  } | null;
  refetch: () => void;
}

export const tips: Record<number, React.ReactNode> = {
  1: (
    <div className="mt-7 flex items-start gap-4 p-3 border border-[#D9D9D9] rounded-lg">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M9 12.75C9.2125 12.75 9.39063 12.6781 9.53438 12.5344C9.67813 12.3906 9.75 12.2125 9.75 12C9.75 11.7875 9.67813 11.6094 9.53438 11.4656C9.39063 11.3219 9.2125 11.25 9 11.25C8.7875 11.25 8.60938 11.3219 8.46563 11.4656C8.32188 11.6094 8.25 11.7875 8.25 12C8.25 12.2125 8.32188 12.3906 8.46563 12.5344C8.60938 12.6781 8.7875 12.75 9 12.75ZM8.25 9.75H9.75V5.25H8.25V9.75ZM9 16.5C7.9625 16.5 6.9875 16.3031 6.075 15.9094C5.1625 15.5156 4.36875 14.9813 3.69375 14.3063C3.01875 13.6313 2.48438 12.8375 2.09063 11.925C1.69688 11.0125 1.5 10.0375 1.5 9C1.5 7.9625 1.69688 6.9875 2.09063 6.075C2.48438 5.1625 3.01875 4.36875 3.69375 3.69375C4.36875 3.01875 5.1625 2.48438 6.075 2.09063C6.9875 1.69688 7.9625 1.5 9 1.5C10.0375 1.5 11.0125 1.69688 11.925 2.09063C12.8375 2.48438 13.6313 3.01875 14.3063 3.69375C14.9813 4.36875 15.5156 5.1625 15.9094 6.075C16.3031 6.9875 16.5 7.9625 16.5 9C16.5 10.0375 16.3031 11.0125 15.9094 11.925C15.5156 12.8375 14.9813 13.6313 14.3063 14.3063C13.6313 14.9813 12.8375 15.5156 11.925 15.9094C11.0125 16.3031 10.0375 16.5 9 16.5ZM9 15C10.675 15 12.0938 14.4188 13.2563 13.2563C14.4188 12.0938 15 10.675 15 9C15 7.325 14.4188 5.90625 13.2563 4.74375C12.0938 3.58125 10.675 3 9 3C7.325 3 5.90625 3.58125 4.74375 4.74375C3.58125 5.90625 3 7.325 3 9C3 10.675 3.58125 12.0938 4.74375 13.2563C5.90625 14.4188 7.325 15 9 15Z"
          fill="black"
          fillOpacity="0.5"
        />
      </svg>
      <ul className="text-sm leading-[21px] text-secondary font-medium list-disc">
        <li>
          <a
            className="underline"
            href={ProductTermsOfUseUrl[ProductName.BCRED]}
            target="_blank"
          >
            According to the fund&apos;s requirements,
          </a>
          only 80% of the total shares can be withdrawn as USDC in this time.
        </li>
        <li>The remaining part will be returned in the form of RWA tokens.</li>
        <li>You can apply again when the withdrawal is open next time.</li>
      </ul>
    </div>
  ),
  6: null,
};

export const ClaimModal = ({
  account,
  disabled,
  userRequest,
  config,
  refetch,
}: ClaimModalProps) => {
  const isDeposit = userRequest.type === 'sub';

  const { contractRequests } = useContractRequest();
  const execute = useSubmissionExecute();
  const currentConnectedChainId = useWalletStore((state) => state.chainId)
  const connectedWallet = useWalletStore((state) => state.connected?.wallet)

  const [claimDialogOpen, setClaimDialogOpen] = useState(false);

  const rwaAmountQuery = useQuery({
    queryKey: [
      'contract-request',
      'userUSDCBalance-rwa',
      account,
      userRequest.address,
      isDeposit,
    ],
    enabled: !!account && isDeposit && userRequest.address != null,
    queryFn: async () => {
      if (!contractRequests || !account || !config) {
        return null;
      }
      const iface = new Interface([
        'function userUSDCBalance(address) external view returns (uint256)',
        'function rate() external view returns (uint256)',
      ]);
      const usdcAmount = await contractRequests.batchCall<bigint>(
        userRequest.chainId,
        userRequest.address,
        iface.encodeFunctionData('userUSDCBalance', [account]),
        [{ internalType: 'uint256', name: 'userUSDCBalance', type: 'uint256' }],
      );
      if (usdcAmount == null) {
        return null;
      }
      const rate = await contractRequests.batchCall<bigint>(
        userRequest.chainId,
        userRequest.address,
        iface.encodeFunctionData('rate'),
        [{ internalType: 'uint256', name: 'rate', type: 'uint256' }],
      );
      if (rate == null) {
        return null;
      }
      const usdcAmountBN = new BigNumber(usdcAmount.toString());
      const rateBN = new BigNumber(rate.toString());
      if (rateBN.lte(0)) {
        throw new Error('ExchangeRateNotSet');
      }
      const rwaAmountBN = convertUSDCToRWA(
        usdcAmountBN,
        rateBN,
        config.USDCMock.decimals,
      );
      return rwaAmountBN.div(`1e${config.RWAToken.decimals}`);
    },
  });

  const usdcAmountQuery = useQuery({
    queryKey: [
      'contract-request',
      'userRWABalance-usdc',
      account,
      userRequest.address,
      userRequest.rwaManager,
      isDeposit,
    ],
    enabled:
      !!account &&
      !isDeposit &&
      userRequest.address != null &&
      userRequest.rwaManager != null,
    queryFn: async () => {
      if (
        !contractRequests ||
        !account ||
        !config ||
        !userRequest.address ||
        !userRequest.rwaManager
      ) {
        return null;
      }
      const iface = new Interface([
        'function userRWABalance(address) external view returns (uint256)',
        'function rate() external view returns (uint256)',
        'function claimRatio() external view returns (uint256)',
        'function penaltyRatio() external view returns (uint256)',
      ]);
      const rwaAmount = await contractRequests.batchCall<bigint>(
        userRequest.chainId,
        userRequest.address,
        iface.encodeFunctionData('userRWABalance', [account]),
        [{ internalType: 'uint256', name: 'userRWABalance', type: 'uint256' }],
      );
      if (rwaAmount == null) {
        return null;
      }
      const claimRatio = await contractRequests.batchCall<bigint>(
        userRequest.chainId,
        userRequest.address,
        iface.encodeFunctionData('claimRatio'),
        [{ internalType: 'uint256', name: 'claimRatio', type: 'uint256' }],
      );
      if (claimRatio == null) {
        return null;
      }
      const rate = await contractRequests.batchCall<bigint>(
        userRequest.chainId,
        userRequest.address,
        iface.encodeFunctionData('rate'),
        [{ internalType: 'uint256', name: 'rate', type: 'uint256' }],
      );
      if (rate == null) {
        return null;
      }
      const penaltyRatio = await contractRequests.batchCall<bigint>(
        userRequest.chainId,
        userRequest.rwaManager,
        iface.encodeFunctionData('penaltyRatio'),
        [{ internalType: 'uint256', name: 'penaltyRatio', type: 'uint256' }],
      );
      if (penaltyRatio == null) {
        return null;
      }
      const rwaAmountBN = new BigNumber(rwaAmount.toString());
      const redeemableAmountBN = rwaAmountBN
        .multipliedBy(claimRatio.toString())
        .dividedBy(1e6);

      const rateBN = new BigNumber(rate.toString());
      if (rateBN.lte(0)) {
        throw new Error('ExchangeRateNotSet');
      }

      let usdcAmountBN = convertRWAToUSDC(
        redeemableAmountBN,
        rateBN,
        config.USDCMock.decimals,
      );
      const penalty = usdcAmountBN
        .multipliedBy(penaltyRatio.toString())
        .dividedBy(1e6);
      usdcAmountBN = usdcAmountBN.minus(penalty);
      return usdcAmountBN.div(`1e${config.USDCMock.decimals}`);
    },
  });

  const claimMutation = useMutation({
    mutationFn: async () => {
      if (
        !account ||
        !userRequest ||
        !userRequest.rwaManager ||
        userRequest.period == null
      ) {
        return;
      }

      const data = isDeposit
        ? encodeRWAManagerClaimRWAToken(userRequest.period)
        : encodeRWAManagerClaimUSDC(userRequest.period);
      const result = await execute({
        brief: isDeposit ? 'claimRWAToken' : 'claimUSDC',
        subtitle: isDeposit ? 'RWATokenClaimed' : 'USDCClaimed',
        spec: {
          opcode: OpCode.TX,
          data,
          to: userRequest.rwaManager,
          value: '0x0',
        },
        successBack: () => {
          usdcAmountQuery.refetch();
          rwaAmountQuery.refetch();
          refetch();
        },
      });
      return result;
    },
  });

  const claimBalanceDisabled = isDeposit
    ? rwaAmountQuery.error != null ||
      !rwaAmountQuery.data ||
      rwaAmountQuery.data?.lte(0)
    : usdcAmountQuery.error != null ||
      !usdcAmountQuery.data ||
      usdcAmountQuery.data?.lte(0);
  
      
  const claimBtn = useMemo(() => {
    const { chainId } = userRequest;
    if (chainId !== currentConnectedChainId && connectedWallet) {
      return {
        disabled: false,
        text: `Switch to ${ChainConfigs[chainId].name}`,
        onClick: () => {
          if (!connectedWallet.switchChain) return;
          const params = addChainParametersMap[chainId];
          connectedWallet.switchChain({ addChainDirectly: true, addChainParameters: params }).then(({ result }) => {
            if (result) useWalletStore.setState({ chainId })
          })
        }
      }
    }
    return {
      disabled: claimMutation.isPending || claimBalanceDisabled,
      text: claimMutation.isPending ? 'Claiming...' : 'Claim',
      onClick: () => claimMutation.mutate()
    }
    
  }, [
    userRequest,
    currentConnectedChainId,
    connectedWallet,
    claimMutation,
    claimBalanceDisabled,
  ]);

  return (
    <>
      <button
        className="btn blue flex-1 md:flex-none"
        disabled={disabled || claimBalanceDisabled}
        onClick={() => {
          setClaimDialogOpen(true);
        }}
      >
        Claim
      </button>

      <Dialog
        open={claimDialogOpen}
        onClose={() => setClaimDialogOpen(false)}
        bodyClassName="w-[500px]"
      >
        <div className="flex justify-between items-center bg-[#FFFFFF]">
          <div className="ml-5 text-xl font-medium">Claim</div>
          <button
            className="btn bg-[#2059FF] h-12 w-12"
            onClick={() => setClaimDialogOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
            >
              <path
                d="M20.7011 7.27243L14.9735 13L20.7011 18.7276L18.7919 20.6368L13.0643 14.9092L7.33677 20.6368L5.42758 18.7276L11.1551 13L5.42758 7.27243L7.33677 5.36325L13.0643 11.0908L18.7919 5.36325L20.7011 7.27243Z"
                fill="white"
              />
            </svg>
          </button>
        </div>
        <div className="bg-[#D9D9D9] h-px w-full" />
        <div className="flex flex-col items-stretch gap-10 px-5 pt-7 pb-5">
          <div className="flex flex-col items-stretch">
            <div className="self-center flex items-end">
              {isDeposit ? (
                <Image
                  src={config?.RWAToken.logoURI ?? ''}
                  alt={config?.RWAToken.name ?? ''}
                  width={48}
                  height={48}
                />
              ) : (
                <Image
                  src={config?.USDCMock.logoURI ?? ''}
                  alt={config?.USDCMock.name ?? ''}
                  width={48}
                  height={48}
                />
              )}
              <div className="ml-[-12px] z-1">
                <Image
                  src={userRequest.chainLogo}
                  alt={userRequest.chainName}
                  width={24}
                  height={24}
                />
              </div>
            </div>
            <div className="mt-5 text-center text-[32px] font-semibold leading-[35px]">
              {config
                ? formatTokenAmountNumber({
                    input: isDeposit
                      ? rwaAmountQuery.data
                      : usdcAmountQuery.data,
                    decimals: isDeposit
                      ? config.RWAToken.decimals
                      : config.USDCMock.decimals,
                  })
                : '-'}
            </div>
            <div className="mt-1 text-center text-sm font-medium text-secondary">
              {isDeposit
                ? (config?.RWAToken.symbol ?? '-')
                : (config?.USDCMock.symbol ?? '-')}
              &nbsp;(on&nbsp;{userRequest.chainName})
            </div>

            {tips[userRequest.productId]}
          </div>

          <button
            className="w-full btn primary h-[52px] text-lg font-medium leading-[20px] flex-col"
            onClick={claimBtn.onClick}
            disabled={claimBtn.disabled}
          >
            {claimBtn.text}
            <div className="text-red-500 text-sm">
              {isDeposit
                ? rwaAmountQuery.error?.message
                : usdcAmountQuery.error?.message}
            </div>
          </button>
        </div>
      </Dialog>
    </>
  );
};
