import BNBLogo from '@/assets/BNB.svg';
import USDCLogo from '@/assets/USDC.svg';
import PAILogo from '@/assets/PAI.svg';
import { formatDate } from '@/utils/time';

export interface DepositFormProps {
  subscriptionStartDate: string;
  redemptionStartDate: string;
  isWithdraw?: boolean;
}

export const DepositForm = ({
  isWithdraw,
  subscriptionStartDate,
  redemptionStartDate,
}: DepositFormProps) => {
  return (
    <>
      <div className="flex flex-col gap-2">
        <div className="bg-main px-3 py-2 flex justify-between items-center">
          <div className="text-sm font-medium text-secondary">From chain</div>
          <div className="flex items-center gap-1">
            <BNBLogo className="w-6 h-6" />
            <div className="text-base font-semibold">BNB</div>
            <button className="btn px-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 12.6L16.6 8L18 9.4L12 15.4L6 9.4L7.4 8L12 12.6Z"
                  fill="black"
                  fillOpacity="0.5"
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="bg-main px-3 pt-3 pb-7 flex flex-col gap-7">
          <div className="flex justify-between items-center">
            <div className="text-sm font-medium text-secondary">
              {isWithdraw ? 'Withdraw token' : 'Deposit token'}
            </div>
            <div className="flex gap-1 items-center">
              <div className="text-xs font-medium text-secondary">
                Balance:200
              </div>
              <button className="btn px-0 text-xs font-medium text-active">
                Max
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="text-4xl font-semibold text-disabled">0</div>

            <div className="flex items-center gap-1">
              {isWithdraw ? (
                <PAILogo className="w-6 h-6" />
              ) : (
                <USDCLogo className="w-6 h-6" />
              )}
              <div className="text-base font-semibold">
                {isWithdraw ? 'PAI' : 'USDC'}
              </div>
            </div>
          </div>
        </div>
      </div>
      {isWithdraw ? null : (
        <>
          <div className="flex justify-between text-base font-medium">
            <div>Effctive date</div>
            <div>{formatDate(subscriptionStartDate)}</div>
          </div>
          <div className="flex justify-between text-base font-medium">
            <div>Redemption open</div>
            <div>{formatDate(redemptionStartDate)}</div>
          </div>
        </>
      )}
      <button
        className="mt-auto btn primary gap-[2px] px-3 py-2 flex-col"
        disabled
      >
        <div className="inline-block text-lg font-medium leading-[20px]">
          Invest
        </div>
        <div className="text-xs font-medium leading-[14px]">(Coming soon)</div>
      </button>
    </>
  );
};
