import Dialog from './Dialog';

export interface AircraftSubscribeModalProps {
  open: boolean;
  onClose: () => void;
}

export const AircraftSubscribeModal = (props: AircraftSubscribeModalProps) => {
  return (
    <Dialog open={props.open} onClose={props.onClose} bodyClassName="w-[420px]">
      <div className="flex justify-between items-center bg-main">
        <div className="ml-5 text-xl font-medium">Subscribe</div>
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
      <div className="pt-4 px-5 pb-5 bg-main flex flex-col items-stretch">
        <div className="text-base font-medium text-secondary">
          At this stage, subscription to the A320 aircraft ownership token is
          limited to qualified investors, as determined by Paimon’s review based
          on factors such as investment size, and may be subject to redemption
          restrictions.
        </div>
        {/* <button className="mt-6 btn primary w-full h-[52px]">
          <div className="inline-block text-lg font-medium leading-[20px]">
            Button Text
          </div>
        </button> */}
      </div>
    </Dialog>
  );
};
