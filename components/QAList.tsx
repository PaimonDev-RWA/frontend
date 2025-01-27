import { useState } from 'react';

const qaList = [
  {
    question: 'How Paimon Ensures Safety?',
    answer:
      "Paimon's underlying asset is world leading private fund - Blackstone BCRED.",
  },
  {
    question: 'What are the underlying assets?',
    answer:
      "BCRED's assets focus on floating rate, senior secured loans to large, performing companies. BCRED's portfolio\n has extremely low volatility by diversify exposure to 500+ quality companies in 50+ sectors.",
  },
  {
    question: 'Why choose BCRED?',
    answer:
      "Blackstone's Flagship Private Credit Fund: BCRED leverage world's most preeminent credit platform of Blackstone, the world's largest alternative asset manager with $1.1T AUM. \n\n Strong Return Throughout Market Cycles: BCRED's private credit strategies have successfully beaten major fixed income strategies in returns. BCRED is positioned to be more attractive by delivering 10+% returns, especially when short-term treasury rate is decreasing and becomes less competitive. \n\n Investment Grade Ratings: BCRED has received Investment Grade Ratings from DBRS/Morningstar, Moody's, and S&P, reflecting positively on BCRED's financial, operational and investing strength. \n\n Defensive Strategy with Historically Low Volatility: BCRED's portfolio has extremely low volatility by diversify exposure to 500+ quality companies in 50+ sectors. BCRED's strategy focuses on floating rate, senior secured loans to large, performing companies.",
  },
];

function QAListItem({ qa, index }: { qa: (typeof qaList)[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div key={index} className={`${open ? 'bg-[#000]' : 'bg-[#F8FAFE]'}`}>
      <h3 className="h-20 flex items-center px-7">
        <div
          className={`text-xl font-semibold ${open ? 'text-white' : 'text-black'}`}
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
          className={`px-7 pb-7 whitespace-pre-wrap ${
            open ? 'text-white' : 'text-black'
          }`}
        >
          {qa.answer}
        </div>
      )}
    </div>
  );
}

export const QAList = () => {
  return (
    <div className="mt-7 space-y-5">
      {qaList.map((qa, index) => (
        <QAListItem qa={qa} index={index} key={index} />
      ))}
    </div>
  );
};
