'use client';

import BlackstoneLogo from '@/assets/blackstone-logo.svg';
import AssetAllocationPieChart from '@/components/AssetAllocationPieChart';
import { DepositOrWithdrawForm } from '@/components/DepositOrWithdrawForm';
import { HowToJoinModal } from '@/components/HowToJoinModal';
import { QAGroup } from '@/components/QAGroup';
import ReturnLineChart from '@/components/ReturnLineChart';
import Tooltip from '@/components/Tooltip';
import { Top5BarChart } from '@/components/Top5BarChart';
import { ProductName, TERMS_OF_USE_URL } from '@/constants/config';
import { STATISTICS_URL } from '@/constants/url';
import { usePenaltyRatio } from '@/hooks/usePenaltyRatio';
import { useContractRequest } from '@/providers/ContractRequestProvider';
import { StatisticsI } from '@/utils/types';
import { formatBigNumber } from '@/utils/utils';
import { formatPercentageNumber } from '@dodoex/widgets';
import { useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import Image from 'next/image';
import { ReactNode, useMemo, useState } from 'react';

function NumCard({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-[160px] md:min-h-[186px] bg-[#0000000F] p-7 flex flex-col justify-center items-center gap-2 flex-1 self-stretch">
      <div className="text-[#1539A3] font-semibold text-[28px] md:text-4xl">{children}</div>
      <div className="text-center text-[#000] font-medium text-sm leading-[15px]">
        {title}
      </div>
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
    <div className="min-h-[110px] md:min-h-[160px] bg-main p-7 flex flex-col justify-center items-center gap-2 flex-1 self-stretch">
      <div className="text-[#1539A3] font-semibold text-[28px] md:text-5xl">{children}</div>
      <div className="text-[#000] font-medium text-base">{title}</div>
    </div>
  );
}

export default function Page() {
  const { contractRequests } = useContractRequest();

  const [depositDialogOpen, setDepositDialogOpen] = useState(false);
  const [depositMobileShow, setDepositMobileShow] = useState(false);

  const { data } = useQuery<StatisticsI>({
    queryKey: ['statistics'],
    queryFn: async () => {
      const response = await fetch(`${STATISTICS_URL}?productName=${ProductName.BCRED}`, {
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

  // const claimRatioQuery = useQuery({
  //   queryKey: ['contract-request', 'claimRatio', redemption?.[0]?.address],
  //   enabled: redemption?.[0]?.address != null,
  //   queryFn: async () => {
  //     if (!contractRequests || !redemption?.[0]?.address) {
  //       return null;
  //     }

  //     const iface = new Interface([
  //       'function claimRatio() external view returns (uint256)',
  //     ]);

  //     const claimRatioRaw = await contractRequests.batchCall<bigint>(
  //       redemption?.[0]?.chainId,
  //       redemption?.[0]?.address,
  //       iface.encodeFunctionData('claimRatio'),
  //       [{ internalType: 'uint256', name: 'claimRatio', type: 'uint256' }],
  //     );
  //     if (claimRatioRaw == null) {
  //       return null;
  //     }

  //     const claimRatio = new BigNumber(claimRatioRaw.toString()).dividedBy(1e6);
  //     return claimRatio;
  //   },
  // });

  return (
    <>
      <div className="px-4 md:px-16 md:pt-6 pb-[380px] md:pb-[38px] mb-[30px] bg-no-repeat bg-bottom md:bg-right-bottom bg-[url(/images/deposit-title-bc-mobile.png)] md:bg-[url(/images/deposit-title-bc.png)] bg-[length:413px_413px] md:bg-[length:731px_551px] relative">
        <div className="mt-10 md:mt-[75px] rounded-lg border border-[rgba(0, 0, 0, 0.1)] w-fit px-3 py-[6px] flex items-center gap-1">
          <BlackstoneLogo />
          <div className="text-2xl leading-[26px] font-semibold">HYD</div>
        </div>
        <div className="text-[40px] md:text-[80px] leading-[60px] md:leading-[87px] font-semibold pt-3 md:pt-5 max-w-[685px]">
          Paimon High Yield Token (HYD)
        </div>
        <div className="text-[20px] md:text-[28px] leading-[30px] font-medium pt-3 max-w-[685px]">
          Access Blackstone&apos;s Private Credit Fund
          (BCRED)—Institutional-Grade Private Credit, Now On-Chain
        </div>
        <div className="text-[14px] md:text-base leading-[17px] text-secondary font-medium pt-5 md:pt-10 max-w-[685px]">
          BCRED delivers 10%+ historical annualized returns via high-quality
          senior secured loans to 500+ companies, uncorrelated to crypto or
          equities. With &lt;3% max drawdown and institutional-grade
          diversification, this defensive asset—once exclusive to institutional
          investors—is now tokenized by Paimon. Elevate your portfolio with
          real-world yield today
        </div>
      </div>
      <div className="bg-[#F0F0F0] p-4 md:p-16 flex items-stretch gap-5 flex-col md:flex-row">
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex-1 flex gap-3 flex-col md:flex-row">
            <NumCard
              title={
                <div className="flex flex-col items-center gap-2">
                  <div>Next Open date</div>
                  <div className="text-xs text-secondary leading-[13px]">
                    (Deadline for 2025.06 Subscription)
                  </div>
                </div>
              }
            >
              <div>2025.05.20</div>
            </NumCard>
            <NumCard title="Support chains">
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
                          className="min-w-[40px] text-center mt-[-4px] px-1 py-[2px] rounded-lg text-xs font-medium leading-[13px] z-10"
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
          <div className="flex-1 flex gap-3 flex-col md:flex-row">
            <NumCard title="Historical APY">
              <div>
                {apy
                  ? formatPercentageNumber({
                      input: new BigNumber(apy).dividedBy(100),
                    })
                  : '-'}
              </div>
            </NumCard>
            <NumCard title="Invest in Top Tier Private Credit Funds like BCRED">
              <div>
                <div className="text-center text-[28px] md:text-4xl leading-[37px]">BCRED</div>
                <div className="text-center text-lg leading-[19px]">
                  (Blackstone Private Credit Fund)
                </div>
              </div>
            </NumCard>
          </div>
          <ul className="min-h-[100px] bg-[#0000000F] p-4 pl-10 md:pr-7 flex flex-col justify-center items-start gap-1 self-stretch list-disc text-secondary">
            <li>
              <div className="flex items-start md:items-center gap-2 flex-col md:flex-row">
                <div className="text-secondary text-sm font-medium">
                  Learn more about the subscription and redemption process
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
            {penaltyRatio && penaltyRatio.gt(0) && (
              <li>
                <div className="text-secondary text-sm font-medium">
                  Due to the{' '}
                  <a
                    className="underline"
                    href={TERMS_OF_USE_URL}
                    target="_blank"
                  >
                    liquidity terms
                  </a>{' '}
                  of our underlying funds, a{' '}
                  <span className="text-[#2059FF]">
                    {formatPercentageNumber({ input: penaltyRatio })}
                  </span>{' '}
                  redemption fee will be incurred on any investment redeemed
                  within the first year of holding
                </div>
              </li>
            )}
          </ul>
        </div>
        <div className='hidden md:flex'>
          <DepositOrWithdrawForm
            subscription={subscription?.[0]}
            redemption={redemption?.[0]}
            infoVisible={false}
            chains={chains}
          />
        </div>
        <div className='fixed flex md:hidden bottom-2 left-4 right-4 z-10 bg-black text-white items-center justify-center py-4 rounded-[40px] text-lg cursor-pointer' onClick={() => setDepositDialogOpen(true)}>
          <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21.5 12C21.5 13.25 21.2625 14.4208 20.7875 15.5125C20.3125 16.6042 19.6708 17.5542 18.8625 18.3625C18.0542 19.1708 17.1042 19.8125 16.0125 20.2875C14.9208 20.7625 13.75 21 12.5 21C11.25 21 10.0792 20.7625 8.9875 20.2875C7.89583 19.8125 6.94583 19.1708 6.1375 18.3625C5.32917 17.5542 4.6875 16.6042 4.2125 15.5125C3.7375 14.4208 3.5 13.25 3.5 12L5.5 12C5.5 13.95 6.17917 15.6042 7.5375 16.9625C8.89583 18.3208 10.55 19 12.5 19C14.45 19 16.1042 18.3208 17.4625 16.9625C18.8208 15.6042 19.5 13.95 19.5 12L21.5 12Z" fill="white"/>
            <path d="M8.92891 8.6L7.50391 10L12.5039 15L17.5039 10L16.1039 8.6L13.5039 11.175L13.5039 3L11.5039 3L11.5039 11.175L8.92891 8.6Z" fill="white"/>
          </svg>
          <div className='ml-2'>Deposit</div>
        </div>
      </div>
      <div className="bg-[#000] text-white text-center py-7 md:pt-16 md:pb-20 text-xl md:text-4xl font-semibold">
        Why HYD Invests in BCRED?
      </div>
      <div className="bg-[#FFF] px-4 md:px-16 py-5 md:py-[68px]">
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex gap-3 flex-col md:flex-row">
            <KeyNumCard title="Blackstone AUM">
              <div>${formatBigNumber(intro?.totalValue)}+</div>
            </KeyNumCard>
            <KeyNumCard title="Years Track Record">
              <div>39+</div>
            </KeyNumCard>
          </div>
          <div className="flex gap-3 flex-col md:flex-row">
            <KeyNumCard title="BCRED Historical Max Drawdown">
              <div>&lt; 3%</div>
            </KeyNumCard>
            <KeyNumCard title="Corporate Issuers">
              <div>{intro?.corporateIssuers}+</div>
            </KeyNumCard>
            <KeyNumCard title="Investment Professionals Globally">
              <div>{intro?.investmentProfessionalsGlobal}</div>
            </KeyNumCard>
          </div>
        </div>
        <div className="mt-5 text-center text-sm leading-[15px] font-medium text-secondary">
          (Data updated on 12/31/2024)
        </div>
      </div>
      <div className="bg-[#2059FF] p-4 pt-7 md:p-16 md:pt-12">
        <div className="text-xl md:text-3xl text-white font-semibold text-center">
          Strong Return Throughout Market Cycles
        </div>
        <ReturnLineChart />
      </div>
      <div className="bg-[#F0F0F0] p-4 pt-7 md:p-16 md:pt-12 mt-1 md:mt-0">
        <div className="text-xl md:text-3xl text-primary font-semibold text-center">
          Portfolio Characteristics
        </div>
        <div className="mt-8 flex flex-col items-stretch gap-5">
          <div className="flex gap-5 flex-col md:flex-row">
            <div className="flex-1 bg-paper min-h-[512px] flex flex-col items-center justify-center">
              <div className="text-xl font-semibold">Asset Allocation</div>
              <AssetAllocationPieChart data={intro?.assetAllocation} />
            </div>
            <div className="flex-1 bg-paper min-h-[512px] flex flex-col items-center justify-center pt-5 md:pt-0">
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
      <div className="bg-[#FFF] pt-5 px-4 pb-4 md:pt-12 md:px-16 md:pb-16">
        <div className="text-xl md:text-3xl text-primary font-semibold text-center">
          Frequently Asked Questions
        </div>
        <QAGroup/>
        <div className='text-secondary text-xs md:text-base'>U.S. Securities Act of 1933, as amended (the “Act”), or the securities laws of any other jurisdiction. Interests in HYD may not be offered, sold, or otherwise transferred in the United States or to U.S. Persons (as defined in Regulation S under the Act) except pursuant to an exemption from, or in a transaction not subject to, the registration requirements of the Act and applicable state securities laws. Investment in HYD is suitable only for sophisticated investors who meet certain eligibility criteria (e.g., accredited investors, qualified purchasers) and who are able to bear the risks of an illiquid investment. Investing in HYD involves significant risks, including the potential loss of the entire investment amount. Past performance of BCRED or any other investment is not indicative of future results for HYD. Prospective investors should carefully review the private placement memorandum, subscription agreement, and other offering documents before making an investment decision and consult with their financial, legal, and tax advisors. Additional terms, conditions, and restrictions apply.</div>
      </div>

      <HowToJoinModal
        open={depositDialogOpen}
        onClose={() => setDepositDialogOpen(false)}
        description='*Because the fund invests in less liquid real-world assets, it must
          align subscription and redemption dates with the timing of Net Asset
          Value (NAV) calculations. Subscriptions happen monthly, and
          redemptions quarterly. The first waiting period comes after you submit
          your request, while the fund finalizes its month-end NAV so everyone
          gets a fair share price. The second waiting period is for the USDC to
          be settled and distributed (in the case of redemption) or to deliver
          your fund tokens (in the case of subscription). This schedule ensures
          fair and accurate transactions despite the illiquid nature of the
          underlying assets.'
      >
        <DepositOrWithdrawForm
          subscription={subscription?.[0]}
          redemption={redemption?.[0]}
          infoVisible={true}
          onClose={() => setDepositDialogOpen(false)}
          chains={chains}
        />
      </HowToJoinModal>
    </>
  );
}
