'use client';

import AirbusA320 from '@/assets/Airbus-A320.svg';
import AirbusBC from '@/assets/airbus-bc.svg';
import HongkongAirlinesLogo from '@/assets/hongkong-airlines.svg';
import { AircraftSubscribeModal } from '@/components/AircraftSubscribeModal';
import { DepositNav } from '@/components/nav/DepositNav';
import { TotalPortfolioValueChart } from '@/components/TotalPortfolioValueChart';
import clsx from 'clsx';
import { FC, Fragment, useState } from 'react';

const list1 = [
  {
    key: '01',
    title: 'Fractional Aircraft Ownership',
    description:
      'Own a share of a real-world asset that generates lease income from Hong Kong Airlines.',
  },
  {
    key: '02',
    title: 'Enhanced Returns',
    description:
      'Potential cash flows of 10%+ by leveraging investment and commercial bank financing.',
  },
  {
    key: '03',
    title: 'Capital Growth',
    description:
      'Investors can benefit from gains when the aircraft is sold based on market conditions.',
  },
  {
    key: '04',
    title: 'Accessible to All',
    description:
      "Thanks to Paimon's DeFi technology, this investment opportunity is no longer limited to hedge funds and institutional investors. Now, everyone can participate in fractionalized aviation ownership.",
  },
];

enum ListNavE {
  lease,
  aircraft,
}

const listNav = [
  {
    key: ListNavE.lease,
    label: 'Lease Term',
  },
  {
    key: ListNavE.aircraft,
    label: 'Aircraft Asset',
  },
];

const leaseTermList = [
  {
    title: 'Aircraft Model and Quantity',
    description: '1 x A320-200 (12 years old)',
  },
  {
    title: 'Business',
    description: 'Purchase + Lease',
  },
  {
    title: 'Timeline',
    description:
      'Currently in lease negotiations with an airline, expected to be delivered for operation in April 2025.',
  },
  {
    title: 'Lease Terms',
    description:
      '8-10 years lease term, approximately $250,000 per month in rental payments. The lessee is required to provide an aircraft lease deposit and maintenance reserve.',
  },
];

const aircraftAssetList = [
  [
    {
      title: 'Aircraft Model',
      description: 'A320-200',
    },
    {
      title: 'Engine Model',
      description: 'V2527-A5',
    },
  ],
  [
    {
      title: 'Manufacturing Date',
      description: '2012 October',
    },
    {
      title: 'Cabin Configuration',
      description: '8B 150Y',
    },
  ],
  [
    {
      title: 'MTOW (Maximum Takeoff Weight)',
      description: '73,500 Kgs',
    },
    {
      title: 'Delivery Date',
      description: '2025 April',
    },
  ],
];

const ComingSoon: FC = () => {
  const [aircraftSubscribeModalOpen, setAircraftSubscribeModalOpen] =
    useState(false);
  const [listNavKey, setListNavKey] = useState<ListNavE>(ListNavE.lease);

  return (
    <>
      <div className={`bg-main px-16 pt-6 pb-6`}>
        <DepositNav color="#000000" />
      </div>
      <div className="pt-10 px-4 md:px-16 md:pb-[314px] flex flex-col md:flex-row items-start justify-between bg-no-repeat bg-bottom md:bg-[url(/images/airbus-a320.png)] md:bg-[length:1199px_388px]">
        <div className="text-[40px] md:text-[80px] leading-normal md:leading-[87px] font-semibold">
          Airbus A320
          <br />
          Aircraft Ownership
          <br />
          Tokenization
        </div>
        <div className='w-full mt-10 md:hidden'>
          <AirbusBC />
        </div>
        <div className="text-[40px] leading-[44px] font-normal text-end hidden md:flex">
          Fractionalized
          <br />
          Aviation Investment
        </div>
      </div>
      <div className="px-16 flex flex-row gap-4 items-center justify-end opacity-30 mt-6 md:mt-0">
        <HongkongAirlinesLogo />
        <div className="w-px h-[25px] bg-primary" />
        <AirbusA320 />
      </div>
      <div className="text-[40px] leading-[44px] font-normal text-end md:hidden mt-14 px-4">
        Fractionalized
        <br />
        Aviation Investment
      </div>
      <div className="py-20 px-4 md:px-16 flex flex-col md:flex-row gap-20 items-stretch">
        <div className="flex-1 flex flex-col justify-between">
          <TotalPortfolioValueChart />
          <div className="flex flex-col items-start gap-2">
            <div className="text-2xl md:text-4xl font-semibold text-primary">
              Earn 10%+ from
              <br />
              Tokenized Aircraft Leases
            </div>
            <div className="mt-4 text-sm md:text-base font-medium text-secondary">
              Paimon is offering DeFi investors fractional ownership in a $30M
              Airbus A320 leased to Hong Kong Airlines. This unique opportunity
              allows investors to tap into regular lease cash flows while
              benefiting from potential capital appreciation upon the aircraft’s
              sale in the secondary market.
            </div>
            <button
              className="mt-10 btn primary w-[240px] h-[52px]"
              onClick={() => setAircraftSubscribeModalOpen(true)}
            >
              <div className="inline-block text-lg font-medium leading-[20px]">
                Subscribe Now
              </div>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-[30px] border-t border-border pt-[30px]">
          {list1.map((item) => (
            <Fragment key={item.key}>
              <div className="flex flex-col items-start gap-5">
                <div className="text-xs font-medium text-primary flex items-center gap-1 px-2 py-1 rounded-[4px] border border-border">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="8"
                    height="9"
                    viewBox="0 0 8 9"
                    fill="none"
                  >
                    <path
                      d="M7.09333 0.424438H0.622222C0.278578 0.424438 0 0.703017 0 1.04666V7.95333C0 8.29697 0.278578 8.57555 0.622222 8.57555H7.09333C7.43698 8.57555 7.71556 8.29697 7.71556 7.95333V1.04666C7.71556 0.703017 7.43698 0.424438 7.09333 0.424438Z"
                      fill="black"
                    />
                  </svg>
                  {item.key}
                </div>
                <div className="text-xl font-semibold text-primary">
                  {item.title}
                </div>
                <div className="text-base font-normal text-secondary">
                  {item.description}
                </div>
              </div>
              <div className="w-full h-px bg-border" />
            </Fragment>
          ))}
        </div>
      </div>
      <div className="bg-[#2059FF] min-h-[740px] flex flex-col md:flex-row gap-20 items-stretch px-4 md:px-0">
        <div className="flex-1 flex flex-col items-start bg-no-repeat bg-left-bottom md:bg-[url(/images/aircraft-foreground.svg)] md:bg-[length:680px_638px]">
          <div className="pt-10 pl-16 text-4xl text-white font-semibold">
            Commercial Aircraft Asset
            <br />
            and Lease Terms
          </div>
        </div>
        <div className="flex-1 flex flex-col items-stretch gap-10">
          <div className="pt-10 w-full flex items-center gap-7">
            {listNav.map((menu) => {
              const isActive = listNavKey === menu.key;
              return (
                <div
                  key={menu.key}
                  className={clsx(
                    'flex flex-col gap-2 text-xl cursor-pointer hover:opacity-100',
                    isActive
                      ? 'opacity-100 font-bold'
                      : 'opacity-50 font-normal',
                  )}
                  style={{
                    color: '#FFFFFF',
                  }}
                  onClick={() => setListNavKey(menu.key)}
                >
                  <div>{menu.label}</div>
                  <div
                    className={clsx(
                      'w-full h-[2px] opacity-0',
                      isActive && 'opacity-100',
                    )}
                    style={{
                      backgroundColor: '#FFFFFF',
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div className="pr-16">
            <div className="w-full h-px bg-[#FFFFFF] opacity-10 mb-[30px]" />
            {listNavKey === ListNavE.lease && (
              <div className="flex flex-col gap-[30px]">
                {leaseTermList.map((item) => (
                  <Fragment key={item.title}>
                    <div className="flex flex-col items-start gap-5">
                      <div className="text-xs leading-[13px] font-medium text-white flex items-center gap-1 px-2 py-[3px] rounded-[4px] border border-[#FFFFFF33]">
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
                        {item.title}
                      </div>
                      <div className="text-xl font-semibold text-white leading-[22px]">
                        {item.description}
                      </div>
                    </div>
                    <div className="w-full h-px bg-[#FFFFFF] opacity-10" />
                  </Fragment>
                ))}
              </div>
            )}

            {listNavKey === ListNavE.aircraft && (
              <div className="flex flex-col items-stretch gap-[30px]">
                {aircraftAssetList.map((item, index) => (
                  <Fragment key={index}>
                    <div className="flex items-center gap-5">
                      {item.map((i) => {
                        return (
                          <div
                            key={i.title}
                            className="flex-1 flex flex-col items-start gap-5"
                          >
                            <div className="text-xs leading-[13px] font-medium text-white flex items-center gap-1 px-2 py-[3px] rounded-[4px] border border-[#FFFFFF33]">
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
                              {i.title}
                            </div>
                            <div className="text-xl font-semibold text-white leading-[22px]">
                              {i.description}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="w-full h-px bg-[#FFFFFF] opacity-10" />
                  </Fragment>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <AircraftSubscribeModal
        open={aircraftSubscribeModalOpen}
        onClose={() => setAircraftSubscribeModalOpen(false)}
      />
    </>
  );
};

export default function Aircraft() {
  return <ComingSoon />;
}
