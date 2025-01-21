'use client';

import BlackstoneLogo from '@/assets/blackstone-logo.svg';
import chain1Img from '@/assets/chain1.png';
import SingleChainLogo from '@/assets/logo/single-chain.svg';
import AssetAllocationPieChart from '@/components/AssetAllocationPieChart';
import { DepositForm } from '@/components/DepositForm';
import { HowToJoinModal } from '@/components/HowToJoinModal';
import norstellaImg from '@/assets/norstella.png';
import agiImg from '@/assets/agi.png';
import deviesImg from '@/assets/devies.png';
import ReturnLineChart from '@/components/ReturnLineChart';
import { Top5BarChart } from '@/components/Top5BarChart';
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

  return (
    <div className="w-full h-full flex flex-col">
      <div
        className={`bg-[#1539A3] px-16 py-16 flex flex-col items-center justify-center bg-no-repeat bg-bottom bg-contain bg-[url(/images/deposit-title-bc.svg)] bg-[length:1306px_212px]`}
      >
        <BlackstoneLogo />
        <div className="text-white text-[40px] leading-[44px] font-bold pt-10">
          Blackstone Private Credit Fund (BCRED)
        </div>
        <div className="text-white text-xl font-bold pt-1 text-center max-w-[1100px]">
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
                <SingleChainLogo style={{ width: 40, height: 40 }} />
                <Image src={chain1Img} alt="chain1" width={40} height={40} />
              </div>
            </NumCard>
          </div>
          <div className="flex gap-3">
            <NumCard title="Total Value Locked">
              <div>$12M</div>
            </NumCard>
            <NumCard title="Estimated APY">
              <div>10.3%</div>
            </NumCard>
            <NumCard title="Total Assets(BCRED)">
              <div>$64.4B</div>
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
          <DepositForm />
        </div>
      </div>
      <div className="bg-[#000] text-white text-center pt-16 pb-20 text-4xl font-semibold">
        Why chose BCRED？
      </div>
      <div className="bg-[#FFF] pt-12 px-16 pb-20">
        <div className="text-center text-3xl font-semibold">key numbers</div>
        <div className="mt-7 flex-1 flex flex-col gap-3">
          <div className="flex gap-3">
            <KeyNumCard title="founded 1985">
              <div>Blackstone</div>
            </KeyNumCard>
            <KeyNumCard title="AUM">
              <div>$1trn+</div>
            </KeyNumCard>
          </div>
          <div className="flex gap-3">
            <KeyNumCard title="AUM for BCRED">
              <div>$330bn</div>
            </KeyNumCard>
            <KeyNumCard title="corporate issuers">
              <div>4,700+</div>
            </KeyNumCard>
            <KeyNumCard title="investment professionals globally">
              <div>352</div>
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
              <AssetAllocationPieChart />
            </div>
            <div className="flex-1 bg-paper min-h-[512px] flex flex-col items-center justify-center">
              <div className="text-xl font-semibold">
                Top 5 Industries (FMV)
              </div>
              <Top5BarChart />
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
                <Image src={agiImg} alt="agi" height={50} />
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
                <Image src={deviesImg} alt="devies" width={187} />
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
      <div className="bg-[#FFF] p-4 shadow-sm">Frequently Asked Questions</div>
      <div className="grow p-6 text-center text-gray-700 font-medium bg-gradient-to-t from-[#F8FAFE] to-[#F8FAFE] bg-[#F9FAFB]">
        Democratize Wall Street investment opportunities for all investors.
      </div>

      <HowToJoinModal
        open={depositDialogOpen}
        onClose={() => setDepositDialogOpen(false)}
      />
    </div>
  );
}
