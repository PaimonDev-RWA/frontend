'use client';

import BlackstoneLogo from '@/assets/blackstone-logo.svg';
import AssetAllocationPieChart from '@/components/AssetAllocationPieChart';
import { DepositOrWithdrawForm } from '@/components/DepositOrWithdrawForm';
import { HowToJoinModal } from '@/components/HowToJoinModal';
import { DepositNav } from '@/components/nav/DepositNav';
import { QAList } from '@/components/QAList';
import ReturnLineChart from '@/components/ReturnLineChart';
import Tooltip from '@/components/Tooltip';
import { Top5BarChart } from '@/components/Top5BarChart';
import { TERMS_OF_USE_URL } from '@/constants/config';
import { STATISTICS_URL } from '@/constants/url';
import { usePenaltyRatio } from '@/hooks/usePenaltyRatio';
import { useContractRequest } from '@/providers/ContractRequestProvider';
import { StatisticsI } from '@/utils/types';
import { formatBigNumber } from '@/utils/utils';
import { formatPercentageNumber } from '@dodoex/widgets';
import { Interface } from '@ethersproject/abi';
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
    <div className="min-h-[186px] bg-[#0000000F] p-7 flex flex-col justify-center items-center gap-2 flex-1 self-stretch">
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
  const { contractRequests } = useContractRequest();

  const [depositDialogOpen, setDepositDialogOpen] = useState(false);

  const { data } = useQuery<StatisticsI>({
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

  const penaltyRatio = usePenaltyRatio({
    chainId: subscription?.[0]?.chainId,
    manager: subscription?.[0]?.manager,
  });

  const claimRatioQuery = useQuery({
    queryKey: ['contract-request', 'claimRatio', redemption?.[0]?.address],
    enabled: redemption?.[0]?.address != null,
    queryFn: async () => {
      if (!contractRequests || !redemption?.[0]?.address) {
        return null;
      }

      const iface = new Interface([
        'function claimRatio() external view returns (uint256)',
      ]);

      const claimRatioRaw = await contractRequests.batchCall<bigint>(
        redemption?.[0]?.chainId,
        redemption?.[0]?.address,
        iface.encodeFunctionData('claimRatio'),
        [{ internalType: 'uint256', name: 'claimRatio', type: 'uint256' }],
      );
      if (claimRatioRaw == null) {
        return null;
      }

      const claimRatio = new BigNumber(claimRatioRaw.toString()).dividedBy(1e6);
      return claimRatio;
    },
  });

  return (
    <>
      <div className="px-16 pt-6 pb-[96px] mb-[34px] bg-no-repeat bg-right-bottom bg-[url(/images/deposit-title-bc.png)] bg-[length:731px_551px] relative">
        <DepositNav color="#000000" />
        <div className="mt-[100px] rounded-lg border border-[rgba(0, 0, 0, 0.1)] w-fit px-3 py-[6px] flex items-center gap-1">
          <BlackstoneLogo />
          <div className="text-2xl leading-[26px] font-semibold">HYD</div>
        </div>
        <div className="text-[80px] leading-[87px] font-semibold pt-5 max-w-[685px]">
          Paimon High Yield Token (HYD)
        </div>
        <div className="text-base leading-[17px] text-secondary font-medium pt-5 max-w-[685px]">
          Access Blackstone&apos;s Private Credit Fund
          (BCRED)—Institutional-Grade Private Credit, Now On-Chain
          <br /> BCRED delivers 10%+ historical annualized returns via
          high-quality senior secured loans to 500+ companies, uncorrelated to
          crypto or equities. With &lt;3% max drawdown and institutional-grade
          diversification, this defensive asset—once exclusive to institutional
          investors—is now tokenized by Paimon. Elevate your portfolio with
          real-world yield today
        </div>
        {/* <div
          className="absolute bottom-0 right-0 w-[639px] h-[206px]"
          style={{
            background:
              'linear-gradient(181deg, rgba(240, 240, 240, 0.00) 23.56%, rgba(240, 240, 240, 0.50) 67.89%, #F0F0F0 99.56%)',
          }}
        /> */}
      </div>
      <div className="bg-[#F0F0F0] px-16 py-16 flex items-stretch gap-5">
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex-1 flex gap-3">
            <NumCard title="Next Open date">
              <div>2025.06.01</div>
            </NumCard>
            <NumCard title="Support chains">
              <div className="flex gap-2">
                {chains?.map((chain) => {
                  const isSoon = chain.status === 1;
                  return (
                    <Tooltip
                      key={chain.id}
                      title={isSoon ? 'Soon' : 'Live'}
                      arrow
                      maxWidth={240}
                    >
                      <Image
                        src={chain.logo}
                        alt={chain.name}
                        width={40}
                        height={40}
                        style={{
                          opacity: isSoon ? 0.3 : 1,
                        }}
                      />
                    </Tooltip>
                  );
                })}
              </div>
            </NumCard>
          </div>
          <div className="flex-1 flex gap-3">
            <NumCard title="Historical APY">
              <div>
                {apy
                  ? formatPercentageNumber({
                      input: new BigNumber(apy).dividedBy(100),
                    })
                  : '-'}
              </div>
            </NumCard>
            <NumCard title="BCRED Total Asset Under Management">
              <div>${formatBigNumber(assetAmount)}</div>
            </NumCard>
          </div>
          <ul className="min-h-[100px] bg-[#0000000F] pl-10 pr-7 flex flex-col justify-center items-start gap-1 self-stretch list-disc text-secondary">
            <li>
              <div className="flex items-center gap-2">
                <div className="text-secondary text-sm font-medium">
                  Learn more about the subscription and redemption process
                </div>
                <button
                  className="text-primary btn gap-2 bg-paperDarkContrast h-6 pl-5 pr-5"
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
            {penaltyRatio && penaltyRatio.gt(0) && (
              <li>
                <div className="text-secondary text-sm font-medium">
                  Due to the{' '}
                  <a
                    className="underline"
                    href={TERMS_OF_USE_URL}
                    target="_blank"
                  >
                    {' '}
                    BlackStone Fund rules
                  </a>
                  , early redemption within one year of subscription will incur{' '}
                  <span className="text-[#2059FF]">
                    {formatPercentageNumber({ input: penaltyRatio })} penalty
                  </span>
                  . For users who have subscribed for one year, we will directly
                  return the penalty through airdrops.
                </div>
              </li>
            )}
          </ul>
        </div>
        <DepositOrWithdrawForm
          subscription={subscription?.[0]}
          redemption={redemption?.[0]}
          infoVisible={false}
        />
      </div>
      <div className="bg-[#000] text-white text-center pt-16 pb-20 text-4xl font-semibold">
        Why chose BCRED？
      </div>
      <div className="bg-[#FFF] pt-12 px-16 pb-20">
        <div className="text-center text-3xl font-semibold">
          Blackstone World&apos;s Largest Alternative Asset Manager
        </div>
        <div className="mt-2 text-center text-sm leading-[15px] font-medium text-secondary">
          (Data updated on 12/31/2024)
        </div>
        <div className="mt-7 flex-1 flex flex-col gap-3">
          <div className="flex gap-3">
            <KeyNumCard title="Blackstone AUM">
              <div>${formatBigNumber(intro?.totalValue)}+</div>
            </KeyNumCard>
            <KeyNumCard title="Years Track Record">
              <div>39+</div>
            </KeyNumCard>
          </div>
          <div className="flex gap-3">
            <KeyNumCard title="Credit and Insurance AUM">
              <div>${formatBigNumber(intro?.assetValue)}</div>
            </KeyNumCard>
            <KeyNumCard title="Corporate Issuers">
              <div>{intro?.corporateIssuers}+</div>
            </KeyNumCard>
            <KeyNumCard title="Investment Professionals Globally">
              <div>{intro?.investmentProfessionalsGlobal}</div>
            </KeyNumCard>
          </div>
        </div>
      </div>
      <div className="bg-[#2059FF] pt-12 px-16 pb-16">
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
              <AssetAllocationPieChart data={intro?.assetAllocation} />
            </div>
            <div className="flex-1 bg-paper min-h-[512px] flex flex-col items-center justify-center">
              <div className="text-xl font-semibold">
                Top 5 Industries (FMV)
              </div>
              <Top5BarChart data={intro?.topFiveIndustries} />
            </div>
          </div>
          {/* <div className="bg-paper px-10 pt-10 pb-16 flex flex-col items-stretch gap-10">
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
          </div> */}
        </div>
      </div>
      <div className="bg-[#FFF] pt-12 px-16 pb-16">
        <div className="text-3xl text-primary font-semibold text-center">
          Frequently Asked Questions
        </div>
        <QAList />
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
        />
      </HowToJoinModal>
    </>
  );
}
