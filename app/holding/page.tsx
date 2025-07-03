'use client';

import { CardContainer } from '@/components/operation-cards/CardContainer';
import { CardListEmpty } from '@/components/operation-cards/CardListEmpty';
import { CardLoading } from '@/components/operation-cards/CardLoading';
import { ClaimModal } from '@/components/operation-cards/ClaimModal';
import { Countdown } from '@/components/operation-cards/Countdown';
import { OperationRowContainer } from '@/components/operation-cards/OperationRowContainer';
import { RedeemModal } from '@/components/operation-cards/RedeemModal';
import { UserTotalPortfolioValueChart } from '@/components/UserTotalPortfolioValueChart';
import {
  ChainConfigs,
  PRODUCT_LOGO_LIST,
  ProductName,
} from '@/constants/config';
import { DEFAULT_PRODUCT_LIST_DATA } from '@/constants/defaultData';
import { PRODUCT_LIST_URL, USER_REQUEST_URL } from '@/constants/url';
import { formatDate } from '@/utils/time';
import { ProductListI, UserRequestDataI } from '@/utils/types';
import {
  convertRWAToUSDC,
  convertUSDCToRWA,
  formatBigNumber,
} from '@/utils/utils';
import { useWalletStore } from '@dodoex/wallet-web3';
import { formatTokenAmountNumber } from '@dodoex/widgets';
import { useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import clsx from 'clsx';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const filterList = [
  {
    id: 'All',
    name: 'All',
  },
  {
    id: 'Deposit',
    name: 'Deposit',
  },
  {
    id: 'Withdraw',
    name: 'Withdraw',
  },
  {
    id: 'Claimable',
    name: 'Claimable',
  },
];

export default function Holding() {
  const { account } = useWalletStore();
  const router = useRouter();

  const [type, setType] = useState<'ongoing' | 'finished'>('ongoing');
  const [filter, setFilter] = useState<
    (typeof filterList)[number]['id'] | null
  >('All');
  const [productId, setProductId] = useState<number | null>(null);
  const [cardActive, setCardActive] = useState(0);
  const {
    data: { data: productList },
  } = useQuery<ProductListI>({
    queryKey: ['common-products'],
    queryFn: async () => {
      const response = await fetch(PRODUCT_LIST_URL, {
        method: 'GET',
        redirect: 'follow',
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    },
    initialData: DEFAULT_PRODUCT_LIST_DATA,
  });

  const { data, isLoading, refetch } = useQuery<UserRequestDataI>({
    queryKey: ['user-request', account, type, filter, productId],
    enabled: !!account,
    queryFn: async () => {
      try {
        const fixedParams = {
          isSub: filter === 'Deposit' ? '1' : '0',
          isRedem: filter === 'Withdraw' ? '1' : '0',
          claimable: filter === 'Claimable' ? '1' : '0',
          ongoing: type === 'ongoing' ? '1' : '2',
        };
        const searchParams = new URLSearchParams(fixedParams);
        if (productId) {
          searchParams.append('productId', String(productId));
        }
        if (account) {
          searchParams.append('user', account);
        }
        const response = await fetch(
          `${USER_REQUEST_URL}?${searchParams.toString()}`,
          {
            method: 'GET',
            redirect: 'follow',
          },
        );
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const result = await response.json();
        if (result.code !== 0) {
          throw new Error(result.message);
        }
        return result;
      } catch (error) {
        console.error(error);
        return null;
      }
    },
  });

  const isOngoing = type === 'ongoing';
  return (
    <>
      <UserTotalPortfolioValueChart account={account} />

      <div className="my-7 px-4 md:px-16">
        <div className="flex justify-start items-center gap-7 border-b border-[#D9D9D9]">
          <button
            className={`btn px-0 pb-2 relative ${
              isOngoing
                ? 'text-[#2059FF] font-medium'
                : 'text-[#000000] font-semibold'
            }`}
            onClick={() => setType('ongoing')}
          >
            <div className="text-xl md:text-lg leading-[22px]">Ongoing</div>
            <div
              className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#2059FF] ${
                isOngoing ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
          <button
            className={`btn px-0 pb-2 relative ${
              !isOngoing
                ? 'text-[#2059FF] font-medium'
                : 'text-[#000000] font-semibold'
            }`}
            onClick={() => setType('finished')}
          >
            <div className="text-xl md:text-lg leading-[22px]">Finished</div>
            <div
              className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#2059FF] ${
                !isOngoing ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        </div>

        <div className="mt-5 flex justify-start items-center gap-2 overflow-auto">
          {filterList.map(({ id, name }) => {
            const isActive = filter === id;
            return (
              <button
                key={id}
                className={`btn flex items-center border px-5 py-3 md:py-[11px] ${
                  isActive
                    ? 'border-[#FFFFFF] bg-[#FFFFFF]'
                    : 'border-[#D9D9D9]'
                }`}
                onClick={() => {
                  setFilter(id);
                  setProductId(null);
                }}
              >
                <div className="text-sm md:text-lg leading-[20px]">{name}</div>
              </button>
            );
          })}
          {productList.map(({ id, name, logo }) => {
            const ICON = PRODUCT_LOGO_LIST[name]?.ICON;
            return (
              <button
                key={name}
                className={`btn flex items-center gap-2 border px-5 py-3 md:py-[11px] ${
                  productId === id
                    ? 'border-[#FFFFFF] bg-[#FFFFFF]'
                    : 'border-[#D9D9D9]'
                }`}
                onClick={() => {
                  setProductId(id);
                  setFilter(null);
                }}
              >
                {logo ? (
                  <Image src={logo} alt={name} width={20} height={20} />
                ) : (
                  ICON && <ICON width={20} height={20} />
                )}
                <div className="text-sm md:text-lg leading-[20px]">{name}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col items-stretch gap-5">
          {isLoading ? (
            <CardLoading />
          ) : !data || !data.data || data.data.length === 0 ? (
            <CardListEmpty />
          ) : (
            data.data.map((item) => {
              const ICON = PRODUCT_LOGO_LIST[item.productName]?.ICON;
              const productLogo = item.productLogo ? (
                <Image
                  src={item.productLogo}
                  alt={item.productName}
                  width={36}
                  height={36}
                />
              ) : ICON ? (
                <ICON width={36} height={36} />
              ) : null;
              const productName =
                productList.find((product) => product.id === item.productId)
                  ?.fullName ?? item.productName;
              const depositUrl =
                productName === ProductName.SpaceX ? `/spcx/${ChainConfigs[item.chainId].shortName}` : '/';
              const productFullname = (
                <div className="text-lg leading-[20px]">{productName}</div>
              );
              const chainName = (
                <div className="text-xs leading-[13px] text-secondary">
                  {item.chainName}
                </div>
              );
              const chainLogo = (
                <Image
                  src={item.chainLogo}
                  alt={item.chainName}
                  width={16}
                  height={16}
                />
              );

              const now = Date.now() / 1000;
              const isDeposit = item.type === 'sub';

              const row1Ended = now > item.endTime;
              const row1Disabled =
                item.startTime <= 0 ||
                item.endTime <= 0 ||
                now < item.startTime ||
                row1Ended;

              const row2NotStarted = item.claimableTime > now;
              const row2Disabled = item.claimableTime <= 0 || row2NotStarted;

              const config = item.rwaManager
                ? ChainConfigs[item.chainId].RWAManagerConfig[item.rwaManager]
                : null;

              const balanceBN = new BigNumber(item.blance);
              const rateBN = new BigNumber(item.rate);
              const claimRatioBN = new BigNumber(item.claimRatio ?? 1e6);
              const penaltyRatioBN = new BigNumber(item.penaltyRatio ?? 0);
              const claimableAmount =
                config && balanceBN && rateBN.gt(0)
                  ? isDeposit
                    ? convertUSDCToRWA(
                        balanceBN,
                        rateBN,
                        config.USDCMock.decimals,
                      ).div(`1e${config.RWAToken.decimals}`)
                    : convertRWAToUSDC(
                        balanceBN.multipliedBy(claimRatioBN).dividedBy(1e6),
                        rateBN,
                        config.USDCMock.decimals,
                      )
                        .multipliedBy(
                          new BigNumber(1).minus(penaltyRatioBN.dividedBy(1e6)),
                        )
                        .div(`1e${config.USDCMock.decimals}`)
                  : '-';
              const balanceAmountBN = config
                ? new BigNumber(item.blance).div(
                    `1e${isDeposit ? config.USDCMock.decimals : config.RWAToken.decimals}`,
                  )
                : null;
              const icon1 = row1Ended ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="25"
                  viewBox="0 0 24 25"
                  fill="none"
                >
                  <path
                    d="M9.54998 18.5L3.84998 12.8L5.27498 11.375L9.54998 15.65L18.725 6.47498L20.15 7.89998L9.54998 18.5Z"
                    fill={isDeposit ? '#3CA26F' : '#EFAF09'}
                  />
                </svg>
              ) : isDeposit ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 25"
                  fill="none"
                >
                  <path
                    d="M21 12.5C21 13.75 20.7625 14.9208 20.2875 16.0125C19.8125 17.1042 19.1708 18.0542 18.3625 18.8625C17.5542 19.6708 16.6042 20.3125 15.5125 20.7875C14.4208 21.2625 13.25 21.5 12 21.5C10.75 21.5 9.57917 21.2625 8.4875 20.7875C7.39583 20.3125 6.44583 19.6708 5.6375 18.8625C4.82917 18.0542 4.1875 17.1042 3.7125 16.0125C3.2375 14.9208 3 13.75 3 12.5L5 12.5C5 14.45 5.67917 16.1042 7.0375 17.4625C8.39583 18.8208 10.05 19.5 12 19.5C13.95 19.5 15.6042 18.8208 16.9625 17.4625C18.3208 16.1042 19 14.45 19 12.5L21 12.5Z"
                    fill="#3CA26F"
                  />
                  <path
                    d="M8.42891 9.1L7.00391 10.5L12.0039 15.5L17.0039 10.5L15.6039 9.1L13.0039 11.675L13.0039 3.5L11.0039 3.5L11.0039 11.675L8.42891 9.1Z"
                    fill="#3CA26F"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M21 12C21 13.25 20.7625 14.4208 20.2875 15.5125C19.8125 16.6042 19.1708 17.5542 18.3625 18.3625C17.5542 19.1708 16.6042 19.8125 15.5125 20.2875C14.4208 20.7625 13.25 21 12 21C10.75 21 9.57917 20.7625 8.4875 20.2875C7.39583 19.8125 6.44583 19.1708 5.6375 18.3625C4.82917 17.5542 4.1875 16.6042 3.7125 15.5125C3.2375 14.4208 3 13.25 3 12L5 12C5 13.95 5.67917 15.6042 7.0375 16.9625C8.39583 18.3208 10.05 19 12 19C13.95 19 15.6042 18.3208 16.9625 16.9625C18.3208 15.6042 19 13.95 19 12L21 12Z"
                    fill="#EFAF09"
                  />
                  <path
                    d="M15.575 9.4L17 8L12 3L7 8L8.4 9.4L11 6.825V15H13V6.825L15.575 9.4Z"
                    fill="#EFAF09"
                  />
                </svg>
              );

              const icon2 = isDeposit ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="25"
                  viewBox="0 0 24 25"
                  fill="none"
                >
                  <path
                    d="M21 12.5C21 13.75 20.7625 14.9208 20.2875 16.0125C19.8125 17.1042 19.1708 18.0542 18.3625 18.8625C17.5542 19.6708 16.6042 20.3125 15.5125 20.7875C14.4208 21.2625 13.25 21.5 12 21.5C10.75 21.5 9.57917 21.2625 8.4875 20.7875C7.39583 20.3125 6.44583 19.6708 5.6375 18.8625C4.82917 18.0542 4.1875 17.1042 3.7125 16.0125C3.2375 14.9208 3 13.75 3 12.5L5 12.5C5 14.45 5.67917 16.1042 7.0375 17.4625C8.39583 18.8208 10.05 19.5 12 19.5C13.95 19.5 15.6042 18.8208 16.9625 17.4625C18.3208 16.1042 19 14.45 19 12.5L21 12.5Z"
                    fill="#3CA26F"
                  />
                  <path
                    d="M8.42891 9.1L7.00391 10.5L12.0039 15.5L17.0039 10.5L15.6039 9.1L13.0039 11.675L13.0039 3.5L11.0039 3.5L11.0039 11.675L8.42891 9.1Z"
                    fill="#3CA26F"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="25"
                  viewBox="0 0 24 25"
                  fill="none"
                >
                  <path
                    d="M21 12.5C21 13.75 20.7625 14.9208 20.2875 16.0125C19.8125 17.1042 19.1708 18.0542 18.3625 18.8625C17.5542 19.6708 16.6042 20.3125 15.5125 20.7875C14.4208 21.2625 13.25 21.5 12 21.5C10.75 21.5 9.57917 21.2625 8.4875 20.7875C7.39583 20.3125 6.44583 19.6708 5.6375 18.8625C4.82917 18.0542 4.1875 17.1042 3.7125 16.0125C3.2375 14.9208 3 13.75 3 12.5L5 12.5C5 14.45 5.67917 16.1042 7.0375 17.4625C8.39583 18.8208 10.05 19.5 12 19.5C13.95 19.5 15.6042 18.8208 16.9625 17.4625C18.3208 16.1042 19 14.45 19 12.5L21 12.5Z"
                    fill="#EFAF09"
                  />
                  <path
                    d="M15.575 9.9L17 8.5L12 3.5L7 8.5L8.4 9.9L11 7.325V15.5H13V7.325L15.575 9.9Z"
                    fill="#EFAF09"
                  />
                </svg>
              );
              return (
                <CardContainer
                  key={`${item.productId}-${item.startTime}`}
                  productLogo={productLogo}
                  productFullname={productFullname}
                  chainLogo={chainLogo}
                  chainName={chainName}
                  cardTopRight={
                    <div>
                      <span className="text-xs md:text-sm leading-[15px] text-secondary font-medium">
                        {isDeposit
                          ? 'Deposit open date:'
                          : 'Withdraw open date:'}
                      </span>
                      &nbsp;
                      <span className="text-xs md:text-sm leading-[15px] text-primary font-bold">
                        {formatDate(item.startTime)}
                      </span>
                    </div>
                  }
                >
                  <div className="md:hidden flex items-center bg-white p-5 pb-2 overflow-auto">
                    <div
                      className={clsx(
                        'md:w-[285px] grow-0 shrink-0 flex',
                        cardActive === 0 ? '' : 'opacity-30',
                      )}
                      onClick={() => setCardActive(0)}
                    >
                      <div
                        className="pl-2 py-2 pr-4 rounded-[18px] flex items-center justify-start gap-2"
                        style={{
                          backgroundColor:
                            cardActive === 0
                              ? 'rgba(239, 175, 9, 0.1)'
                              : 'rgba(0, 0, 0, 0.1)',
                        }}
                      >
                        {icon1}
                        <div className="text-base leading-[17px] text-primary font-medium">
                          {isDeposit
                            ? `Deposit ${config?.USDCMock.symbol ?? '-'}`
                            : 'Request Withdraw'}
                        </div>
                      </div>
                    </div>
                    <div className="min-w-[20px] h-[3px] bg-[#0000001A]" />
                    <div
                      className={clsx(
                        'md:w-[285px] grow-0 shrink-0 flex',
                        cardActive === 1 ? '' : 'opacity-30',
                      )}
                      onClick={() => setCardActive(1)}
                    >
                      <div
                        className="pl-2 py-2 pr-4 rounded-[18px] flex items-center justify-start gap-2"
                        style={{
                          backgroundColor:
                            cardActive === 1
                              ? 'rgba(239, 175, 9, 0.1)'
                              : 'rgba(0, 0, 0, 0.1)',
                        }}
                      >
                        {icon1}
                        <div className="text-base leading-[17px] text-primary font-medium">
                          {isDeposit
                            ? `Deposit ${config?.USDCMock.symbol ?? '-'}`
                            : 'Request Withdraw'}
                        </div>
                      </div>
                    </div>
                  </div>
                  <OperationRowContainer
                    active={cardActive === 0}
                    disabled={row1Disabled}
                    title={
                      isDeposit
                        ? `Deposit ${config?.USDCMock.symbol ?? '-'}`
                        : 'Request Withdraw'
                    }
                    icon={icon1}
                    backgroundColor={isDeposit ? '#3CA26F1A' : '#EFAF091A'}
                    column1Title={
                      isDeposit ? 'Deposit ends in' : 'Request ends in'
                    }
                    column1Value={
                      row1Disabled ? (
                        formatDate(item.endTime)
                      ) : (
                        <Countdown
                          currentTimestamp={now}
                          endTimestamp={item.endTime}
                          onComplete={refetch}
                        />
                      )
                    }
                    column2Title={
                      isDeposit ? 'You have deposited' : 'You have requested'
                    }
                    column2Value={formatBigNumber(balanceAmountBN)}
                    token={isDeposit ? config?.USDCMock : config?.RWAToken}
                  >
                    <RedeemModal
                      account={account}
                      disabled={row1Disabled}
                      userRequest={item}
                      config={config}
                      refetch={refetch}
                    />
                    <button
                      className="btn blue flex-1 md:flex-none"
                      disabled={row1Disabled}
                      onClick={() => {
                        router.push(depositUrl);
                      }}
                    >
                      {isDeposit ? 'Deposit more' : 'Request more'}
                    </button>
                  </OperationRowContainer>

                  <div className="w-[3px] h-[56px] ml-[19px] bg-[#0000001A] hidden md:flex" />

                  <OperationRowContainer
                    active={cardActive === 1}
                    disabled={row2Disabled}
                    title={
                      isDeposit
                        ? `Claim ${config?.RWAToken.symbol ?? '-'}`
                        : `Claim ${config?.USDCMock.symbol ?? '-'}`
                    }
                    icon={icon2}
                    backgroundColor={
                      row2NotStarted
                        ? '#0000001A'
                        : isDeposit
                          ? '#3CA26F1A'
                          : '#EFAF091A'
                    }
                    column1Title="Claim open date"
                    column1Value={
                      row2Disabled ? '--/--/--' : formatDate(item.claimableTime)
                    }
                    column2Title="Claimable amount"
                    column2Value={
                      config
                        ? formatTokenAmountNumber({
                            input: claimableAmount,
                            decimals: isDeposit
                              ? config.RWAToken.decimals
                              : config.USDCMock.decimals,
                          })
                        : '-'
                    }
                    token={isDeposit ? config?.RWAToken : config?.USDCMock}
                  >
                    <ClaimModal
                      account={account}
                      disabled={row2Disabled}
                      userRequest={item}
                      config={config}
                      refetch={refetch}
                    />
                  </OperationRowContainer>
                </CardContainer>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
