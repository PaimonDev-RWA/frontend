'use client';

import BlackstoneLogo from '@/assets/blackstone-logo.svg';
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
import { usePenaltyRatio } from '@/hooks/usePenaltyRatio';
import { StatisticsI } from '@/utils/types';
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
  const { data } = useQuery<StatisticsI>({
    queryKey: ['statistics'],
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
  const penaltyRatio = usePenaltyRatio({
    chainId: subscription?.[0]?.chainId,
    manager: subscription?.[0]?.manager,
  });

  return (
    <>
      <div className="flex flex-col md:flex-row px-4 md:px-16 md:pt-6 pb-0 bg-no-repeat bg-bottom md:bg-right-bottom relative mt-10 md:mt-0">
        <div className="relative">
          <div className="rounded-lg border border-[rgba(0, 0, 0, 0.1)] w-fit px-3 py-[6px] flex items-center gap-1">
            <BlackstoneLogo />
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
                  <div className="text-secondary text-sm flex flex-wrap ml-5">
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
                  <div className="text-secondary text-sm flex flex-wrap ml-5">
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
                  <div className="text-secondary text-sm flex flex-wrap ml-5">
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
                      <div className="text-secondary text-sm flex flex-wrap ml-5">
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
                      <div className="text-secondary text-sm flex flex-wrap ml-5">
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
                      <div className="text-secondary text-sm flex flex-wrap ml-5">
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
      <div className="px-4 py-10 md:p-10 flex items-stretch flex-col md:flex-row bg-white">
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
            subscription={subscription?.[0]}
            redemption={redemption?.[0]}
            infoVisible={false}
            onlyDepositInfo
            disableWithdraw
            chains={chains}
            redirectTradeButton={
              <>
                <button
                  className="bg-[#0000001A] h-[36px] text-xs text-secondary flex items-center justify-center mt-2 w-full"
                  onClick={() => setIsOpenTradeModal(true)}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.49078 0C10.0983 0 10.6035 0.238491 10.939 0.683594C11.2566 1.10515 11.3746 1.64828 11.3746 2.18848C11.3745 2.6447 11.235 3.26722 11.0923 3.79785C10.9857 4.19444 10.8657 4.57873 10.7701 4.87207C11.1928 5.06749 11.8001 5.40801 12.3502 5.93848C13.0521 6.61534 13.6724 7.61634 13.6724 9.00488C13.6724 10.4462 13.0506 11.7206 11.8785 12.6182C10.7204 13.5048 9.06287 13.9984 7.00543 14H6.99469C4.93724 13.9984 3.27975 13.5049 2.12164 12.6182C0.949573 11.7206 0.327698 10.4462 0.327698 9.00488C0.327751 7.61639 0.948093 6.61534 1.64996 5.93848C2.20011 5.40801 2.80731 5.06749 3.23004 4.87207C3.13446 4.57873 3.01543 4.19442 2.90875 3.79785C2.76603 3.26718 2.6256 2.64476 2.62555 2.18848C2.62555 1.64828 2.74354 1.10515 3.0611 0.683594C3.39661 0.238439 3.90186 0 4.50934 0C4.98414 5.65893e-05 5.3871 0.176626 5.7027 0.480469C6.00434 0.770931 6.20567 1.15652 6.3443 1.55859C6.58788 2.26518 6.68293 3.15323 6.70953 4.03906H7.29156C7.31821 3.15325 7.41221 2.26517 7.65582 1.55859C7.79444 1.15656 7.99578 0.770921 8.29742 0.480469C8.613 0.176652 9.01605 8.71229e-05 9.49078 0ZM4.67926 7.26855C4.28399 7.26855 3.9635 7.62564 3.96344 8.31055C3.96344 8.99558 4.28395 9.35254 4.67926 9.35254C5.07442 9.35236 5.39508 8.9954 5.39508 8.31055C5.39502 7.62582 5.07438 7.26874 4.67926 7.26855ZM9.3316 7.26855C8.93633 7.26855 8.61584 7.62564 8.61578 8.31055C8.61578 8.99558 8.9363 9.35254 9.3316 9.35254C9.72674 9.35232 10.0474 8.99536 10.0474 8.31055C10.0474 7.62585 9.7267 7.26878 9.3316 7.26855Z"
                      fill="black"
                      fillOpacity="0.3"
                    />
                  </svg>
                  <div className="mx-2">
                    No min investment limit on the Pancake AMM Pool
                  </div>
                  <svg
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3.58897 2.91667V11.0833H11.7556V7H12.9223V11.0833C12.9223 11.725 12.3973 12.25 11.7556 12.25H3.58897C2.94147 12.25 2.4223 11.725 2.4223 11.0833V2.91667C2.4223 2.275 2.94147 1.75 3.58897 1.75H7.6723V2.91667H3.58897ZM8.83897 2.91667V1.75H12.9223V5.83333H11.7556V3.73917L6.02147 9.47333L5.19897 8.65083L10.9331 2.91667H8.83897Z"
                      fill="black"
                      fillOpacity="0.3"
                    />
                  </svg>
                </button>
                <TradeRedirectModal
                  open={isOpenTradeModal}
                  onClose={() => setIsOpenTradeModal(false)}
                />
              </>
            }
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
          subscription={subscription?.[0]}
          redemption={redemption?.[0]}
          infoVisible={true}
          onClose={() => setDepositDialogOpen(false)}
          onlyDepositInfo
          disableWithdraw
          chains={chains}
          redirectTradeButton={
            <>
              <button
                className="bg-[#0000001A] h-[36px] text-xs text-secondary flex items-center justify-center mt-2 w-full"
                onClick={() => setIsOpenTradeModal(true)}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.49078 0C10.0983 0 10.6035 0.238491 10.939 0.683594C11.2566 1.10515 11.3746 1.64828 11.3746 2.18848C11.3745 2.6447 11.235 3.26722 11.0923 3.79785C10.9857 4.19444 10.8657 4.57873 10.7701 4.87207C11.1928 5.06749 11.8001 5.40801 12.3502 5.93848C13.0521 6.61534 13.6724 7.61634 13.6724 9.00488C13.6724 10.4462 13.0506 11.7206 11.8785 12.6182C10.7204 13.5048 9.06287 13.9984 7.00543 14H6.99469C4.93724 13.9984 3.27975 13.5049 2.12164 12.6182C0.949573 11.7206 0.327698 10.4462 0.327698 9.00488C0.327751 7.61639 0.948093 6.61534 1.64996 5.93848C2.20011 5.40801 2.80731 5.06749 3.23004 4.87207C3.13446 4.57873 3.01543 4.19442 2.90875 3.79785C2.76603 3.26718 2.6256 2.64476 2.62555 2.18848C2.62555 1.64828 2.74354 1.10515 3.0611 0.683594C3.39661 0.238439 3.90186 0 4.50934 0C4.98414 5.65893e-05 5.3871 0.176626 5.7027 0.480469C6.00434 0.770931 6.20567 1.15652 6.3443 1.55859C6.58788 2.26518 6.68293 3.15323 6.70953 4.03906H7.29156C7.31821 3.15325 7.41221 2.26517 7.65582 1.55859C7.79444 1.15656 7.99578 0.770921 8.29742 0.480469C8.613 0.176652 9.01605 8.71229e-05 9.49078 0ZM4.67926 7.26855C4.28399 7.26855 3.9635 7.62564 3.96344 8.31055C3.96344 8.99558 4.28395 9.35254 4.67926 9.35254C5.07442 9.35236 5.39508 8.9954 5.39508 8.31055C5.39502 7.62582 5.07438 7.26874 4.67926 7.26855ZM9.3316 7.26855C8.93633 7.26855 8.61584 7.62564 8.61578 8.31055C8.61578 8.99558 8.9363 9.35254 9.3316 9.35254C9.72674 9.35232 10.0474 8.99536 10.0474 8.31055C10.0474 7.62585 9.7267 7.26878 9.3316 7.26855Z"
                    fill="black"
                    fillOpacity="0.3"
                  />
                </svg>
                <div className="mx-2">
                  No min investment limit on the Pancake AMM Pool
                </div>
                <svg
                  width="15"
                  height="14"
                  viewBox="0 0 15 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M3.58897 2.91667V11.0833H11.7556V7H12.9223V11.0833C12.9223 11.725 12.3973 12.25 11.7556 12.25H3.58897C2.94147 12.25 2.4223 11.725 2.4223 11.0833V2.91667C2.4223 2.275 2.94147 1.75 3.58897 1.75H7.6723V2.91667H3.58897ZM8.83897 2.91667V1.75H12.9223V5.83333H11.7556V3.73917L6.02147 9.47333L5.19897 8.65083L10.9331 2.91667H8.83897Z"
                    fill="black"
                    fillOpacity="0.3"
                  />
                </svg>
              </button>
              <TradeRedirectModal
                open={isOpenTradeModal}
                onClose={() => setIsOpenTradeModal(false)}
              />
            </>
          }
        />
      </HowToJoinModal>
    </>
  );
}

const EstimatedRevenueTooltip =
  'Business Drivers:\n※ Increasing Starlink global subscriber base\n※ Market dominance in commercial and government launch contracts\n※ First-mover advantage in reusability and orbital infrastructure';
