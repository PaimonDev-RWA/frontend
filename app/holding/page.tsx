'use client';

import { UserTotalPortfolioValueChart } from '@/components/UserTotalPortfolioValueChart';
import { PRODUCT_LOGO_LIST } from '@/constants/config';
import { DEFAULT_PRODUCT_LIST_DATA } from '@/constants/defaultData';
import { PRODUCT_LIST_URL, USER_REQUEST_URL } from '@/constants/url';
import { ProductListI, UserRequestI } from '@/utils/types';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import Image from 'next/image';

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

  const { data, isLoading } = useQuery<UserRequestI>({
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
        return response.json();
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

      <div className="mt-7 px-16">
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
                  <Image src={logo} alt={name} width={24} height={24} />
                ) : (
                  ICON && <ICON />
                )}
                <div className="text-lg leading-[20px]">{name}</div>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
