import BlackstoneLogo from '@/assets/blackstone-logo.svg';
import SingleChainLogo from '@/assets/logo/single-chain.svg';
import { ReactNode } from 'react';
import chain1Img from '@/assets/chain1.png';
import Image from 'next/image';

function NumCard({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#0000000F] p-7 flex flex-col justify-center items-center gap-2 flex-1 self-stretch">
      <div className="text-[#1539A3] font-semibold text-4xl">{children}</div>
      <div className="text-[#000] font-medium text-sm">{title}</div>
    </div>
  );
}

export default async function Page() {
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
          Blackstone is the world's largest alternative asset manager with $1.1
          trillion asset under management. BCRED is Blackstone's flagship
          private credit fund, and has consistently delivered strong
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
          <div className="bg-[#0000000F] p-7 flex flex-row justify-center items-center gap-5 flex-1 self-stretch">
            <div className="text-[#000] text-sm font-medium">
              Learn more about the subscription and redemption process
            </div>
            <button className="btn gap-2 bg-paperDarkContrast h-6 pl-5 pr-5">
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
        <div className="max-w-[400px] w-full bg-white p-5 shadow-[0_4px_10px_0px_rgba(0,0,0,0.1)]">
          Operation Card
        </div>
      </div>
      <div className="bg-[#000] text-white p-4 text-lg font-semibold">
        Why chose BCRED？
      </div>
      <div className="bg-[#FFF] p-4 shadow-sm">key numbers</div>
      <div className="bg-[#1539A3] text-white p-4 font-semibold">
        Strong Return Throughout Market Cycles
      </div>
      <div className="bg-[#F0F0F0] p-4">Portfolio Characteristics</div>
      <div className="bg-[#FFF] p-4 shadow-sm">Frequently Asked Questions</div>
      <div className="grow p-6 text-center text-gray-700 font-medium bg-gradient-to-t from-[#F8FAFE] to-[#F8FAFE] bg-[#F9FAFB]">
        Democratize Wall Street investment opportunities for all investors.
      </div>
    </div>
  );
}
