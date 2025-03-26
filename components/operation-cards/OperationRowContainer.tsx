import { RWATokenI } from '@/utils/types';
import clsx from 'clsx';
import Image from 'next/image';

export interface OperationRowContainerProps {
  disabled: boolean;
  title: string;
  icon: React.ReactNode;
  token: RWATokenI | undefined;
  column1Title: string;
  column1Value: React.ReactNode;
  column2Title: string;
  column2Value: React.ReactNode;
  children: React.ReactNode;
  backgroundColor: string;
}

export const OperationRowContainer = ({
  disabled,
  title,
  icon,
  token,
  column1Title,
  column1Value,
  column2Title,
  column2Value,
  children,
  backgroundColor,
}: OperationRowContainerProps) => {
  return (
    <div className="flex items-center gap-3">
      <div
        className={clsx(
          'w-[285px] grow-0 shrink-0 flex',
          disabled ? 'opacity-30' : 'opacity-100',
        )}
      >
        <div
          className="pl-2 py-2 pr-4 rounded-[18px] flex items-center justify-start gap-2"
          style={{
            backgroundColor,
          }}
        >
          {icon}
          <div className="text-base leading-[17px] text-primary font-medium">
            {title}
          </div>
        </div>
      </div>
      <div
        className={clsx(
          'w-[285px] grow-0 shrink-0 flex flex-col gap-3 items-start',
          disabled ? 'opacity-30' : 'opacity-100',
        )}
      >
        <div className="text-sm leading-[15px] text-secondary font-medium">
          {column1Title}
        </div>
        <div className="flex items-center text-xl leading-[22px] text-primary font-semibold">
          {column1Value}
        </div>
      </div>
      <div
        className={clsx(
          'w-[285px] grow-0 shrink-0 flex flex-col gap-3 items-start',
          disabled ? 'opacity-30' : 'opacity-100',
        )}
      >
        <div className="text-sm leading-[15px] text-secondary font-medium">
          {column2Title}
        </div>
        <div className="flex items-center gap-2">
          <Image
            src={token?.logoURI ?? ''}
            alt={token?.name ?? ''}
            width={24}
            height={24}
          />
          <div className="text-xl leading-[22px] text-primary font-semibold">
            {column2Value}&nbsp;
            <span className="text-secondary font-medium">
              {token?.symbol ?? '-'}
            </span>
          </div>
        </div>
      </div>
      <div className="ml-auto grow shrink flex items-center justify-end gap-2">
        {children}
      </div>
    </div>
  );
};
