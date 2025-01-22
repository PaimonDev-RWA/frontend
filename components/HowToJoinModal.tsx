import { useState } from 'react';
import { DepositForm } from './DepositForm';
import Dialog from './Dialog';

function Step({
  index,
  active,
  title,
  children,
}: {
  index: number;
  active: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex items-center gap-7 ${index > 1 ? 'mt-10' : ''}`}>
      <div
        className={`relative w-10 h-10 bg-[${active ? '#1539A3' : '#D8D8D8'}] rounded-full flex items-center justify-center`}
      >
        {index > 1 && (
          <div className="z-0 absolute left-[19px] top-[-70px] w-[3px] h-[84px] bg-[#D8D8D8] " />
        )}
        <div
          className={`z-10 text-xl font-semibold ${active ? 'text-contrastText' : 'text-disabled'}`}
        >
          {index}
        </div>
      </div>
      <div className="max-w-[292px] flex flex-col items-stretch gap-2">
        <div className="text-xl font-semibold">{title}</div>
        <div className="text-base font-medium text-secondary">{children}</div>
      </div>
    </div>
  );
}

export interface HowToJoinModalProps {
  subscriptionStartDate: string;
  redemptionStartDate: string;
  open: boolean;
  onClose: () => void;
}

export const HowToJoinModal = (props: HowToJoinModalProps) => {
  const [type, setType] = useState<'deposit' | 'withdraw'>('deposit');

  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      bodyClassName="w-[1000px]"
    >
      <div className="flex justify-between items-center bg-main">
        <div className="ml-5 text-2xl font-medium">How to join</div>
        <button className="btn bg-[#1539A3] h-16 w-16" onClick={props.onClose}>
          <svg
            width="34"
            height="34"
            viewBox="0 0 34 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M27.2681 9.36325L19.6314 17L27.2681 24.6368L24.7225 27.1823L17.0858 19.5456L9.44903 27.1823L6.90345 24.6368L14.5402 17L6.90345 9.36325L9.44903 6.81766L17.0858 14.4544L24.7225 6.81766L27.2681 9.36325Z"
              fill="white"
            />
          </svg>
        </button>
      </div>
      <div className="bg-[#D9D9D9] h-px w-full" />
      <div className="overflow-y-auto">
        <div className="p-10 bg-main flex items-center">
          <div className="flex-1 flex flex-col items-stretch">
            <Step
              index={1}
              title={type === 'deposit' ? 'Deposit USDC' : 'Request withdraw'}
              active
            >
              {type === 'deposit'
                ? 'Deposit USDC token before the time below to participate in the program'
                : 'Request withdraw and lock your PAI token in contract'}
            </Step>
            <Step
              index={2}
              title={type === 'deposit' ? 'Claim PAI Tokens' : 'Redeem open'}
              active={false}
            >
              {type === 'deposit'
                ? 'PAI tokens will become claimable after the date'
                : 'Redeem will open after withdraw open date'}
            </Step>
            <Step
              index={3}
              title={type === 'deposit' ? 'Enjoy the yield' : 'Claim USDC'}
              active={false}
            >
              {type === 'deposit'
                ? 'Keep your PAI token and enjoy the yield by the most famous wall street fund'
                : 'Enjoy your yield and claim your USDC'}
            </Step>
          </div>
          <div className="max-w-[500px] w-full min-h-[430px] flex flex-col justify-between items-stretch gap-5 bg-white p-5 shadow-[0_4px_10px_0px_rgba(0,0,0,0.1)]">
            <div className="flex justify-center items-center gap-7">
              <button
                className={`btn px-0 pb-[2px] border-b-2 ${
                  type === 'deposit' ? 'border-[#000]' : 'border-transparent'
                }`}
                onClick={() => setType('deposit')}
              >
                <div className="text-xl font-semibold">Deposit USDC</div>
              </button>
              <button
                className={`btn px-0 pb-[2px] border-b-2 ${
                  type === 'withdraw' ? 'border-[#000]' : 'border-transparent'
                }`}
                onClick={() => setType('withdraw')}
              >
                <div className="text-xl font-semibold">Withdraw</div>
              </button>
            </div>
            <DepositForm
              isWithdraw={type === 'withdraw'}
              subscriptionStartDate={props.subscriptionStartDate}
              redemptionStartDate={props.redemptionStartDate}
            />
          </div>
        </div>
        <div className="bg-[#D8D8D8] px-10 py-7 text-base font-medium text-secondary">
          *Because the fund invests in less liquid real-world assets, it must
          align subscription and redemption dates with the timing of Net Asset
          Value (NAV) calculations. Subscriptions happen monthly, and
          redemptions quarterly. The first waiting period comes after you submit
          your request, while the fund finalizes its month-end NAV so everyone
          gets a fair share price. The second waiting period is for the USDC to
          be settled and distributed (in the case of redemption) or to deliver
          your fund tokens (in the case of subscription). This schedule ensures
          fair and accurate transactions despite the illiquid nature of the
          underlying assets.
        </div>
      </div>
    </Dialog>
  );
};
