import {
  addChainParametersMap,
  ChainConfigs,
  ProductName,
  ProductTermsOfUseUrl,
} from '@/constants/config';
import { useProductNameByPathname } from '@/hooks/useProductNameByPathname';
import { useContractRequest } from '@/providers/ContractRequestProvider';
import { useKYC } from '@/providers/KYCProvider';
import { OpCode } from '@/submission/spec';
import { useSubmissionExecute } from '@/submission/useSubmissionExecute';
import { formatDate } from '@/utils/time';
import { StatisticsI } from '@/utils/types';
import { useChainConfig, useGlobalStatus } from '@/utils/useGlobalStatus';
import {
  encodeRWAManagerRedeem,
  encodeRWAManagerSubscribe,
  fetchERC20HelperIsERC20,
} from '@dodoex/dodo-contract-request';
import { Loading } from '@dodoex/icons';
import { useWalletStore } from '@dodoex/wallet-web3';
import { formatTokenAmountNumber } from '@dodoex/widgets';
import { Interface } from '@ethersproject/abi';
import { useMutation, useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import clsx from 'clsx';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { NumberInput } from './NumberInput';
import SwitchNetwork from './walletConnect/SwitchNetwork';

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
    <div className={`flex min-h-[84px] items-center gap-7 ${index > 1 ? 'mt-10' : ''}`}>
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
  subscription: StatisticsI['data']['subscription'] | undefined;
  redemption: StatisticsI['data']['redemption'] | undefined;
  infoVisible: boolean;
  onlyDepositInfo?: boolean;
  disableWithdraw?: boolean;
  onClose?: () => void;
  chains?: StatisticsI['data']['chains'];
  redirectTradeButton?: any;
  isSingleChain?: boolean;
}

export const DepositOrWithdrawForm = ({
  subscription,
  redemption,
  infoVisible,
  onlyDepositInfo,
  disableWithdraw,
  onClose,
  chains,
  redirectTradeButton,
  isSingleChain
}: DepositFormProps) => {
  const { account } = useWalletStore();
  const execute = useSubmissionExecute();
  const { contractRequests } = useContractRequest();
  const router = useRouter();
  const productName = useProductNameByPathname();
  const chainId = useGlobalStatus((state) => state.chainId);
  const currentConnectedChainId = useWalletStore((state) => state.chainId);
  const connectedWallet = useWalletStore((state) => state.connected?.wallet);
  const chainConfig = useChainConfig();
  const [showSwitchChain, setShowSwitchChain] = useState(false);
  const currentChain = useMemo(
    () => chains?.find((chain) => Number(chain.chainId) === chainId),
    [chains, chainId],
  );

  const [type, setType] = useState<'deposit' | 'withdraw'>('deposit');
  const [usdcAmount, setUsdcAmount] = useState('');
  const [rwaTokenAmount, setRwaTokenAmount] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('termsAccepted') === 'true';
    }
    return false;
  });

  const kyc = useKYC();

  const subscriptionConfig = useMemo(() => {
    const matched = subscription?.find(
      (s) => s.chainId === Number(currentChain?.chainId),
    );
    if (!currentChain?.managerAddress || !matched) return null;
    const config = chainConfig.RWAManagerConfig[currentChain.managerAddress];
    if (!config) return null;
    return {
      ...config,
      ...matched,
    };
  }, [subscription, currentChain, chainConfig]);

  const redemptionConfig = useMemo(() => {
    const matched = redemption?.find(
      (s) => s.chainId === Number(currentChain?.chainId),
    );
    if (!currentChain?.managerAddress || !matched) return null;
    const config = chainConfig.RWAManagerConfig[currentChain.managerAddress];
    if (!config) return null;
    return {
      ...config,
      ...matched,
    };
  }, [redemption, currentChain, chainConfig]);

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

  const userDepositQuery = useQuery({
    queryKey: [
      'contract-request',
      'userUSDCBalance-userCap-totalCap-totalBalance',
      account,
      subscriptionConfig?.address,
    ],
    enabled: !!account && subscriptionConfig?.address != null,
    queryFn: async () => {
      if (
        !contractRequests ||
        !account ||
        !subscriptionConfig ||
        !subscriptionConfig.chainId ||
        !subscriptionConfig.address
      ) {
        return null;
      }
      const iface = new Interface([
        'function userUSDCBalance(address) external view returns (uint256)',
        'function userCap() external view returns (uint256)',
        'function totalCap() external view returns (uint256)',
        'function totalBalance() external view returns (uint256)',
      ]);
      const userUSDCBalance = await contractRequests.batchCall<bigint>(
        subscriptionConfig.chainId,
        subscriptionConfig.address,
        iface.encodeFunctionData('userUSDCBalance', [account]),
        [{ internalType: 'uint256', name: 'userUSDCBalance', type: 'uint256' }],
      );
      const userCap = await contractRequests.batchCall<bigint>(
        subscriptionConfig.chainId,
        subscriptionConfig.address,
        iface.encodeFunctionData('userCap'),
        [{ internalType: 'uint256', name: 'userCap', type: 'uint256' }],
      );
      const totalCap = await contractRequests.batchCall<bigint>(
        subscriptionConfig.chainId,
        subscriptionConfig.address,
        iface.encodeFunctionData('totalCap'),
        [{ internalType: 'uint256', name: 'totalCap', type: 'uint256' }],
      );
      const totalBalance = await contractRequests.batchCall<bigint>(
        subscriptionConfig.chainId,
        subscriptionConfig.address,
        iface.encodeFunctionData('totalBalance'),
        [{ internalType: 'uint256', name: 'totalBalance', type: 'uint256' }],
      );
      if (
        userUSDCBalance == null ||
        userCap == null ||
        totalCap == null ||
        totalBalance == null
      ) {
        return null;
      }
      const userUSDCBalanceBN = new BigNumber(userUSDCBalance.toString()).div(
        `1e${subscriptionConfig.USDCMock.decimals}`,
      );
      const userCapBN = new BigNumber(userCap.toString()).div(
        `1e${subscriptionConfig.USDCMock.decimals}`,
      );
      const totalCapBN = new BigNumber(totalCap.toString()).div(
        `1e${subscriptionConfig.USDCMock.decimals}`,
      );
      const totalBalanceBN = new BigNumber(totalBalance.toString()).div(
        `1e${subscriptionConfig.USDCMock.decimals}`,
      );
      return {
        userUSDCBalanceBN,
        userCapBN,
        totalCapBN,
        totalBalanceBN,
      };
    },
  });

  const userRedeemQuery = useQuery({
    queryKey: [
      'contract-request',
      'userRWABalance-userCap-totalCap-totalBalance',
      account,
      redemptionConfig?.address,
    ],
    enabled: !!account && redemptionConfig?.address != null,
    queryFn: async () => {
      if (
        !contractRequests ||
        !account ||
        !redemptionConfig ||
        !redemptionConfig.chainId ||
        !redemptionConfig.address
      ) {
        return null;
      }
      const iface = new Interface([
        'function userRWABalance(address) external view returns (uint256)',
        'function userCap() external view returns (uint256)',
        'function totalCap() external view returns (uint256)',
        'function totalBalance() external view returns (uint256)',
      ]);
      const userRWABalance = await contractRequests.batchCall<bigint>(
        redemptionConfig.chainId,
        redemptionConfig.address,
        iface.encodeFunctionData('userRWABalance', [account]),
        [{ internalType: 'uint256', name: 'userRWABalance', type: 'uint256' }],
      );
      const userCap = await contractRequests.batchCall<bigint>(
        redemptionConfig.chainId,
        redemptionConfig.address,
        iface.encodeFunctionData('userCap'),
        [{ internalType: 'uint256', name: 'userCap', type: 'uint256' }],
      );
      const totalCap = await contractRequests.batchCall<bigint>(
        redemptionConfig.chainId,
        redemptionConfig.address,
        iface.encodeFunctionData('totalCap'),
        [{ internalType: 'uint256', name: 'totalCap', type: 'uint256' }],
      );
      const totalBalance = await contractRequests.batchCall<bigint>(
        redemptionConfig.chainId,
        redemptionConfig.address,
        iface.encodeFunctionData('totalBalance'),
        [{ internalType: 'uint256', name: 'totalBalance', type: 'uint256' }],
      );
      if (
        userRWABalance == null ||
        userCap == null ||
        totalCap == null ||
        totalBalance == null
      ) {
        return null;
      }
      const userRWABalanceBN = new BigNumber(userRWABalance.toString()).div(
        `1e${redemptionConfig.RWAToken.decimals}`,
      );
      const userCapBN = new BigNumber(userCap.toString()).div(
        `1e${redemptionConfig.RWAToken.decimals}`,
      );
      const totalCapBN = new BigNumber(totalCap.toString()).div(
        `1e${redemptionConfig.RWAToken.decimals}`,
      );
      const totalBalanceBN = new BigNumber(totalBalance.toString()).div(
        `1e${redemptionConfig.RWAToken.decimals}`,
      );
      return {
        userRWABalanceBN,
        userCapBN,
        totalCapBN,
        totalBalanceBN,
      };
    },
  });

  const [USDCBalance, USDCAllowance] = useMemo(() => {
    if (!USDCQuery.data) {
      return [new BigNumber(NaN), new BigNumber(NaN)];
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

  const [RWATokenBalance] = useMemo(() => {
    if (!RWATokenQuery.data) {
      return [new BigNumber(NaN), new BigNumber(NaN)];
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
          subtitle: 'Approval',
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

  const [isDepositExceeded, maxDepositAmount] = useMemo(() => {
    if (!userDepositQuery.data || !subscriptionConfig) {
      return [false, new BigNumber(Infinity)];
    }
    const { userUSDCBalanceBN, userCapBN, totalCapBN, totalBalanceBN } =
      userDepositQuery.data;
    const usdcAmountBN = new BigNumber(usdcAmount).dp(
      subscriptionConfig.USDCMock.decimals,
      BigNumber.ROUND_DOWN,
    );
    if (
      totalBalanceBN.plus(usdcAmountBN).gt(totalCapBN) ||
      userUSDCBalanceBN.plus(usdcAmountBN).gt(userCapBN)
    ) {
      return [
        true,
        BigNumber.min(
          totalCapBN.minus(totalBalanceBN),
          userCapBN.minus(userUSDCBalanceBN),
        ),
      ];
    }

    return [false, new BigNumber(Infinity)];
  }, [userDepositQuery.data, usdcAmount, subscriptionConfig]);

  const [isDepositLowerThanMinDepositAmount, minDepositAmount] = useMemo(() => {
    const { minDepositAmount } = chainConfig;
    if (!subscriptionConfig) {
      return [false, minDepositAmount];
    }
    const usdcAmountBN = new BigNumber(usdcAmount).dp(
      subscriptionConfig.USDCMock.decimals,
      BigNumber.ROUND_DOWN,
    );
    return [usdcAmountBN.lt(minDepositAmount), minDepositAmount];
  }, [usdcAmount, subscriptionConfig, chainConfig]);

  const [isWithdrawExceeded, maxWithdrawAmount] = useMemo(() => {
    if (!userRedeemQuery.data || !redemptionConfig) {
      return [false, new BigNumber(Infinity)];
    }
    const { userRWABalanceBN, userCapBN, totalCapBN, totalBalanceBN } =
      userRedeemQuery.data;
    const rwaTokenAmountBN = new BigNumber(rwaTokenAmount).dp(
      redemptionConfig.RWAToken.decimals,
      BigNumber.ROUND_DOWN,
    );
    if (
      totalBalanceBN.plus(rwaTokenAmountBN).gt(totalCapBN) ||
      userRWABalanceBN.plus(rwaTokenAmountBN).gt(userCapBN)
    ) {
      return [
        true,
        BigNumber.min(
          totalCapBN.minus(totalBalanceBN),
          userCapBN.minus(userRWABalanceBN),
        ),
      ];
    }
    return [false, new BigNumber(Infinity)];
  }, [userRedeemQuery.data, rwaTokenAmount, redemptionConfig]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('termsAccepted', termsAccepted.toString());
    }
  }, [termsAccepted]);

  const subscribeMutation = useMutation({
    mutationFn: async () => {
      console.log(
        'subscribeMutation',
        account,
        subscriptionConfig,
        isDepositExceeded,
        isDepositLowerThanMinDepositAmount,
        kyc.type,
      );
      if (
        !account ||
        !subscriptionConfig ||
        !subscriptionConfig.manager ||
        !subscriptionConfig.period ||
        isDepositExceeded ||
        isDepositLowerThanMinDepositAmount ||
        kyc.type !== 'verified'
      ) {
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
        kyc.proofs,
      );
      const result = await execute({
        brief: 'subscribe',
        subtitle: 'RequestSubscribe',
        spec: {
          opcode: OpCode.TX,
          data,
          to: subscriptionConfig.manager,
          value: '0x0',
        },
        successBack: () => {
          USDCQuery.refetch();
          RWATokenQuery.refetch();
          userDepositQuery.refetch();
          setUsdcAmount('');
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
        redemptionConfig.period == null ||
        isWithdrawExceeded ||
        kyc.type !== 'verified'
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
        kyc.proofs,
      );
      const result = await execute({
        brief: 'redeem',
        subtitle: 'RedemptionRequested',
        spec: {
          opcode: OpCode.TX,
          data,
          to: redemptionConfig.manager,
          value: '0x0',
        },
        successBack: () => {
          USDCQuery.refetch();
          RWATokenQuery.refetch();
          userRedeemQuery.refetch();
          setRwaTokenAmount('');
        },
      });
      return result;
    },
  });

  const depositBtn = useMemo(() => {
    if (!account) {
      return {
        disabled: false,
        text: 'Connect a wallet',
        onClick: () => useGlobalStatus.setState({ openConnectWallet: true }),
      };
    }
    if (chainId !== currentConnectedChainId && connectedWallet) {
      return {
        disabled: false,
        text: `Switch to ${ChainConfigs[chainId].name}`,
        onClick: () => {
          if (!connectedWallet.switchChain) return;
          const params = addChainParametersMap[chainId];
          connectedWallet
            .switchChain({ addChainDirectly: true, addChainParameters: params })
            .then(({ result }) => {
              if (result) {
                useWalletStore.setState({ chainId });
              }
            });
        },
      };
    }
    if (kyc.type === 'loading') {
      return {
        disabled: true,
        text: 'Checking your KYC status…',
      };
    }
    if (kyc.type !== 'verified') {
      return {
        disabled: true,
        text: `Deposit ${subscriptionConfig?.USDCMock.symbol}`,
      };
    }
    if (
      !subscriptionConfig ||
      !subscriptionConfig.startTime ||
      Date.now() < subscriptionConfig.startTime * 1000
    ) {
      return {
        disabled: true,
        isSubscriptionConfigIsNull: true,
        text: `Deposit ${subscriptionConfig?.USDCMock.symbol}`,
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
    if (isDepositExceeded || isDepositLowerThanMinDepositAmount) {
      return {
        disabled: true,
        text: `Deposit ${subscriptionConfig?.USDCMock.symbol}`,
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
        text: `Approve ${subscriptionConfig?.USDCMock.symbol}`,
        onClick: () => approveUSDCMutation.mutate(),
      };
    }
    if (!termsAccepted) {
      return {
        disabled: true,
        text: (
          <>
            Please accept Terms of Use
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M13 4L13 16.17L18.59 10.58L20 12L12 20L4 12L5.41 10.59L11 16.17L11 4H13Z"
                fill="black"
                fill-opacity="0.3"
              />
            </svg>
          </>
        ),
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
      text: `Deposit ${subscriptionConfig?.USDCMock.symbol}`,
      onClick: () => subscribeMutation.mutate(),
    };
  }, [
    account,
    kyc.type,
    subscriptionConfig,
    usdcAmount,
    isDepositExceeded,
    isDepositLowerThanMinDepositAmount,
    USDCBalance,
    approveUSDCMutation,
    USDCAllowance,
    subscribeMutation,
    termsAccepted,
    chainId,
    currentConnectedChainId,
    connectedWallet,
  ]);

  const withdrawBtn = useMemo(() => {
    if (!account) {
      return {
        disabled: false,
        text: 'Connect a wallet',
        onClick: () => useGlobalStatus.setState({ openConnectWallet: true }),
      };
    }
    if (chainId !== currentConnectedChainId && connectedWallet) {
      return {
        disabled: false,
        text: `Switch to ${ChainConfigs[chainId].name}`,
        onClick: () => {
          if (!connectedWallet.switchChain) return;
          const params = addChainParametersMap[chainId];
          connectedWallet
            .switchChain({ addChainDirectly: true, addChainParameters: params })
            .then(({ result }) => {
              if (result) useWalletStore.setState({ chainId });
            });
        },
      };
    }
    if (
      !redemptionConfig ||
      !redemptionConfig.startTime ||
      Date.now() < redemptionConfig.startTime * 1000
    ) {
      return {
        disabled: true,
        text: 'Request withdraw',
        isSubscriptionConfigIsNull: true,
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
    if (isWithdrawExceeded) {
      return {
        disabled: true,
        text: 'Request withdraw',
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
        text: 'Requesting withdraw...',
      };
    }
    return {
      disabled: false,
      text: 'Request withdraw',
      onClick: () => redeemMutation.mutate(),
    };
  }, [
    account,
    redemptionConfig,
    rwaTokenAmount,
    isWithdrawExceeded,
    RWATokenBalance,
    redeemMutation,
    chainId,
    currentConnectedChainId,
    connectedWallet,
  ]);

  const [step3Title, step3Description] = useMemo(() => {
    switch(productName) {
      case ProductName.BCRED:
        return ['Enjoy the yield', `Keep your ${subscriptionConfig?.RWAToken.symbol} and enjoy the yield by the most famous wall street fund`]
      case ProductName.SpaceX:
        return ['Enjoy the Rocket-like Growth', `Keep your ${subscriptionConfig?.RWAToken.symbol} and enjoy the explosive growth`]
      default:
        return ['Enjoy the Growth', `Keep Your ${subscriptionConfig?.RWAToken.symbol} and enjoy the exponential growth`]
    }
  }, [productName, subscriptionConfig])

  return (
    <>
      {infoVisible && (
        <div className="flex-1 hidden md:flex flex-col items-stretch">
          <Step
            index={1}
            title={
              type === 'deposit'
                ? `Deposit ${subscriptionConfig?.USDCMock.symbol}`
                : 'Request withdraw'
            }
            active
          >
            {type === 'deposit'
              ? `Deposit ${subscriptionConfig?.USDCMock.symbol} token before the time below to participate in the program`
              : `Request withdraw and lock your ${subscriptionConfig?.RWAToken.symbol} in contract`}
          </Step>
          <Step
            index={2}
            title={
              type === 'deposit'
                ? `Claim ${subscriptionConfig?.RWAToken.symbol}`
                : 'Redeem open'
            }
            active={false}
          >
            {type === 'deposit'
              ? `${subscriptionConfig?.RWAToken.symbol} will become claimable after the date`
              : 'Redeem will open after withdraw open date'}
          </Step>
          <Step
            index={3}
            title={
              type === 'deposit'
                ? step3Title
                : `Claim ${subscriptionConfig?.USDCMock.symbol}`
            }
            active={false}
          >
            {type === 'deposit'
              ? step3Description
              : `Enjoy your yield and claim your ${subscriptionConfig?.USDCMock.symbol}`}
          </Step>
        </div>
      )}
      <div className="flex flex-col md:gap-2">
        <div
          className={clsx(
            'w-full flex flex-col justify-between items-stretch bg-white md:shadow-[0_4px_10px_0px_rgba(0,0,0,0.1)]',
            infoVisible ? 'md:max-w-[500px]' : 'md:max-w-[400px]',
            onlyDepositInfo ? 'min-h-[402px]' : 'min-h-[496px]',
          )}
        >
          <div className="flex justify-between items-center pt-5 px-5 border-b border-[#D9D9D9]">
            <div className="flex gap-7">
              <button
                className={`btn px-0 pb-4 md:pb-5 relative ${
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
                disabled={disableWithdraw}
                className={`btn px-0 pb-4 md:pb-5 relative ${
                  type === 'withdraw'
                    ? 'font-semibold'
                    : 'text-secondary font-medium'
                }`}
                onClick={() => setType('withdraw')}
              >
                <div className="flex items-center text-lg leading-[20px]">
                  Withdraw
                  {disableWithdraw && (
                    <div className="text-xs p-1 ml-1 rounded-[2px] bg-[#0000000A]">
                      Not Available
                    </div>
                  )}
                </div>{' '}
                <div
                  className={`absolute bottom-[-1px] left-0 w-full h-px bg-[#000000] ${
                    type === 'withdraw' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            </div>
            <div className="mb-4 md:hidden" onClick={onClose}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18.3642 16.9497L16.95 18.364L12.0002 13.4142L7.05048 18.364L5.63627 16.9497L10.586 12L5.63627 7.05025L7.05048 5.63604L12.0002 10.5858L16.95 5.63604L18.3642 7.05025L13.4144 12L18.3642 16.9497Z"
                  fill="black"
                />
              </svg>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-between items-stretch gap-5 pt-7 px-5 pb-5">
            <div className="flex flex-col gap-2">
              <div className="bg-main px-3 py-3 flex justify-between items-center">
                <div className="text-sm font-medium text-secondary leading-[15px]">
                  From chain
                </div>
                {!isSingleChain && <div
                  className="flex items-center gap-1 relative cursor-pointer"
                  onClick={() => setShowSwitchChain(!showSwitchChain)}
                >
                  <Image
                    src={chainConfig.logo}
                    alt={chainConfig.name}
                    width={24}
                    height={24}
                  />
                  <div className="text-base font-semibold leading-[17px]">
                    {chainConfig.name}
                  </div>
                  <button className="btn px-0">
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
                  </button>
                  {showSwitchChain && (
                    <SwitchNetwork
                      onSwitchCallback={() => setShowSwitchChain(false)}
                    />
                  )}
                </div>}
              </div>
              <div>
                <div
                  className={clsx(
                    'bg-main px-[11px] pt-[11px] pb-[19px] flex flex-col gap-5 border border-[#F0F0F0]',
                    (
                      isWithdraw
                        ? isWithdrawExceeded
                        : isDepositExceeded ||
                          isDepositLowerThanMinDepositAmount
                    )
                      ? 'border-[#FF4545]'
                      : undefined,
                  )}
                >
                  <div className="flex justify-between items-center">
                    <div className="text-sm font-medium text-secondary leading-[15px]">
                      {isWithdraw
                        ? `Provide ${redemptionConfig?.RWAToken.symbol ?? '-'}`
                        : 'Deposit token'}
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
                {(isWithdraw ? false : isDepositLowerThanMinDepositAmount) && (
                  <div className="pt-1 text-xs text-[#FF4545] leading-[13px]">
                    Minimum deposit:&nbsp;
                    {formatTokenAmountNumber({
                      input: minDepositAmount,
                      decimals: subscriptionConfig?.USDCMock.decimals,
                    })}
                  </div>
                )}
                {(isWithdraw ? isWithdrawExceeded : isDepositExceeded) && (
                  <div className="pt-1 text-xs text-[#FF4545] leading-[13px]">
                    Maximum {isWithdraw ? 'withdraw' : 'deposit'}:&nbsp;
                    {formatTokenAmountNumber({
                      input: isWithdraw ? maxWithdrawAmount : maxDepositAmount,
                      decimals: isWithdraw
                        ? redemptionConfig?.RWAToken.decimals
                        : subscriptionConfig?.USDCMock.decimals,
                    })}
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col items-stretch gap-2">
              {isWithdraw ? null : (
                <>
                  <div className="flex justify-between text-sm font-medium leading-[15px]">
                    <div>Minimum Deposit</div>
                    <div className="font-semibold text-active">
                      $
                      {formatTokenAmountNumber({
                        input: minDepositAmount,
                        decimals: subscriptionConfig?.USDCMock.decimals,
                      })}
                    </div>
                  </div>
                  {onlyDepositInfo ? null : (
                    <>
                      <div className="flex justify-between text-sm font-medium leading-[15px]">
                        <div>Effective Date</div>
                        <div className="font-semibold">
                          {subscriptionConfig?.startTime
                            ? formatDate(subscriptionConfig.startTime)
                            : '-'}
                        </div>
                      </div>
                      <div className="flex justify-between text-sm font-medium leading-[15px]">
                        <div>Next Redemption Date</div>
                        <div className="font-semibold">
                          {redemptionConfig?.startTime
                            ? formatDate(redemptionConfig.startTime)
                            : '-'}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
              {/* <div className="flex items-start gap-2 p-3 border border-[#D9D9D9] rounded-lg">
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
                <div className="text-sm text-secondary font-medium">
                  <a
                    className="underline"
                    href={ProductTermsOfUseUrl[productName]}
                    target="_blank"
                  >
                    According to the fund&apos;s requirements,
                  </a>
                  if your investment funds last for less than one year, withdrawal
                  will incur a{' '}
                  <span className="text-[#1539A3]">
                    {formatPercentageNumber({ input: penaltyRatio })} penalty
                  </span>
                </div>
              </div> */}
              {kyc.type === 'failed' && (
                <div className="flex items-start gap-2 p-3 border border-[#F99015] rounded-lg bg-[#F990151A]">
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
                  <div className="text-sm text-[#F99015] font-medium">
                    Verify KYC failed, please try again.
                    <a
                      className="underline"
                      href={ProductTermsOfUseUrl[productName]}
                      target="_blank"
                    >
                      Why failed?
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-auto flex items-center items-stretch gap-2">
              {isWithdraw ? null : (
                <>
                  {(kyc.type === 'unverified' || kyc.type === 'failed') && (
                    <button
                      className="basis-full btn flex-row items-center justify-center primary gap-2 px-3 py-2 h-[52px] text-lg font-medium leading-[20px]"
                      disabled={!kyc.token}
                      onClick={() => {
                        if (infoVisible && onClose) {
                          onClose();
                        }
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
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect width="20" height="20" rx="10" fill="white" />
                        <path
                          d="M7.69075 14.5V13.456H9.73075V7.996H7.69075V7.216C7.95475 7.2 8.24675 7.152 8.56675 7.072C8.88675 6.992 9.20675 6.884 9.52675 6.748C9.84675 6.612 10.1388 6.448 10.4028 6.256H10.9908V13.456H12.8748V14.5H7.69075Z"
                          fill="black"
                        />
                      </svg>
                      Verify KYC
                    </button>
                  )}
                  {kyc.type === 'pending' && (
                    <button
                      className="basis-full btn flex-row items-center justify-center primary gap-2 py-2 h-[52px] text-lg font-medium leading-[20px]"
                      disabled
                    >
                      <Loading className="w-5 text-[#00000080] animate-spin" />
                      Verifying KYC…
                    </button>
                  )}
                </>
              )}
              <button
                className={clsx(
                  'basis-full btn flex-row items-center justify-center primary gap-2 px-3 py-2 h-[52px] text-lg font-medium leading-[20px]',
                  !isWithdraw && depositBtn.isSubscriptionConfigIsNull
                    ? 'flex-col gap-[2px]'
                    : '',
                )}
                disabled={
                  isWithdraw ? withdrawBtn.disabled : depositBtn.disabled
                }
                onClick={isWithdraw ? withdrawBtn.onClick : depositBtn.onClick}
              >
                {isWithdraw ||
                kyc.type === 'loading' ||
                kyc.type === 'verified' ? null : (
                  <svg
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="0.5" width="20" height="20" rx="10" fill="white" />
                    <path
                      d="M7.67227 14.5V14.128C7.67227 13.784 7.73627 13.468 7.86427 13.18C8.00027 12.884 8.17627 12.616 8.39227 12.376C8.61627 12.136 8.86427 11.908 9.13627 11.692C9.40827 11.476 9.68427 11.268 9.96427 11.068C10.3323 10.804 10.6723 10.54 10.9843 10.276C11.2963 10.012 11.5483 9.728 11.7403 9.424C11.9403 9.12 12.0403 8.78 12.0403 8.404C12.0403 8.188 11.9883 7.988 11.8843 7.804C11.7883 7.62 11.6363 7.472 11.4283 7.36C11.2203 7.24 10.9483 7.18 10.6123 7.18C10.2443 7.18 9.94427 7.244 9.71227 7.372C9.48827 7.492 9.32027 7.66 9.20827 7.876C9.10427 8.084 9.05227 8.328 9.05227 8.608V9.1H7.80427C7.79627 9.06 7.78827 9 7.78027 8.92C7.77227 8.84 7.76827 8.74 7.76827 8.62C7.76827 8.028 7.90027 7.552 8.16427 7.192C8.43627 6.824 8.79227 6.556 9.23227 6.388C9.68027 6.212 10.1603 6.124 10.6723 6.124C11.1683 6.124 11.5843 6.196 11.9203 6.34C12.2643 6.476 12.5363 6.66 12.7363 6.892C12.9443 7.124 13.0923 7.38 13.1803 7.66C13.2763 7.94 13.3243 8.212 13.3243 8.476C13.3243 8.86 13.2563 9.208 13.1203 9.52C12.9923 9.832 12.8083 10.124 12.5683 10.396C12.3363 10.668 12.0603 10.932 11.7403 11.188C11.4283 11.436 11.0923 11.684 10.7323 11.932C10.5083 12.084 10.2883 12.24 10.0723 12.4C9.86427 12.56 9.68027 12.724 9.52027 12.892C9.36027 13.052 9.25227 13.208 9.19627 13.36H13.3723V14.5H7.67227Z"
                      fill="black"
                      fillOpacity="0.3"
                    />
                  </svg>
                )}
                {isWithdraw ? withdrawBtn.text : depositBtn.text}

                {(
                  isWithdraw
                    ? withdrawBtn.isSubscriptionConfigIsNull
                    : depositBtn.isSubscriptionConfigIsNull
                ) ? (
                  <div className="text-xs text-[#0000004D] leading-[13px]">
                    (Coming soon)
                  </div>
                ) : null}
              </button>
            </div>
            {isWithdraw ? null : (
              <div className="mt-[-8px] flex items-center gap-2 justify-center">
                <input
                  type="checkbox"
                  id="terms-checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="w-[14px] h-[14px] accent-[#2059FF] cursor-pointer"
                />
                <label
                  htmlFor="terms-checkbox"
                  className="text-xs text-secondary cursor-pointer font-medium"
                >
                  Agree{' '}
                  <a
                    href={ProductTermsOfUseUrl[productName]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    Terms of Use
                  </a>
                </label>
              </div>
            )}
          </div>
        </div>

        <div className="flex">{redirectTradeButton}</div>
      </div>
    </>
  );
};
