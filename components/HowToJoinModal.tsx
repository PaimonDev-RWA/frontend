import Dialog from './Dialog';

export interface HowToJoinModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const HowToJoinModal = (props: HowToJoinModalProps) => {
  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      bodyClassName="w-[1000px] rounded-t-lg md:rounded-none"
    >
      <div className="md:flex justify-between items-center bg-main hidden">
        <div className="ml-5 text-xl font-medium">How to join</div>
        <button className="btn bg-[#2059FF] h-12 w-12" onClick={props.onClose}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
          >
            <path
              d="M20.7011 7.27243L14.9735 13L20.7011 18.7276L18.7919 20.6368L13.0643 14.9092L7.33677 20.6368L5.42758 18.7276L11.1551 13L5.42758 7.27243L7.33677 5.36325L13.0643 11.0908L18.7919 5.36325L20.7011 7.27243Z"
              fill="white"
            />
          </svg>
        </button>
      </div>
      <div className="bg-[#D9D9D9] h-px w-full" />
      <div className="overflow-y-auto">
        <div className="md:p-10 bg-main flex items-center flex-col md:flex-row">{props.children}</div>
        <div className="bg-[#D8D8D8] px-10 py-7 text-base leading-[17px] font-medium text-secondary hidden md:flex">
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
