import Dialog from '@/components/Dialog';
import { useContractRequest } from '@/providers/ContractRequestProvider';
import { OpCode } from '@/submission/spec';
import { useSubmissionExecute } from '@/submission/useSubmissionExecute';
import { RWATokenI, UserRequestI } from '@/utils/types';
import {
  encodeRWAManagerCancelRedeem,
  encodeRWAManagerCancelSubscription,
} from '@dodoex/dodo-contract-request';
import { formatTokenAmountNumber } from '@dodoex/widgets';
import { Interface } from '@ethersproject/abi';
import { useMutation, useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { NumberInput } from '../NumberInput';
import { Countdown } from './Countdown';
import { useWalletStore } from '@dodoex/wallet-web3';
import { addChainParametersMap, ChainConfigs } from '@/constants/config';

export interface RedeemModalProps {
  account: string | undefined;
  disabled: boolean;
  userRequest: UserRequestI;
  config: {
    USDCMock: RWATokenI;
    RWAToken: RWATokenI;
  } | null;
  refetch: () => void;
}

export const RedeemModal = ({
  account,
  disabled,
  userRequest,
  config,
  refetch,
}: RedeemModalProps) => {
  const isDeposit = userRequest.type === 'sub';

  const { contractRequests } = useContractRequest();
  const execute = useSubmissionExecute();
  const currentConnectedChainId = useWalletStore((state) => state.chainId)
  const connectedWallet = useWalletStore((state) => state.connected?.wallet)
  const [redeemDialogOpen, setRedeemDialogOpen] = useState(false);
  const usdcAmountQuery = useQuery({
    queryKey: [
      'contract-request',
      'userUSDCBalance',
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
      const usdcAmountBN = new BigNumber(usdcAmount.toString()).div(
        `1e${config.USDCMock.decimals}`,
      );
      return usdcAmountBN;
    },
  });

  const rwaAmountQuery = useQuery({
    queryKey: [
      'contract-request',
      'userRWABalance',
      account,
      userRequest.address,
      isDeposit,
    ],
    enabled: !!account && !isDeposit && userRequest.address != null,
    queryFn: async () => {
      if (!contractRequests || !account || !config) {
        return null;
      }
      const iface = new Interface([
        'function userRWABalance(address) external view returns (uint256)',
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
      const rwaAmountBN = new BigNumber(rwaAmount.toString()).div(
        `1e${config.RWAToken.decimals}`,
      );
      return rwaAmountBN;
    },
  });

  const redeemMutation = useMutation({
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
        ? encodeRWAManagerCancelSubscription(userRequest.period)
        : encodeRWAManagerCancelRedeem(userRequest.period);
      const result = await execute({
        brief: isDeposit ? 'cancelSubscription' : 'cancelRedeem',
        subtitle: isDeposit ? 'RequestSubscribeCancel' : 'RedeemCanceled',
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

  const redeemBtn = useMemo(() => {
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
      disabled: redeemMutation.isPending ||
              (isDeposit
                ? !usdcAmountQuery.data || usdcAmountQuery.data?.lte(0)
                : !rwaAmountQuery.data || rwaAmountQuery.data?.lte(0)),
      text: redeemMutation.isPending ? 'Redeeming...' : 'Redeem',
      onClick: () => redeemMutation.mutate()
    }
    
  }, [
    userRequest,
    currentConnectedChainId,
    connectedWallet,
    redeemMutation,
    isDeposit,
    usdcAmountQuery,
    rwaAmountQuery
  ]);

  return (
    <>
      <button
        className="btn secondary flex-1 md:flex-none"
        disabled={disabled}
        onClick={() => {
          setRedeemDialogOpen(true);
        }}
      >
        Redeem
      </button>

      <Dialog
        open={redeemDialogOpen}
        onClose={() => setRedeemDialogOpen(false)}
        bodyClassName="w-[500px]"
      >
        <div className="flex justify-between items-center bg-[#FFFFFF]">
          <div className="ml-5 text-xl font-medium">Redeem</div>
          <button
            className="btn bg-[#2059FF] h-12 w-12"
            onClick={() => setRedeemDialogOpen(false)}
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
          <div className="flex flex-col items-stretch gap-5">
            <div className="bg-main px-3 pt-3 pb-5 flex flex-col gap-5">
              <div className="flex justify-between items-center">
                <div className="text-sm font-medium text-secondary leading-[15px]">
                  {isDeposit ? 'Deposit token' : 'Withdraw token'}
                </div>
                <div className="flex gap-1 items-center">
                  <div className="text-xs font-medium text-secondary leading-[13px]">
                    Balance:&nbsp;
                    {config
                      ? formatTokenAmountNumber({
                          input: isDeposit
                            ? usdcAmountQuery.data
                            : rwaAmountQuery.data,
                          decimals: isDeposit
                            ? config.USDCMock.decimals
                            : config.RWAToken.decimals,
                        })
                      : '-'}
                  </div>
                  {/* <button
                    className="btn px-0 text-xs font-medium text-active leading-[14px]"
                    onClick={() => {

                    }}
                  >
                    Max
                  </button> */}
                </div>
              </div>
              <div className="flex justify-between items-center gap-2 h-[43px]">
                <NumberInput
                  sx={{ backgroundColor: 'transparent' }}
                  typography="h1"
                  value={
                    config
                      ? formatTokenAmountNumber({
                          input: isDeposit
                            ? usdcAmountQuery.data
                            : rwaAmountQuery.data,
                          decimals: isDeposit
                            ? config.USDCMock.decimals
                            : config.RWAToken.decimals,
                        })
                      : '-'
                  }
                  onChange={undefined}
                  readOnly
                />

                <div className="shrink-0 flex items-center gap-1">
                  {isDeposit ? (
                    <Image
                      src={config?.USDCMock.logoURI ?? ''}
                      alt={config?.USDCMock.name ?? ''}
                      width={24}
                      height={24}
                    />
                  ) : (
                    <Image
                      src={config?.RWAToken.logoURI ?? ''}
                      alt={config?.RWAToken.name ?? ''}
                      width={24}
                      height={24}
                    />
                  )}

                  <div className="text-base font-semibold">
                    {(isDeposit
                      ? config?.USDCMock.symbol
                      : config?.RWAToken.symbol) ?? '-'}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-base leading-[15px] text-primary font-medium">
                {isDeposit ? 'Deposit ends in' : 'Withdraw ends in'}
              </div>
              <div className="flex items-center text-base leading-[15px] text-primary font-semibold">
                <Countdown
                  currentTimestamp={Date.now() / 1000}
                  endTimestamp={userRequest.endTime}
                  onComplete={refetch}
                />
              </div>
            </div>
          </div>

          <button
            className="w-full btn primary h-[52px] text-lg font-medium leading-[20px]"
            onClick={redeemBtn.onClick}
            disabled={redeemBtn.disabled}
          >
            {redeemBtn.text}
          </button>
        </div>
      </Dialog>
    </>
  );
};
