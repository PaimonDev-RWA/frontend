'use client';
import { useCallback, useMemo, useState } from 'react';
import WarningDialog from './WarningDialog';

export const DisclaimerModal = () => {
  const [open, setOpen] = useState(true);

  const openFn = useCallback(
    (isOpen: boolean) => {
      setOpen(isOpen);
      sessionStorage.setItem('openDisclaimer', '1');
    },
    [setOpen],
  );

  const realOpen = useMemo(() => {
    return (
      open &&
      typeof window !== 'undefined' &&
      !sessionStorage?.getItem('openDisclaimer')
    );
  }, [open]);

  return (
    <WarningDialog
      open={realOpen}
      onClose={() => openFn(false)}
      bodyClassName="md:w-[500px] px-5 py-7"
    >
      <div className="flex flex-col items-center">
        <div className="text-base leading-[17px] max-h-[280px] text-secondary overflow-y-auto">
          This website and its content are restricted to accredited investors
          only. By proceeding, you confirm your status as an accredited investor
          as defined by applicable securities laws. The securities offered on
          this platform have not been registered and are not available to US
          citizens, US residents, or anyone taxable in the United States. Past
          performance is not indicative of future results. All investments
          involve risk, including the possible loss of principal. The value of
          investments can fluctuate, and investors may not recover their
          original investment. The information provided is for general
          information purposes only and does not constitute an offer to sell or
          solicitation to buy any security or financial product. Any such offer
          can only be made through official documentation in jurisdictions where
          lawful and only to individuals meeting investor suitability
          requirements. Investors should consult their own financial, legal, and
          tax advisors regarding their specific situation before making
          investment decisions. By using this site, you acknowledge having read
          and understood this disclaimer.
        </div>
        <button
          className="mt-10 btn primary w-full h-[52px]"
          onClick={() => openFn(false)}
        >
          <div className="inline-block text-lg font-medium leading-[20px]">
            I understand
          </div>
        </button>
      </div>
    </WarningDialog>
  );
};
