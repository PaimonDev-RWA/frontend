'use client'
import { ProductName } from '@/constants/config';
import WarningDialog from './WarningDialog';

export interface TradeRedirectModalProps {
  open: boolean;
  onClose: () => void;
  productName: string;
}

const redirectUrl = {
  [ProductName.SpaceX]: 'https://pancakeswap.finance/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&chain=bsc&outputCurrency=0x872109274218cB50F310E2bFb160D135B502A9d5&chainOut=bsc',
  [ProductName.XAI]: 'https://pancakeswap.finance/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&chain=bsc&outputCurrency=0x872109274218cB50F310E2bFb160D135B502A9d5&chainOut=bsc',
  [ProductName.STRP]: 'https://pancakeswap.finance/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&chain=bsc&outputCurrency=0x872109274218cB50F310E2bFb160D135B502A9d5&chainOut=bsc',
  [ProductName.CRSR]: 'https://pancakeswap.finance/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&chain=bsc&outputCurrency=0x872109274218cB50F310E2bFb160D135B502A9d5&chainOut=bsc',
}

export const TradeRedirectModal = (props: TradeRedirectModalProps) => {
  const { open, onClose, productName } = props;
  
  return (
    <WarningDialog
      open={open}
      onClose={onClose}
      bodyClassName="md:w-[500px] pb-5"
    >
      <div className="flex flex-col">
        <div className='flex justify-between h-[48px] items-center w-full border-b pl-5'>
          <div className='text-xl'>Redirect Reminder</div>
          <button className='bg-[#2059FF] w-12 h-12 flex items-center justify-center cursor-pointer' onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.7011 2.27243L9.97358 8L15.7011 13.7276L13.792 15.6368L8.06439 9.90919L2.33683 15.6368L0.427639 13.7276L6.1552 8L0.427639 2.27243L2.33683 0.363245L8.06439 6.09081L13.792 0.363245L15.7011 2.27243Z" fill="white"/>
            </svg>
          </button>
        </div>
        <div className="text-base leading-[17px] max-h-[280px] text-secondary overflow-y-auto px-5 py-4 break-all">
          <div className='mb-3'>You are about to visit an external link:</div>

          <a className='text-[#2059FF]' href={redirectUrl[productName]}>{redirectUrl[productName]}</a>

          <div className='mt-3'>Please pay attention to your asset security.   </div>  
        </div>
        <div className='w-full px-5'>
          <button
            className="btn primary w-full h-[52px]"
            onClick={() => window.open(redirectUrl[productName], '_blank')}
          >
            <div className="inline-block text-lg font-medium leading-[20px]">
              Confirm
            </div>
          </button>
        </div>
      </div>
    </WarningDialog>
  );
};