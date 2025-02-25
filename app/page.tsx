'use client';

import agiImg from '@/assets/agi.jpeg';
import BlackstoneLogo from '@/assets/blackstone-logo.svg';
import deviesImg from '@/assets/devies.jpeg';
import GithubLogo from '@/assets/github.svg';
import LogoAndText from '@/assets/logo/logo-and-text.svg';
import MediumLogo from '@/assets/medium.svg';
import norstellaImg from '@/assets/norstella.jpeg';
import TelegramLogo from '@/assets/telegram.svg';
import XLogo from '@/assets/x.svg';
import AssetAllocationPieChart from '@/components/AssetAllocationPieChart';
import { DepositForm } from '@/components/DepositForm';
import { HowToJoinModal } from '@/components/HowToJoinModal';
import { QAList } from '@/components/QAList';
import ReturnLineChart from '@/components/ReturnLineChart';
import { Top5BarChart } from '@/components/Top5BarChart';
import { DEFAULT_STATISTICS_DATA } from '@/constants/defaultData';
import { STATISTICS_URL } from '@/constants/url';
import { StatisticsI } from '@/utils/types';
import { formatBigNumber } from '@/utils/utils';
import { formatPercentageNumber } from '@dodoex/widgets';
import { useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import Image from 'next/image';
import { ReactNode, useState } from 'react';

function NumCard({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-[148px] bg-[#0000000F] p-7 flex flex-col justify-center items-center gap-2 flex-1 self-stretch">
      <div className="text-[#1539A3] font-semibold text-4xl">{children}</div>
      <div className="text-[#000] font-medium text-sm">{title}</div>
    </div>
  );
}

function KeyNumCard({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-[160px] bg-main p-7 flex flex-col justify-center items-center gap-2 flex-1 self-stretch">
      <div className="text-[#1539A3] font-semibold text-5xl">{children}</div>
      <div className="text-[#000] font-medium text-base">{title}</div>
    </div>
  );
}

export default function Page() {
  const [depositDialogOpen, setDepositDialogOpen] = useState(false);

  const {
    data: {
      data: {
        intro,
        apy,
        lockAmount,
        assetAmount,
        chains,
        subscription,
        redemption,
      },
    },
  } = useQuery<StatisticsI>({
    queryKey: ['statistics'],
    queryFn: async () => {
      const response = await fetch(STATISTICS_URL, {
        method: 'GET',
        redirect: 'follow',
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      if (result.code != 200) {
        throw new Error(result.message);
      }
      return result;
    },
    initialData: DEFAULT_STATISTICS_DATA,
  });

  return (
    <div className="w-full h-full flex flex-col">
      <div
        className={`bg-[#1539A3] px-16 py-16 flex flex-col items-center justify-center bg-no-repeat bg-bottom bg-contain bg-[url(/images/deposit-title-bc.svg)] bg-[length:1306px_212px]`}
      >
        <BlackstoneLogo />
        <div className="text-white text-[40px] leading-[44px] font-bold pt-10">
          Blackstone Private Credit Fund (BCRED)
        </div>
        <div className="mt-3 text-white text-xl font-bold pt-1 text-center max-w-[1100px]">
          Blackstone is the world&apos;s largest alternative asset manager with
          $1.1 trillion asset under management. BCRED is Blackstone&apos;s
          flagship private credit fund, and has consistently delivered strong
          performance.
        </div>
      </div>
      <div className="bg-[#F0F0F0] px-16 py-16 flex items-start gap-5">
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex gap-3">
            <NumCard title="Next Open date">
              <div>2025.01.01</div>
            </NumCard>
            <NumCard title="Support chains">
              <div className="flex gap-2">
                {chains.map((chain) => {
                  return (
                    <Image
                      key={chain.id}
                      src={chain.logo}
                      alt={chain.name}
                      width={40}
                      height={40}
                    />
                  );
                })}
              </div>
            </NumCard>
          </div>
          <div className="flex gap-3">
            <NumCard title="Total Value Locked">
              <div>${formatBigNumber(lockAmount)}</div>
            </NumCard>
            <NumCard title="Estimated APY">
              <div>
                {formatPercentageNumber({
                  input: new BigNumber(apy).dividedBy(100),
                })}
              </div>
            </NumCard>
            <NumCard title="Total Assets(BCRED)">
              <div>${formatBigNumber(assetAmount)}</div>
            </NumCard>
          </div>
          <div className="min-h-[109px] bg-[#0000000F] p-7 flex flex-row justify-center items-center gap-5 flex-1 self-stretch">
            <div className="text-[#000] text-sm font-medium">
              Learn more about the subscription and redemption process
            </div>
            <button
              className="btn gap-2 bg-paperDarkContrast h-6 pl-5 pr-5"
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
        </div>
        <div className="max-w-[400px] w-full min-h-[429px] flex flex-col justify-between items-stretch gap-5 bg-white p-5 shadow-[0_4px_10px_0px_rgba(0,0,0,0.1)]">
          <div className="text-xl font-semibold">Deposit USDC</div>
          <DepositForm
            subscriptionStartDate={subscription.startDate}
            redemptionStartDate={redemption.startDate}
          />
        </div>
      </div>
      <div className="bg-[#000] text-white text-center pt-16 pb-20 text-4xl font-semibold">
        Why chose BCRED？
      </div>
      <div className="bg-[#FFF] pt-12 px-16 pb-20">
        <div className="text-center text-3xl font-semibold">key numbers</div>
        <div className="mt-7 flex-1 flex flex-col gap-3">
          <div className="flex gap-3">
            <KeyNumCard title="Founded 1985">
              <div>{intro.name}</div>
            </KeyNumCard>
            <KeyNumCard title="AUM">
              <div>${formatBigNumber(intro.totalValue)}</div>
            </KeyNumCard>
          </div>
          <div className="flex gap-3">
            <KeyNumCard title="AUM for BCRED">
              <div>${formatBigNumber(intro.assetValue)}</div>
            </KeyNumCard>
            <KeyNumCard title="Corporate Issuers">
              <div>{intro.corporateIssuers}+</div>
            </KeyNumCard>
            <KeyNumCard title="Investment Professionals Globally">
              <div>{intro.investmentProfessionalsGlobal}</div>
            </KeyNumCard>
          </div>
        </div>
      </div>
      <div className="bg-[#1539A3] pt-12 px-16 pb-16">
        <div className="text-3xl text-white font-semibold text-center">
          Strong Return Throughout Market Cycles
        </div>
        <ReturnLineChart />
      </div>
      <div className="bg-[#F0F0F0] pt-12 px-16 pb-16">
        <div className="text-3xl text-primary font-semibold text-center">
          Portfolio Characteristics
        </div>
        <div className="mt-8 flex flex-col items-stretch gap-5">
          <div className="flex gap-5">
            <div className="flex-1 bg-paper min-h-[512px] flex flex-col items-center justify-center">
              <div className="text-xl font-semibold">Asset Allocation</div>
              <AssetAllocationPieChart data={intro.assetAllocation} />
            </div>
            <div className="flex-1 bg-paper min-h-[512px] flex flex-col items-center justify-center">
              <div className="text-xl font-semibold">
                Top 5 Industries (FMV)
              </div>
              <Top5BarChart data={intro.topFiveIndustries} />
            </div>
          </div>
          <div className="bg-paper px-10 pt-10 pb-16 flex flex-col items-stretch gap-10">
            <div className="flex items-center gap-20">
              <div className="w-[320px] grow-0 shrink-0 flex items-center justify-center">
                <Image src={norstellaImg} alt="norstella" width={320} />
              </div>
              <div className="text-base font-medium">
                Subscription-based provider of integrated data, insights, and
                analytics to the global pharma community; provides real-time
                information on thousands of clinical trials and drugs to assist
                in market evaluation, clinical trial design, patient / HCP
                recruitment, and disclosure / submission of trial results
              </div>
            </div>
            <div className="h-px w-full bg-[#0000001A]" />
            <div className="flex items-center gap-20">
              <div className="w-[320px] grow-0 shrink-0 flex items-center justify-center">
                <Image src={deviesImg} alt="devies" height={50} />
              </div>
              <div className="text-base font-medium">
                Davies Group (“Davies”) is an international provider of
                professional services and technology-enabled solutions to the
                insurance industry
              </div>
            </div>
            <div className="h-px w-full bg-[#0000001A]" />
            <div className="flex items-center gap-20">
              <div className="w-[320px] grow-0 shrink-0 flex items-center justify-center">
                <Image src={agiImg} alt="agi" width={187} />
              </div>
              <div className="text-base font-medium">
                Alliance Ground International (“AGI” ) is a U.S. based
                outsourced provider of air cargo, ramp, passenger and USPS
                priority mail handling services on behalf of air carrier
                customers. AGI also offers security and cargo screening services
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#FFF] pt-12 px-16 pb-16">
        <div className="text-3xl text-primary font-semibold text-center">
          Frequently Asked Questions
        </div>
        <QAList />
      </div>
      <div className="grow pt-20 px-10 pb-20 bg-gradient-to-t from-[#F8FAFE] to-[#F8FAFE] bg-[#F9FAFB]">
        <div className="flex justify-between items-start">
          <div className="">
            <LogoAndText style={{ width: 156, height: 32 }} />
            <div className="mt-4 w-[320px] text-base text-secondary">
              Democratize Wall Street investment opportunities for all
              investors.
            </div>
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://github.com/paimon-finance"
                target="_blank"
                className="w-8 h-8 flex items-center justify-center bg-[#0000000A] rounded-full hover:bg-[#000]/10"
              >
                <GithubLogo />
              </a>
              <a
                href="https://x.com/Paimon_Finance"
                target="_blank"
                className="w-8 h-8 flex items-center justify-center bg-[#0000000A] rounded-full hover:bg-[#000]/10"
              >
                <XLogo />
              </a>
              <a
                href="https://t.me/paimon_rwa"
                target="_blank"
                className="w-8 h-8 flex items-center justify-center bg-[#0000000A] rounded-full hover:bg-[#000]/10"
              >
                <TelegramLogo />
              </a>
              <a
                href="https://medium.com/@Paimon.Finance"
                target="_blank"
                className="w-8 h-8 flex items-center justify-center bg-[#0000000A] rounded-full hover:bg-[#000]/10"
              >
                <MediumLogo />
              </a>
            </div>
          </div>
          <div className="flex items-start gap-16">
            <div className="flex flex-col items-start gap-7">
              <div className="text-base font-semibold text-primary">
                Products
              </div>
              <div className="flex flex-col items-start gap-4 max-w-[180px]">
                <a
                  href="/"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  BCRED
                </a>
                <a
                  href="/"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  CHSL Car Dealership Floorplan Loans
                </a>
                <a
                  href="/"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  Airbus A320 Aircraft Ownership Tokenization
                </a>
              </div>
            </div>
            <div className="flex flex-col items-start gap-7">
              <div className="text-base font-semibold text-primary">
                Partners
              </div>
              <div className="flex flex-col items-start gap-4">
                <a
                  href="https://www.taurus-fin.com/"
                  target="_blank"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  Taurus
                </a>
                <a
                  href="https://www.coinbase.com/"
                  target="_blank"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  Coinbase
                </a>
                <a
                  href="https://www.bnbchain.org/"
                  target="_blank"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  BNB Chain
                </a>
              </div>
            </div>
            <div className="flex flex-col items-start gap-7">
              <div className="text-base font-semibold text-primary">
                Company
              </div>
              <div className="flex flex-col items-start gap-4">
                <a
                  href="/"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  Partnership Request
                </a>
                <a
                  href="/"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  Privacy Policy
                </a>
                <a
                  href="/"
                  className="text-base font-normal text-primary hover:text-secondary"
                >
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 text-left text-base text-secondary">
          © 2024 Paimon Finance. All rights reserved.
        </div>
      </div>

      <HowToJoinModal
        subscriptionStartDate={subscription.startDate}
        redemptionStartDate={redemption.startDate}
        open={depositDialogOpen}
        onClose={() => setDepositDialogOpen(false)}
      />
    </div>
  );
}
