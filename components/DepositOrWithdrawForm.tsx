import { ChainConfig, RWAToken } from '@/constants/config';
import { OpCode } from '@/submission/spec';
import { useSubmissionExecute } from '@/submission/useSubmissionExecute';
import { formatDate } from '@/utils/time';
import { StatisticsI } from '@/utils/types';
import {
  encodeRWAManagerRedeem,
  encodeRWAManagerSubscribe,
  fetchERC20HelperIsERC20,
} from '@dodoex/dodo-contract-request';
import { useWalletStore } from '@dodoex/wallet-web3';
import { formatTokenAmountNumber } from '@dodoex/widgets';
import { useMutation, useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import clsx from 'clsx';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { NumberInput } from './NumberInput';

function Step({
  index,
  active,
  title,
  children,
}: {
  index: number;
  active: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex items-center gap-7 ${index > 1 ? 'mt-10' : ''}`}>
      <div
        className={`relative w-10 h-10 bg-[${active ? '#1539A3' : '#D8D8D8'}] rounded-full flex items-center justify-center`}
      >
        {index > 1 && (
          <div className="z-0 absolute left-[19px] top-[-84px] w-[3px] h-[84px] bg-[#D8D8D8] " />
        )}
        <div
          className={`z-10 text-xl font-semibold ${active ? 'text-contrastText' : 'text-disabled'}`}
        >
          {index}
        </div>
      </div>
      <div className="max-w-[292px] flex flex-col items-stretch gap-2">
        <div className="text-lg font-semibold">{title}</div>
        <div className="text-base font-medium text-secondary">{children}</div>
      </div>
    </div>
  );
}

export interface DepositFormProps {
  subscription: StatisticsI['data']['subscription'][number] | undefined;
  redemption: StatisticsI['data']['redemption'][number] | undefined;
  infoVisible: boolean;
}

export const DepositOrWithdrawForm = ({
  subscription,
  redemption,
  infoVisible,
}: DepositFormProps) => {
  const { account } = useWalletStore();
  const execute = useSubmissionExecute();

  const [type, setType] = useState<'deposit' | 'withdraw'>('deposit');
  const [usdcAmount, setUsdcAmount] = useState('');
  const [rwaTokenAmount, setRwaTokenAmount] = useState('');

  const subscriptionConfig = useMemo(() => {
    if (!subscription) {
      return null;
    }
    const config = ChainConfig.RWAManagerConfig[subscription.manager];
    if (!config) {
      return null;
    }
    return {
      ...config,
      ...subscription,
    };
  }, [subscription]);

  const redemptionConfig = useMemo(() => {
    if (!redemption) {
      return null;
    }
    const config = ChainConfig.RWAManagerConfig[redemption.manager];
    if (!config) {
      return null;
    }
    return {
      ...config,
      ...redemption,
    };
  }, [redemption]);

  const USDCQuery = useQuery({
    queryKey: [
      'contract-request',
      'fetchERC20HelperIsERC20',
      subscriptionConfig?.USDCMock.chainId,
      subscriptionConfig?.USDCMock.address,
      account,
      subscriptionConfig?.manager,
    ],
    enabled:
      subscriptionConfig?.USDCMock.chainId != null &&
      subscriptionConfig?.USDCMock.address != null &&
      account != null &&
      subscriptionConfig?.manager != null,
    queryFn: async () => {
      const result = await fetchERC20HelperIsERC20(
        subscriptionConfig?.USDCMock.chainId as number,
        subscriptionConfig?.USDCMock.address as string,
        account as string,
        subscriptionConfig?.manager as string,
      );
      return { balance: result.balance, allownance: result.allownance };
    },
    refetchInterval: 12000,
  });

  const RWATokenQuery = useQuery({
    queryKey: [
      'contract-request',
      'fetchERC20HelperIsERC20',
      redemptionConfig?.RWAToken.chainId,
      redemptionConfig?.RWAToken.address,
      account,
      redemptionConfig?.manager,
    ],
    enabled:
      redemptionConfig?.RWAToken.chainId != null &&
      redemptionConfig?.RWAToken.address != null &&
      account != null &&
      redemptionConfig?.manager != null,
    queryFn: async () => {
      const result = await fetchERC20HelperIsERC20(
        redemptionConfig?.RWAToken.chainId as number,
        redemptionConfig?.RWAToken.address as string,
        account as string,
        redemptionConfig?.manager as string,
      );
      return { balance: result.balance, allownance: result.allownance };
    },
    refetchInterval: 12000,
  });

  const [USDCBalance, USDCAllowance] = useMemo(() => {
    if (!USDCQuery.data) {
      return [new BigNumber(0), new BigNumber(0)];
    }
    return [
      new BigNumber(USDCQuery.data?.balance.toString() ?? 0).div(
        `1e${subscriptionConfig?.USDCMock.decimals}`,
      ),
      new BigNumber(USDCQuery.data?.allownance.toString() ?? 0).div(
        `1e${subscriptionConfig?.USDCMock.decimals}`,
      ),
    ];
  }, [USDCQuery.data, subscriptionConfig?.USDCMock.decimals]);

  const [RWATokenBalance, RWATokenAllowance] = useMemo(() => {
    if (!RWATokenQuery.data) {
      return [new BigNumber(0), new BigNumber(0)];
    }
    return [
      new BigNumber(RWATokenQuery.data?.balance.toString() ?? 0).div(
        `1e${redemptionConfig?.RWAToken.decimals}`,
      ),
      new BigNumber(RWATokenQuery.data?.allownance.toString() ?? 0).div(
        `1e${redemptionConfig?.RWAToken.decimals}`,
      ),
    ];
  }, [RWATokenQuery.data, redemptionConfig?.RWAToken.decimals]);

  const isWithdraw = type === 'withdraw';

  const approveUSDCMutation = useMutation({
    mutationFn: async () => {
      if (
        !account ||
        !subscriptionConfig ||
        !subscriptionConfig.USDCMock ||
        !subscriptionConfig.manager
      ) {
        return;
      }
      try {
        const result = await execute({
          brief: 'common.approve.brief',
          spec: {
            opcode: OpCode.Approval,
            token: subscriptionConfig.USDCMock,
            contract: subscriptionConfig.manager,
          },
          successBack: () => {
            USDCQuery.refetch();
            RWATokenQuery.refetch();
          },
        });
        return result;
      } catch (error) {
        console.error('approve USDC error', error);
      }
    },
  });

  const subscribeMutation = useMutation({
    mutationFn: async () => {
      if (!account || !subscriptionConfig || !subscriptionConfig.manager) {
        return;
      }
      const usdcAmountBN = new BigNumber(usdcAmount);
      const usdcAmountFixed = usdcAmountBN
        .dp(subscriptionConfig.USDCMock.decimals, BigNumber.ROUND_DOWN)
        .multipliedBy(10 ** subscriptionConfig.USDCMock.decimals)
        .toString();
      const data = encodeRWAManagerSubscribe(
        subscriptionConfig.period,
        usdcAmountFixed,
      );
      const result = await execute({
        brief: 'subscribe',
        spec: {
          opcode: OpCode.TX,
          data,
          to: subscriptionConfig.manager,
          value: '0x0',
        },
        successBack: () => {
          USDCQuery.refetch();
          RWATokenQuery.refetch();
        },
      });
      return result;
    },
  });

  const redeemMutation = useMutation({
    mutationFn: async () => {
      if (
        !account ||
        !redemptionConfig ||
        !redemptionConfig.manager ||
        redemptionConfig.period == null
      ) {
        return;
      }
      const rwaTokenAmountBN = new BigNumber(rwaTokenAmount);
      const rwaTokenAmountFixed = rwaTokenAmountBN
        .dp(redemptionConfig.RWAToken.decimals, BigNumber.ROUND_DOWN)
        .multipliedBy(10 ** redemptionConfig.RWAToken.decimals)
        .toString();
      const data = encodeRWAManagerRedeem(
        redemptionConfig.period,
        rwaTokenAmountFixed,
      );
      const result = await execute({
        brief: 'redeem',
        spec: {
          opcode: OpCode.TX,
          data,
          to: redemptionConfig.manager,
          value: '0x0',
        },
        successBack: () => {
          USDCQuery.refetch();
          RWATokenQuery.refetch();
        },
      });
      return result;
    },
  });

  const depositBtn = useMemo(() => {
    if (!account) {
      return {
        disabled: true,
        text: 'Connect wallet',
      };
    }
    if (!subscriptionConfig) {
      return {
        disabled: true,
        text: 'Deposit USDC',
      };
    }
    const usdcAmountBN = new BigNumber(usdcAmount).dp(
      subscriptionConfig.USDCMock.decimals,
      BigNumber.ROUND_DOWN,
    );
    if (usdcAmount === '' || !usdcAmountBN.isFinite() || usdcAmountBN.lte(0)) {
      return {
        disabled: true,
        text: 'Enter amount',
      };
    }
    if (usdcAmountBN.gt(USDCBalance)) {
      return {
        disabled: true,
        text: 'Insufficient balance',
      };
    }
    if (approveUSDCMutation.isPending) {
      return {
        disabled: true,
        text: 'Approving...',
      };
    }
    if (usdcAmountBN.gt(USDCAllowance)) {
      return {
        disabled: false,
        text: `Approve USDC`,
        onClick: () => approveUSDCMutation.mutate(),
      };
    }
    if (subscribeMutation.isPending) {
      return {
        disabled: true,
        text: 'Depositing...',
      };
    }
    return {
      disabled: false,
      text: 'Deposit USDC',
      onClick: () => subscribeMutation.mutate(),
    };
  }, [
    account,
    subscriptionConfig,
    usdcAmount,
    USDCBalance,
    approveUSDCMutation,
    USDCAllowance,
    subscribeMutation,
  ]);

  const withdrawBtn = useMemo(() => {
    if (!account) {
      return {
        disabled: true,
        text: 'Connect wallet',
      };
    }
    if (!redemptionConfig) {
      return {
        disabled: true,
        text: `Provide ${RWAToken.symbol}`,
      };
    }
    const rwaTokenAmountBN = new BigNumber(rwaTokenAmount).dp(
      redemptionConfig.RWAToken.decimals,
      BigNumber.ROUND_DOWN,
    );
    if (
      rwaTokenAmount === '' ||
      !rwaTokenAmountBN.isFinite() ||
      rwaTokenAmountBN.lte(0)
    ) {
      return {
        disabled: true,
        text: 'Enter amount',
      };
    }
    if (rwaTokenAmountBN.gt(RWATokenBalance)) {
      return {
        disabled: true,
        text: 'Insufficient balance',
      };
    }
    if (redeemMutation.isPending) {
      return {
        disabled: true,
        text: 'Providing...',
      };
    }
    return {
      disabled: false,
      text: `Provide ${redemptionConfig.RWAToken.symbol}`,
      onClick: () => redeemMutation.mutate(),
    };
  }, [
    account,
    redemptionConfig,
    rwaTokenAmount,
    RWATokenBalance,
    redeemMutation,
  ]);

  return (
    <>
      {infoVisible && (
        <div className="flex-1 flex flex-col items-stretch">
          <Step
            index={1}
            title={type === 'deposit' ? 'Deposit USDC' : 'Request withdraw'}
            active
          >
            {type === 'deposit'
              ? 'Deposit USDC token before the time below to participate in the program'
              : 'Request withdraw and lock your PAI token in contract'}
          </Step>
          <Step
            index={2}
            title={type === 'deposit' ? 'Claim PAI Tokens' : 'Redeem open'}
            active={false}
          >
            {type === 'deposit'
              ? 'PAI tokens will become claimable after the date'
              : 'Redeem will open after withdraw open date'}
          </Step>
          <Step
            index={3}
            title={type === 'deposit' ? 'Enjoy the yield' : 'Claim USDC'}
            active={false}
          >
            {type === 'deposit'
              ? 'Keep your PAI token and enjoy the yield by the most famous wall street fund'
              : 'Enjoy your yield and claim your USDC'}
          </Step>
        </div>
      )}
      <div
        className={clsx(
          'w-full min-h-[496px] flex flex-col justify-between items-stretch bg-white shadow-[0_4px_10px_0px_rgba(0,0,0,0.1)]',
          infoVisible ? 'max-w-[500px]' : 'max-w-[400px]',
        )}
      >
        <div className="flex justify-start items-center gap-7 pt-5 px-5 border-b border-[#D9D9D9]">
          <button
            className={`btn px-0 pb-2 relative ${
              type === 'deposit'
                ? 'font-semibold'
                : 'text-secondary font-medium'
            }`}
            onClick={() => setType('deposit')}
          >
            <div className="text-lg leading-[20px]">Deposit</div>
            <div
              className={`absolute bottom-[-1px] left-0 w-full h-px bg-[#000000] ${
                type === 'deposit' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
          <button
            className={`btn px-0 pb-2 relative ${
              type === 'withdraw'
                ? 'font-semibold'
                : 'text-secondary font-medium'
            }`}
            onClick={() => setType('withdraw')}
          >
            <div className="text-lg leading-[20px]">Withdraw</div>{' '}
            <div
              className={`absolute bottom-[-1px] left-0 w-full h-px bg-[#000000] ${
                type === 'withdraw' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        </div>
        <div className="flex-1 flex flex-col justify-between items-stretch gap-5 pt-7 px-5 pb-5">
          <div className="flex flex-col gap-2">
            <div className="bg-main px-3 py-3 flex justify-between items-center">
              <div className="text-sm font-medium text-secondary leading-[15px]">
                From chain
              </div>
              <div className="flex items-center gap-1">
                <Image
                  src={ChainConfig.logo}
                  alt={ChainConfig.name}
                  width={24}
                  height={24}
                />
                <div className="text-base font-semibold leading-[17px]">
                  {ChainConfig.name}
                </div>
                {/* <button className="btn px-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 12.6L16.6 8L18 9.4L12 15.4L6 9.4L7.4 8L12 12.6Z"
                  fill="black"
                  fillOpacity="0.5"
                />
              </svg>
            </button> */}
              </div>
            </div>
            <div className="bg-main px-3 pt-3 pb-5 flex flex-col gap-5">
              <div className="flex justify-between items-center">
                <div className="text-sm font-medium text-secondary leading-[15px]">
                  {isWithdraw ? 'Withdraw token' : 'Deposit token'}
                </div>
                <div className="flex gap-1 items-center">
                  <div className="text-xs font-medium text-secondary leading-[13px]">
                    Balance:&nbsp;
                    {formatTokenAmountNumber({
                      input: isWithdraw ? RWATokenBalance : USDCBalance,
                      decimals: isWithdraw
                        ? redemptionConfig?.RWAToken.decimals
                        : subscriptionConfig?.USDCMock.decimals,
                    })}
                  </div>
                  <button
                    className="btn px-0 text-xs font-medium text-active leading-[14px]"
                    onClick={() => {
                      if (isWithdraw) {
                        setRwaTokenAmount(RWATokenBalance.toString());
                      } else {
                        setUsdcAmount(USDCBalance.toString());
                      }
                    }}
                  >
                    Max
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center gap-2 h-[43px]">
                <NumberInput
                  sx={{ backgroundColor: 'transparent' }}
                  typography="h1"
                  value={isWithdraw ? rwaTokenAmount : usdcAmount}
                  onChange={isWithdraw ? setRwaTokenAmount : setUsdcAmount}
                />

                <div className="shrink-0 flex items-center gap-1">
                  {isWithdraw ? (
                    redemptionConfig ? (
                      <Image
                        src={redemptionConfig.RWAToken.logoURI}
                        alt={redemptionConfig.RWAToken.name}
                        width={24}
                        height={24}
                      />
                    ) : null
                  ) : subscriptionConfig ? (
                    <Image
                      src={subscriptionConfig.USDCMock.logoURI}
                      alt={subscriptionConfig.USDCMock.name}
                      width={24}
                      height={24}
                    />
                  ) : null}

                  <div className="text-base font-semibold">
                    {(isWithdraw
                      ? redemptionConfig?.RWAToken.symbol
                      : subscriptionConfig?.USDCMock.symbol) ?? '-'}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-stretch gap-2">
            {isWithdraw ? null : (
              <>
                <div className="flex justify-between text-sm font-medium leading-[15px]">
                  <div>Effctive date</div>
                  <div className="font-semibold">
                    {subscriptionConfig
                      ? formatDate(subscriptionConfig.startTime)
                      : '-'}
                  </div>
                </div>
                <div className="flex justify-between text-sm font-medium leading-[15px]">
                  <div>Redemption open</div>
                  <div className="font-semibold">
                    {redemptionConfig
                      ? formatDate(redemptionConfig.startTime)
                      : '-'}
                  </div>
                </div>
              </>
            )}
            <div className="flex items-start gap-2 p-3 border border-[#D9D9D9] rounded-lg">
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
                  fill-opacity="0.5"
                />
              </svg>
              <div className="text-sm text-secondary font-medium">
                <a
                  className="underline"
                  href="https://www.google.com"
                  target="_blank"
                >
                  According to the fund&apos;s requirements,
                </a>
                if your investment funds last for less than one year, withdrawal
                will incur a <span className="text-[#1539A3]">2% penalty</span>
              </div>
            </div>
          </div>
          <button
            className="mt-auto btn primary gap-[2px] px-3 py-2 flex-col h-[52px] text-lg font-medium leading-[20px]"
            disabled={isWithdraw ? withdrawBtn.disabled : depositBtn.disabled}
            onClick={isWithdraw ? withdrawBtn.onClick : depositBtn.onClick}
          >
            {isWithdraw ? withdrawBtn.text : depositBtn.text}
          </button>
        </div>
      </div>
    </>
  );
};
