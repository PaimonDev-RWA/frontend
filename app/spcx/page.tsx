'use client';

import SPCXLogo from '@/assets/spcx-logo.svg';
import SpcxBG from '@/assets/spcx-bg.svg';
import { DepositOrWithdrawForm } from '@/components/DepositOrWithdrawForm';
import { HowToJoinModal } from '@/components/HowToJoinModal';
import SpcxBarChart from '@/components/SpcxBarChart';
import SpcxMarketValuationChart from '@/components/SpcxMarketValuationChart';
import { SpcxQAGroup } from '@/components/SpcxQAGroup';
import SpcxSingleBarChart from '@/components/SpcxSingleBarChart';
import Tooltip from '@/components/Tooltip';
import { TradeRedirectModal } from '@/components/TradeRedirectModal';
import { ProductName } from '@/constants/config';
import { STATISTICS_URL } from '@/constants/url';
import { StatisticsI } from '@/utils/types';
import { useGlobalStatus } from '@/utils/useGlobalStatus';
import { ChainId } from '@dodoex/api';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import Image from 'next/image';
import { ReactNode, useMemo, useState } from 'react';

function NumCard({
  title,
  children,
  className,
}: {
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`min-h-[160px] md:min-h-[150px] flex flex-col justify-center items-center gap-2 flex-1 self-stretch ${className ?? ''}`}
    >
      <div className="text-[#1539A3] font-semibold text-[28px] md:text-4xl">
        {children}
      </div>
      <div className="text-center text-[#000] font-medium text-sm leading-[15px]">
        {title}
      </div>
    </div>
  );
}

export default function Page() {
  const [depositDialogOpen, setDepositDialogOpen] = useState(false);
  const [isFoldMilstones, setIsFoldMilstones] = useState(true);
  const [isOpenTradeModal, setIsOpenTradeModal] = useState(false);
  const chainId = useGlobalStatus((state) => state.chainId);
  const { data } = useQuery<StatisticsI>({
    queryKey: ['statistics', ProductName.SpaceX],
    queryFn: async () => {
      const response = await fetch(
        `${STATISTICS_URL}?productName=${ProductName.SpaceX}`,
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
      return result;
    },
  });
  const {
    intro,
    apy,
    lockAmount,
    assetAmount,
    chains,
    subscription,
    redemption,
  } = data?.data ?? {};

  const sortedChains = useMemo(() => {
    if (!chains) return chains;
    const idx = chains.findIndex((chain) => chain.status === 2);
    if (idx === -1) return chains;
    const liveChain = chains[idx];
    // 移除 liveChain
    const rest = chains.slice(0, idx).concat(chains.slice(idx + 1));
    // 插入到 index 1
    return [rest[0], liveChain, ...rest.slice(1)];
  }, [chains]);

  const redirectTradeButton = useMemo(() => {
    if (chainId !== ChainId.BSC) return null;
    return (
      <>
        <button
          className="bg-gradient-to-b from-[#2059FF] to-[#36AAED] flex items-center justify-center w-full px-5 py-4 gap-5 text-white/50 hover:text-white"
          onClick={() => setIsOpenTradeModal(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
          >
            <g clipPath="url(#clip0_2995_4236)">
              <path
                d="M24 48C37.2548 48 48 37.2548 48 24C48 10.7452 37.2548 0 24 0C10.7452 0 0 10.7452 0 24C0 37.2548 10.7452 48 24 48Z"
                fill="url(#paint0_linear_2995_4236)"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M23.9288 39.9373C19.258 39.9338 15.4955 38.813 12.8667 36.7998C10.2063 34.7625 8.79492 31.8713 8.79492 28.5999C8.79492 25.4477 10.2032 23.1747 11.7966 21.6383C13.0453 20.4343 14.4233 19.6631 15.3828 19.2196C15.1659 18.5537 14.8951 17.6819 14.6529 16.7815C14.3289 15.5766 14.0109 14.1629 14.0109 13.127C14.0109 11.9009 14.2783 10.6695 14.9991 9.71261C15.7606 8.70171 16.9071 8.16016 18.2863 8.16016C19.3642 8.16016 20.2794 8.55996 20.9959 9.24976C21.6807 9.90906 22.1365 10.7847 22.4512 11.6975C23.0042 13.3013 23.2196 15.3164 23.28 17.3273H24.6011C24.6615 15.3164 24.8768 13.3013 25.4298 11.6975C25.7445 10.7847 26.2003 9.90906 26.8852 9.24976C27.6016 8.55996 28.5168 8.16016 29.5947 8.16016C30.974 8.16016 32.1204 8.70171 32.882 9.71261C33.6028 10.6695 33.8701 11.9009 33.8701 13.127C33.8701 14.1629 33.5522 15.5766 33.2281 16.7815C32.9859 17.6819 32.7152 18.5537 32.4982 19.2196C33.4577 19.6631 34.8357 20.4343 36.0844 21.6383C37.6779 23.1747 39.0861 25.4477 39.0861 28.5999C39.0861 31.8713 37.6748 34.7625 35.0144 36.7998C32.3855 38.813 28.6231 39.9338 23.9522 39.9373H23.9288Z"
                fill="#633001"
              />
              <path
                d="M18.2866 9.32617C16.2665 9.32617 15.3366 10.8486 15.3366 12.9542C15.3366 14.6277 16.4171 17.9795 16.8604 19.2843C16.9601 19.5777 16.8034 19.8993 16.5177 20.0131C14.8986 20.658 10.1206 23.0193 10.1206 28.4271C10.1206 34.1236 14.9761 38.4188 23.9301 38.4256C23.9337 38.4256 23.9372 38.4256 23.9408 38.4256C23.9444 38.4256 23.9479 38.4256 23.9515 38.4256C32.9055 38.4188 37.761 34.1236 37.761 28.4271C37.761 23.0193 32.983 20.658 31.364 20.0131C31.0782 19.8993 30.9216 19.5777 31.0213 19.2843C31.4646 17.9795 32.545 14.6277 32.545 12.9542C32.545 10.8486 31.6151 9.32617 29.595 9.32617C26.6871 9.32617 25.9623 13.4873 25.9106 17.9533C25.9071 18.2514 25.6685 18.4933 25.3734 18.4933H22.5083C22.2131 18.4933 21.9745 18.2514 21.9711 17.9533C21.9194 13.4873 21.1945 9.32617 18.2866 9.32617Z"
                fill="#D1884F"
              />
              <path
                d="M23.9515 36.6004C17.3726 36.6004 10.132 33.0428 10.1206 28.4375C10.1206 28.4447 10.1206 28.4519 10.1206 28.459C10.1206 34.1602 14.9839 38.4576 23.9515 38.4576C32.9191 38.4576 37.7824 34.1602 37.7824 28.459C37.7824 28.4519 37.7824 28.4447 37.7824 28.4375C37.771 33.0428 30.5305 36.6004 23.9515 36.6004Z"
                fill="#FEDC90"
              />
              <path
                d="M20.2962 27.0229C20.2962 28.5777 19.5688 29.3875 18.6715 29.3875C17.7742 29.3875 17.0469 28.5777 17.0469 27.0229C17.0469 25.468 17.7742 24.6582 18.6715 24.6582C19.5688 24.6582 20.2962 25.468 20.2962 27.0229Z"
                fill="#633001"
              />
              <path
                d="M30.8562 27.0229C30.8562 28.5777 30.1289 29.3875 29.2316 29.3875C28.3343 29.3875 27.6069 28.5777 27.6069 27.0229C27.6069 25.468 28.3343 24.6582 29.2316 24.6582C30.1289 24.6582 30.8562 25.468 30.8562 27.0229Z"
                fill="#633001"
              />
            </g>
            <defs>
              <linearGradient
                id="paint0_linear_2995_4236"
                x1="24"
                y1="0"
                x2="24"
                y2="48"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#53DEE9" />
                <stop offset="1" stopColor="#1FC7D4" />
              </linearGradient>
              <clipPath id="clip0_2995_4236">
                <rect width="48" height="48" rx="24" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <div className="grow flex flex-col gap-1 items-start">
            <div className="text-lg text-white font-extrabold leading-[20px]">
              No min investment limit
            </div>
            <div className="text-sm text-white leading-[15px]">
              on the Pancake AMM Pool
            </div>
          </div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5 5V19H19V12H21V19C21 20.1 20.1 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.89 3 5 3H12V5H5ZM14 5V3H21V10H19V6.41L9.17001 16.24L7.76001 14.83L17.59 5H14Z"
              fill="currentColor"
            />
          </svg>
        </button>

        <TradeRedirectModal
          open={isOpenTradeModal}
          onClose={() => setIsOpenTradeModal(false)}
          productName={ProductName.SpaceX}
        />
      </>
    );
  }, [isOpenTradeModal, chainId]);

  return (
    <>
      <div className="flex flex-col md:flex-row px-4 md:px-16 md:pt-6 pb-0 bg-no-repeat bg-bottom md:bg-right-bottom relative mt-10 md:mt-0">
        <div className="relative">
          <div className="rounded-lg border border-[rgba(0, 0, 0, 0.1)] w-fit px-3 py-[6px] flex items-center gap-1">
            <SPCXLogo />
            <div className="text-2xl leading-[26px] font-semibold">SPCX</div>
          </div>
          <div className="text-[40px] md:text-[80px] leading-[44px] md:leading-[87px] font-semibold pt-3 md:pt-5 max-w-[702px]">
            Paimon SpaceX SPV Token (SPCX)
          </div>
          <button
            className="relative z-10 mt-10 btn primary w-[240px] h-[52px]"
            onClick={() => setDepositDialogOpen(true)}
          >
            <div className="inline-block text-lg font-medium leading-[20px]">
              Invest Now
            </div>
          </button>
          <div className="md:absolute bottom-0 md:w-[702px]">
            <SpcxBG />
          </div>
        </div>
        <div className="md:ml-20 flex-1 mt-10 md:mt-0">
          <div className="w-full h-px bg-[#000] opacity-10" />
          <div className="flex-1 flex flex-col items-start gap-5 py-7">
            <div className="text-xs font-medium flex items-center gap-1 px-2 py-[3px] rounded-[4px] border border-[#0000001A]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="8"
                height="9"
                viewBox="0 0 8 9"
                fill="none"
              >
                <path
                  d="M7.09333 0.424438H0.622222C0.278578 0.424438 0 0.703017 0 1.04666V7.95333C0 8.29697 0.278578 8.57555 0.622222 8.57555H7.09333C7.43698 8.57555 7.71556 8.29697 7.71556 7.95333V1.04666C7.71556 0.703017 7.43698 0.424438 7.09333 0.424438Z"
                  fill="currentColor"
                />
              </svg>
              Name
            </div>
            <div className="text-lg font-semibold">
              Space Exploration Technologies Corp. (SpaceX)
            </div>
          </div>
          <div className="w-full h-px bg-[#000] opacity-10" />
          <div className="flex">
            <div className="flex-1">
              <div className="flex-1 flex flex-col items-start gap-5 py-7">
                <div className="text-xs font-medium flex items-center gap-1 px-2 py-[3px] rounded-[4px] border border-[#0000001A]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="8"
                    height="9"
                    viewBox="0 0 8 9"
                    fill="none"
                  >
                    <path
                      d="M7.09333 0.424438H0.622222C0.278578 0.424438 0 0.703017 0 1.04666V7.95333C0 8.29697 0.278578 8.57555 0.622222 8.57555H7.09333C7.43698 8.57555 7.71556 8.29697 7.71556 7.95333V1.04666C7.71556 0.703017 7.43698 0.424438 7.09333 0.424438Z"
                      fill="currentColor"
                    />
                  </svg>
                  Founded
                </div>
                <div className="text-lg font-semibold">2002 by Elon Musk</div>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex-1 flex flex-col items-start gap-5 py-7">
                <div className="text-xs font-medium flex items-center gap-1 px-2 py-[3px] rounded-[4px] border border-[#0000001A]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="8"
                    height="9"
                    viewBox="0 0 8 9"
                    fill="none"
                  >
                    <path
                      d="M7.09333 0.424438H0.622222C0.278578 0.424438 0 0.703017 0 1.04666V7.95333C0 8.29697 0.278578 8.57555 0.622222 8.57555H7.09333C7.43698 8.57555 7.71556 8.29697 7.71556 7.95333V1.04666C7.71556 0.703017 7.43698 0.424438 7.09333 0.424438Z"
                      fill="currentColor"
                    />
                  </svg>
                  Headquarters
                </div>
                <div className="text-lg font-semibold">
                  Hawthorne, California, USA
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-px bg-[#000] opacity-10" />
          <div>
            <div className="flex-1 flex flex-col items-start gap-5 py-7">
              <div className="text-xs font-medium flex items-center gap-1 px-2 py-[3px] rounded-[4px] border border-[#0000001A]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="8"
                  height="9"
                  viewBox="0 0 8 9"
                  fill="none"
                >
                  <path
                    d="M7.09333 0.424438H0.622222C0.278578 0.424438 0 0.703017 0 1.04666V7.95333C0 8.29697 0.278578 8.57555 0.622222 8.57555H7.09333C7.43698 8.57555 7.71556 8.29697 7.71556 7.95333V1.04666C7.71556 0.703017 7.43698 0.424438 7.09333 0.424438Z"
                    fill="currentColor"
                  />
                </svg>
                Core Businesses
              </div>
              <div className="flex flex-wrap">
                <div className="w-full md:w-auto md:basis-1/2 mb-5">
                  <div className="text-lg font-semibold">Launch Services</div>
                  <div className="text-sm text-secondary">
                    Reusable rockets (Falcon 9, Falcon Heavy)
                  </div>
                </div>
                <div className="w-full md:w-auto md:basis-1/2 mb-5">
                  <div className="text-lg font-semibold">
                    Satellite Internet
                  </div>
                  <div className="text-sm text-secondary">
                    Starlink, providing global broadband connectivity
                  </div>
                </div>
                <div className="w-full md:w-auto md:basis-1/2">
                  <div className="text-lg font-semibold">In-Development</div>
                  <div className="text-sm text-secondary">
                    Starship (interplanetary transport), Mars colonization
                    plans, LEO platforms
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-px bg-[#000] opacity-10" />
          <div className="flex-1 flex flex-col items-start gap-5 pt-7">
            <div className="flex justify-between w-full">
              <div className="text-xs font-medium flex items-center gap-1 px-2 py-[3px] rounded-[4px] border border-[#0000001A]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="8"
                  height="9"
                  viewBox="0 0 8 9"
                  fill="none"
                >
                  <path
                    d="M7.09333 0.424438H0.622222C0.278578 0.424438 0 0.703017 0 1.04666V7.95333C0 8.29697 0.278578 8.57555 0.622222 8.57555H7.09333C7.43698 8.57555 7.71556 8.29697 7.71556 7.95333V1.04666C7.71556 0.703017 7.43698 0.424438 7.09333 0.424438Z"
                    fill="currentColor"
                  />
                </svg>
                Business Milestones
              </div>
              <div
                className="flex text-secondary text-xs items-center cursor-pointer hover:text-primary"
                onClick={() => setIsFoldMilstones(!isFoldMilstones)}
              >
                {isFoldMilstones ? 'View All' : 'Fold'}
                <div
                  className={clsx(
                    'flex items-center ml-1',
                    isFoldMilstones ? 'rotate-[90deg]' : 'rotate-[-90deg]',
                  )}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M9.45024 9L6.00024 5.55L7.05024 4.5L11.5502 9L7.05024 13.5L6.00024 12.45L9.45024 9Z"
                      fill="#00000080"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex flex-col relative">
              <div className="flex items-start relative h-[76px]">
                <div className="relative">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="5"
                      cy="5"
                      r="5"
                      transform="rotate(90 5 5)"
                      fill="black"
                      fillOpacity="0.1"
                    />
                  </svg>
                  <div className="bg-[#0000001A] flex-1 w-[1px] min-h-14 ml-1 relative top-[-5px] h-full"></div>
                </div>
                <div className="flex items-start">
                  <div className="text-lg font-semibold ml-10">2023</div>
                  <div className="text-secondary text-sm flex flex-wrap ml-5 items-center min-h-[28px]">
                    89% YoY revenue growth, driven by launch cadence and
                    Starlink subscriptions
                  </div>
                </div>
              </div>
              <div className="flex items-start relative h-[76px] mt-[-12px]">
                <div className="relative">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="5"
                      cy="5"
                      r="5"
                      transform="rotate(90 5 5)"
                      fill="black"
                      fillOpacity="0.1"
                    />
                  </svg>
                  <div className="bg-[#0000001A] flex-1 w-[1px] min-h-14 ml-1 relative top-[-5px] h-full"></div>
                </div>
                <div className="flex items-start">
                  <div className="text-lg font-semibold ml-10">2021</div>
                  <div className="text-secondary text-sm flex flex-wrap ml-5 items-center min-h-[28px]">
                    Starlink reaches over 100,000 users globally
                  </div>
                </div>
              </div>
              <div className="flex items-start relative h-[76px] mt-[-12px]">
                <div className="relative">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="5"
                      cy="5"
                      r="5"
                      transform="rotate(90 5 5)"
                      fill="black"
                      fillOpacity="0.1"
                    />
                  </svg>
                  <div className="bg-[#0000001A] flex-1 w-[1px] min-h-14 ml-1 relative top-[-5px] h-full"></div>
                </div>
                <div className="flex items-start">
                  <div className="text-lg font-semibold ml-10">2020</div>
                  <div className="text-secondary text-sm flex flex-wrap ml-5 items-center min-h-[28px]">
                    First crewed launch with NASA (Demo-2) under Commercial Crew
                    Program
                  </div>
                </div>
              </div>
              {!isFoldMilstones && (
                <>
                  <div className="flex items-start relative h-[76px] mt-[-12px]">
                    <div className="relative">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle
                          cx="5"
                          cy="5"
                          r="5"
                          transform="rotate(90 5 5)"
                          fill="black"
                          fillOpacity="0.1"
                        />
                      </svg>
                      <div className="bg-[#0000001A] flex-1 w-[1px] min-h-14 ml-1 relative top-[-5px] h-full"></div>
                    </div>
                    <div className="flex items-start">
                      <div className="text-lg font-semibold ml-10">2015</div>
                      <div className="text-secondary text-sm flex flex-wrap ml-5 items-center min-h-[28px]">
                        First successful Falcon 9 landing, proving rocket
                        reusability
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start relative h-[76px] mt-[-12px]">
                    <div className="relative">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle
                          cx="5"
                          cy="5"
                          r="5"
                          transform="rotate(90 5 5)"
                          fill="black"
                          fillOpacity="0.1"
                        />
                      </svg>
                      <div className="bg-[#0000001A] flex-1 w-[1px] min-h-14 ml-1 relative top-[-5px] h-full"></div>
                    </div>
                    <div className="flex items-start">
                      <div className="text-lg font-semibold ml-10">2012</div>
                      <div className="text-secondary text-sm flex flex-wrap ml-5 items-center min-h-[28px]">
                        Dragon becomes first commercial spacecraft to deliver
                        cargo to the ISS
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start relative h-[76px] mt-[-12px] mb-5">
                    <div className="relative">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle
                          cx="5"
                          cy="5"
                          r="5"
                          transform="rotate(90 5 5)"
                          fill="black"
                          fillOpacity="0.1"
                        />
                      </svg>
                    </div>
                    <div className="flex items-start">
                      <div className="text-lg font-semibold ml-10">2008</div>
                      <div className="text-secondary text-sm flex flex-wrap ml-5 items-center min-h-[28px]">
                        Falcon 1 becomes first privately developed liquid-fuel
                        rocket to reach orbit
                      </div>
                    </div>
                  </div>
                </>
              )}
              {isFoldMilstones && (
                <div
                  className="w-full h-14 absolute bottom-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(240, 240, 240, 0) 0%, #F0F0F0 100%)',
                  }}
                ></div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 py-10 md:px-[68px] md:py-20 flex items-stretch flex-col md:flex-row bg-white">
        <div className="py-5 px-7 border md:border-r-0 basis-1/3 md:min-w-[436px] flex flex-col gap-10">
          <div className="min-h-[60px]">
            <div className="text-xl leading-[22px] font-semibold">
              Estimated Revenue
            </div>
            <div className="mt-2 text-sm leading-[15px] text-secondary flex items-center">
              <div className="mr-1">
                Capital Raised: ~$9.74B across multiple rounds
              </div>
              <Tooltip title={EstimatedRevenueTooltip} arrow maxWidth={240}>
                <div className="flex items-start cursor-pointer">
                  <svg
                    width="15"
                    height="16"
                    viewBox="0 0 15 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M7.5 0.75C3.36 0.75 0 4.11 0 8.25C0 12.39 3.36 15.75 7.5 15.75C11.64 15.75 15 12.39 15 8.25C15 4.11 11.64 0.75 7.5 0.75ZM6.75 4.5V6H8.25V4.5H6.75ZM6.75 7.5V12H8.25V7.5H6.75ZM1.5 8.25C1.5 11.5575 4.1925 14.25 7.5 14.25C10.8075 14.25 13.5 11.5575 13.5 8.25C13.5 4.9425 10.8075 2.25 7.5 2.25C4.1925 2.25 1.5 4.9425 1.5 8.25Z"
                      fill="black"
                      fillOpacity="0.5"
                    />
                  </svg>
                </div>
              </Tooltip>
            </div>
          </div>
          <div>
            <SpcxSingleBarChart />
          </div>
        </div>

        <div className="py-5 px-7 border md:border-r-0 basis-1/3 md:min-w-[436px] flex flex-col gap-10">
          <div className="min-h-[60px]">
            <div className="text-xl leading-[22px] font-semibold">
              Our discount
            </div>
            <div className="mt-2 text-sm leading-[15px] text-secondary">
              Our average price is 10% lower than the average price of competing
              products.
            </div>
          </div>
          <div>
            <SpcxBarChart />
          </div>
          <div className="text-secondary flex items-center text-xs">
            <div className="border-t border-dashed h-[1px] w-5 border-[#2059FF] mr-2"></div>
            The average price of competing products
          </div>
        </div>

        <div className="py-5 px-7 border basis-1/3 md:min-w-[436px] flex flex-col gap-10">
          <div className="min-h-[60px]">
            <div className="text-xl leading-[22px] font-semibold">
              Market Valuation
            </div>
            <div className="mt-2 text-sm leading-[15px] text-secondary">
              SpaceX's valuation milestones based on private funding rounds and
              secondary market transactions
            </div>
          </div>
          <div>
            <SpcxMarketValuationChart />
          </div>
          <div className="text-secondary flex items-center text-xs">
            ※ Data Sources: Public Information
          </div>
        </div>
      </div>
      <div className="flex px-4 py-10 md:px-[68px] md:py-20 gap-5">
        <div className="flex py-3 px-5 border flex-1">
          <div className="flex-1 flex flex-col">
            <div className="flex-1 flex flex-col md:flex-row border-b pb-3">
              <NumCard
                className="md:border-r basis-1/2 border-b md:border-b-0"
                title={
                  <div className="flex flex-col items-center gap-2">
                    <div>per Share Price</div>
                  </div>
                }
              >
                <div className="flex items-start">
                  <div className="mr-1">$215</div>
                  <Tooltip
                    title="SPCX Current Price: 1 SPCX = $ 215"
                    arrow
                    maxWidth={240}
                  >
                    <div className="flex items-start cursor-pointer">
                      <svg
                        width="15"
                        height="16"
                        viewBox="0 0 15 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M7.5 0.75C3.36 0.75 0 4.11 0 8.25C0 12.39 3.36 15.75 7.5 15.75C11.64 15.75 15 12.39 15 8.25C15 4.11 11.64 0.75 7.5 0.75ZM6.75 4.5V6H8.25V4.5H6.75ZM6.75 7.5V12H8.25V7.5H6.75ZM1.5 8.25C1.5 11.5575 4.1925 14.25 7.5 14.25C10.8075 14.25 13.5 11.5575 13.5 8.25C13.5 4.9425 10.8075 2.25 7.5 2.25C4.1925 2.25 1.5 4.9425 1.5 8.25Z"
                          fill="black"
                          fillOpacity="0.5"
                        />
                      </svg>
                    </div>
                  </Tooltip>
                </div>
              </NumCard>
              <NumCard className="basis-1/2" title="Support chains">
                <div className="flex gap-2 items-end mb-[3px]">
                  {sortedChains?.map((chain) => {
                    if (!chain) return null;
                    const isSoon = chain.status === 1;
                    return (
                      <Tooltip
                        key={chain.id}
                        title={chain.name}
                        arrow
                        maxWidth={240}
                      >
                        <div className="flex flex-col items-center">
                          <Image
                            src={chain.logo}
                            alt={chain.name}
                            width={isSoon ? 24 : 40}
                            height={isSoon ? 24 : 40}
                            style={{
                              opacity: isSoon ? 0.3 : 1,
                            }}
                          />
                          <div
                            className="min-w-[40px] text-center mt-[-4px] px-1 py-[2px] rounded-lg text-xs font-medium leading-[13px]"
                            style={{
                              backgroundColor: isSoon ? '#CBCBCB' : '#CFD4E5',
                              color: isSoon ? 'rgba(0, 0, 0, 0.3)' : '#2059FF',
                            }}
                          >
                            {isSoon ? 'Soon' : 'Live'}
                          </div>
                        </div>
                      </Tooltip>
                    );
                  })}
                </div>
              </NumCard>
            </div>
            <div className="flex-1 flex flex-col md:flex-row py-3">
              <NumCard
                title="Implied Valuation"
                className="md:border-r basis-1/2 border-b md:border-b-0"
              >
                <div>$415B</div>
              </NumCard>
              <NumCard
                title="Discount to Recent Transaction"
                className="basis-1/2"
              >
                <div>
                  <div className="text-center text-[28px] md:text-4xl leading-[37px]">
                    ~15%
                  </div>
                </div>
              </NumCard>
            </div>
            <ul className="pt-3 border-t flex flex-col justify-center items-start gap-1 self-stretch text-secondary">
              <li>
                <div className="flex items-start md:items-center gap-2 flex-col md:flex-row">
                  <div className="text-secondary text-sm font-medium">
                    ※ Learn more about the subscription and redemption process
                  </div>
                  <button
                    className="text-primary btn gap-2 bg-paperDarkContrast h-6 px-5 mb-3 md:mb-0"
                    onClick={() => setDepositDialogOpen(true)}
                  >
                    <div className="text-xs font-semibold">Details</div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                    >
                      <path
                        d="M8.89992 8.5L5.83325 5.43333L6.76659 4.5L10.7666 8.5L6.76659 12.5L5.83325 11.5667L8.89992 8.5Z"
                        fill="black"
                      />
                    </svg>
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="hidden md:flex flex-col">
          <DepositOrWithdrawForm
            subscription={subscription}
            redemption={redemption}
            infoVisible={false}
            onlyDepositInfo
            disableWithdraw
            chains={chains}
            redirectTradeButton={redirectTradeButton}
          />
        </div>
        <div
          className="fixed flex md:hidden bottom-2 left-4 right-4 z-10 bg-black text-white items-center justify-center py-4 rounded-[40px] text-lg cursor-pointer"
          onClick={() => setDepositDialogOpen(true)}
        >
          <svg
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.5 12C21.5 13.25 21.2625 14.4208 20.7875 15.5125C20.3125 16.6042 19.6708 17.5542 18.8625 18.3625C18.0542 19.1708 17.1042 19.8125 16.0125 20.2875C14.9208 20.7625 13.75 21 12.5 21C11.25 21 10.0792 20.7625 8.9875 20.2875C7.89583 19.8125 6.94583 19.1708 6.1375 18.3625C5.32917 17.5542 4.6875 16.6042 4.2125 15.5125C3.7375 14.4208 3.5 13.25 3.5 12L5.5 12C5.5 13.95 6.17917 15.6042 7.5375 16.9625C8.89583 18.3208 10.55 19 12.5 19C14.45 19 16.1042 18.3208 17.4625 16.9625C18.8208 15.6042 19.5 13.95 19.5 12L21.5 12Z"
              fill="white"
            />
            <path
              d="M8.92891 8.6L7.50391 10L12.5039 15L17.5039 10L16.1039 8.6L13.5039 11.175L13.5039 3L11.5039 3L11.5039 11.175L8.92891 8.6Z"
              fill="white"
            />
          </svg>
          <div className="ml-2">Deposit</div>
        </div>
      </div>
      <div className="bg-[#FFF] pt-5 px-4 pb-4 md:pt-12 md:px-16 md:pb-16">
        <div className="text-xl md:text-3xl text-primary font-semibold text-center">
          Frequently Asked Questions
        </div>
        <SpcxQAGroup />
        <div className="text-secondary text-xs md:text-base">
          ※ For any additional questions not covered in this FAQ, please contact
          Paimon&apos;s investor relations team at support@paimon.finance.
        </div>
      </div>
      <HowToJoinModal
        open={depositDialogOpen}
        onClose={() => setDepositDialogOpen(false)}
      >
        <DepositOrWithdrawForm
          subscription={subscription}
          redemption={redemption}
          infoVisible={true}
          onClose={() => setDepositDialogOpen(false)}
          onlyDepositInfo
          disableWithdraw
          chains={chains}
          redirectTradeButton={redirectTradeButton}
        />
      </HowToJoinModal>
    </>
  );
}

const EstimatedRevenueTooltip =
  'Business Drivers:\n※ Increasing Starlink global subscriber base\n※ Market dominance in commercial and government launch contracts\n※ First-mover advantage in reusability and orbital infrastructure';
