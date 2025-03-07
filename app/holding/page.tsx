'use client';

import { CardContainer } from '@/components/operation-cards/CardContainer';
import { CardListEmpty } from '@/components/operation-cards/CardListEmpty';
import { CardLoading } from '@/components/operation-cards/CardLoading';
import { DepositCard } from '@/components/operation-cards/DepositCard';
import { Skeleton } from '@/components/operation-cards/Skeleton';
import { UserTotalPortfolioValueChart } from '@/components/UserTotalPortfolioValueChart';
import { PRODUCT_LOGO_LIST } from '@/constants/config';
import { DEFAULT_PRODUCT_LIST_DATA } from '@/constants/defaultData';
import { PRODUCT_LIST_URL, USER_REQUEST_URL } from '@/constants/url';
import { ProductListI, UserRequestDataI } from '@/utils/types';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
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

  const [type, setType] = useState<'ongoing' | 'finished'>('ongoing');
  const [filter, setFilter] = useState<
    (typeof filterList)[number]['id'] | null
  >('All');
  const [productId, setProductId] = useState<number | null>(null);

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

  const { data, isLoading } = useQuery<UserRequestDataI>({
    queryKey: ['user-request', account, type, filter, productId],
    enabled: !!account,
    queryFn: async () => {
      try {
        const fixedParams = {
          isSub: filter === 'Deposit' ? '1' : '0',
          isRedem: filter === 'Withdraw' ? '1' : '0',
          claimable: filter === 'Claimable' ? '1' : '0',
          ongoing: type === 'ongoing' ? '1' : '0',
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

      <div className="my-7 px-16">
        <div className="flex justify-start items-center gap-7 border-b border-[#D9D9D9]">
          <button
            className={`btn px-0 pb-2 relative ${
              isOngoing
                ? 'text-[#2059FF] font-medium'
                : 'text-[#000000] font-semibold'
            }`}
            onClick={() => setType('ongoing')}
          >
            <div className="text-lg leading-[22px]">Ongoing</div>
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
            <div className="text-lg leading-[22px]">Finished</div>
            <div
              className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#2059FF] ${
                !isOngoing ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        </div>

        <div className="mt-5 flex justify-start items-center gap-2">
          {filterList.map(({ id, name }) => {
            const isActive = filter === id;
            return (
              <button
                key={id}
                className={`btn flex items-center border px-5 py-[11px] ${
                  isActive
                    ? 'border-[#FFFFFF] bg-[#FFFFFF]'
                    : 'border-[#D9D9D9]'
                }`}
                onClick={() => {
                  setFilter(id);
                  setProductId(null);
                }}
              >
                <div className="text-lg leading-[20px]">{name}</div>
              </button>
            );
          })}
          {productList.map(({ id, name, logo }) => {
            const ICON = PRODUCT_LOGO_LIST[id]?.ICON;
            return (
              <button
                key={name}
                className={`btn flex items-center gap-2 border px-5 py-[11px] ${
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
                <div className="text-lg leading-[20px]">{name}</div>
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
              const ICON = PRODUCT_LOGO_LIST[item.productId]?.ICON;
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

              return (
                <CardContainer
                  key={`${item.productId}-${item.startTime}`}
                  productLogo={productLogo}
                  productFullname={productFullname}
                  chainLogo={chainLogo}
                  chainName={chainName}
                  cardTopRight={
                    <Skeleton variant="rectangular" width={200} height={15} />
                  }
                >
                  <Skeleton variant="rectangular" width="100%" height={48} />
                  <div className="w-full h-7" />
                  <Skeleton variant="rectangular" width="100%" height={48} />
                </CardContainer>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
