import { useState } from 'react';

function QAListItem({ qa, index }: { qa: {[key: string]: string}; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div key={index} className={`${open ? 'bg-[#000]' : 'bg-[#F8FAFE]'}`}>
      <h3 className="h-[56px] md:h-20 flex items-center px-4">
        <div
          className={`text-sm md:text-xl font-semibold ${open ? 'text-white' : 'text-black'}`}
        >
          {qa.question}
        </div>
        <button
          className={`h-20 grow btn px-0 flex items-center justify-end ${
            open ? 'text-white' : 'text-black'
          }`}
          onClick={() => setOpen(!open)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
          >
            {open ? (
              <path
                d="M5.83398 15.1673V12.834H22.1673V15.1673H5.83398Z"
                fill="currentColor"
              />
            ) : (
              <path
                d="M12.832 15.1654H5.83203V12.832H12.832V5.83203H15.1654V12.832H22.1654V15.1654H15.1654V22.1654H12.832V15.1654Z"
                fill="currentColor"
              />
            )}
          </svg>
        </button>
      </h3>
      {open && (
        <div
          className={`text-xs md:text-base px-7 pb-7 whitespace-pre-wrap ${
            open ? 'text-white' : 'text-black'
          }`}
        >
          {qa.answer}
        </div>
      )}
    </div>
  );
}

export const QAList = ({qaList}: {qaList: {[key: string]: string}[]}) => {
  return (
    <div className="mt-7 space-y-5">
      {qaList.map((qa, index) => (
        <QAListItem qa={qa} index={index} key={index} />
      ))}
    </div>
  );
};
