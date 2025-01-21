import { LineChart } from '@mui/x-charts/LineChart';
import { useState } from 'react';

const years = [
  new Date(1990, 0, 1),
  new Date(1991, 0, 1),
  new Date(1992, 0, 1),
  new Date(1993, 0, 1),
  new Date(1994, 0, 1),
  new Date(1995, 0, 1),
  new Date(1996, 0, 1),
  new Date(1997, 0, 1),
  new Date(1998, 0, 1),
  new Date(1999, 0, 1),
  new Date(2000, 0, 1),
  new Date(2001, 0, 1),
  new Date(2002, 0, 1),
  new Date(2003, 0, 1),
  new Date(2004, 0, 1),
  new Date(2005, 0, 1),
  new Date(2006, 0, 1),
  new Date(2007, 0, 1),
  new Date(2008, 0, 1),
  new Date(2009, 0, 1),
  new Date(2010, 0, 1),
  new Date(2011, 0, 1),
  new Date(2012, 0, 1),
  new Date(2013, 0, 1),
  new Date(2014, 0, 1),
  new Date(2015, 0, 1),
  new Date(2016, 0, 1),
  new Date(2017, 0, 1),
  new Date(2018, 0, 1),
];

const FranceGDPperCapita = [
  28129, 28294.264, 28619.805, 28336.16, 28907.977, 29418.863, 29736.645,
  30341.807, 31323.078, 32284.611, 33409.68, 33920.098, 34152.773, 34292.03,
  35093.824, 35495.465, 36166.16, 36845.684, 36761.793, 35534.926, 36086.727,
  36691, 36571, 36632, 36527, 36827, 37124, 37895, 38515.918,
];

const UKGDPperCapita = [
  26189, 25792.014, 25790.186, 26349.342, 27277.543, 27861.215, 28472.248,
  29259.764, 30077.385, 30932.537, 31946.037, 32660.441, 33271.3, 34232.426,
  34865.78, 35623.625, 36214.07, 36816.676, 36264.79, 34402.36, 34754.473,
  34971, 35185, 35618, 36436, 36941, 37334, 37782.83, 38058.086,
];

const GermanyGDPperCapita = [
  25391, 26769.96, 27385.055, 27250.701, 28140.057, 28868.945, 29349.982,
  30186.945, 31129.584, 32087.604, 33367.285, 34260.29, 34590.93, 34716.44,
  35528.715, 36205.574, 38014.137, 39752.207, 40715.434, 38962.938, 41109.582,
  43189, 43320, 43413, 43922, 44293, 44689, 45619.785, 46177.617,
];

export default function CSSCustomization() {
  const [onlyBCRED, setOnlyBCRED] = useState(false);

  return (
    <div className="mt-7 bg-[#FFF]">
      <div className="py-10 px-10 flex items-center justify-between">
        <div className="text-lg font-medium text-primary max-w-[530px]">
          BCRED has delivered strong returns and low volatility since inception
          in January 2021
        </div>
        <div className="flex items-center gap-2">
          <button
            className="bg-[#0000000F] btn px-5 py-[10px] text-sm font-semibold text-secondary gap-2"
            onClick={() => {
              setOnlyBCRED(!onlyBCRED);
            }}
          >
            {onlyBCRED ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="0.555556"
                  y="0.555556"
                  width="18.8889"
                  height="18.8889"
                  rx="3.88889"
                  fill="#15389F"
                  stroke="#15389F"
                  strokeWidth="1.11111"
                />
                <path
                  d="M14.6278 5.67896L7.98354 12.3232L5.37223 9.72196L3.95062 11.1436L7.98354 15.1765L16.0494 7.11064L14.6278 5.67896Z"
                  fill="white"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <rect
                  x="0.555556"
                  y="0.555556"
                  width="18.8889"
                  height="18.8889"
                  rx="3.88889"
                  stroke="currentColor"
                  strokeWidth="1.11111"
                />
              </svg>
            )}

            <div>Only see BCRED</div>
          </button>
          <button
            className="bg-[#0000000F] btn px-5 py-[10px] text-sm font-semibold text-secondary gap-2"
            onClick={() => {
              window.open('https://www.bcred.com/performance/', '_blank');
            }}
          >
            <div>View more</div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M4.6967 14.1247L11.8679 6.95342L5.28006 6.95342L5.28596 5.28582H14.714V14.7139L13.0523 14.7139L13.0465 8.13193L5.87521 15.3032L4.6967 14.1247Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
      <LineChart
        sx={{
          '& .MuiChartsAxis-tick, & .MuiChartsAxis-line': {
            display: 'none',
          },
          '& .MuiAreaElement-series-BCRED': {
            fill: "url('#myGradient1')",
          },
          '& .MuiAreaElement-series-Product_01': {
            fill: "url('#myGradient2')",
          },
          '& .MuiAreaElement-series-Product_02': {
            fill: "url('#myGradient3')",
          },
        }}
        xAxis={[
          {
            id: 'Years',
            data: years,
            scaleType: 'time',
            valueFormatter: (date) => {
              return `${date.getFullYear()}-${date.getMonth() + 1}`;
            },
            tickLabelStyle: {
              fontSize: 12,
              fill: '#00000080',
              fontWeight: 500,
            },
          },
        ]}
        series={[
          {
            id: 'BCRED',
            data: GermanyGDPperCapita,
            // stack: 'total',
            area: true,
            showMark: false,
            color: '#2059FF',
          },
          ...(onlyBCRED
            ? []
            : [
                {
                  id: 'Product_01',
                  data: FranceGDPperCapita,
                  // stack: 'total',
                  area: true,
                  showMark: false,
                  color: '#E99D65',
                },
                {
                  id: 'Product_02',
                  data: UKGDPperCapita,
                  // stack: 'total',
                  area: true,
                  showMark: false,
                  color: '#B3E94F',
                },
              ]),
        ]}
        margin={{ left: 0, top: 0, right: 0 }}
        height={423}
        slots={{
          axisContent: (props) => {
            const { axisData, dataIndex, series } = props;
            const date = axisData.x?.value;
            const time =
              typeof date === 'object'
                ? `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
                : '-';
            return (
              <div className="min-w-[260px] bg-paper rounded-lg p-4 shadow-lg flex flex-col gap-5 items-stretch">
                <div className="flex justify-between items-center">
                  <div className="text-sm font-medium text-secondary">
                    Net Worth
                  </div>
                  <div className="text-sm font-medium text-secondary">
                    {time}
                  </div>
                </div>
                <div className="flex flex-col gap-5 items-stretch">
                  {series.map((item) => {
                    return (
                      <div
                        className="flex justify-between items-center gap-2"
                        key={item.id}
                      >
                        <div
                          className={`w-3 h-3 rounded-[2px] bg-[${item.color}]`}
                        />
                        <div className="flex-1 text-base font-semibold text-primary">
                          {item.id}
                        </div>
                        <div className="text-base font-semibold text-primary">
                          {dataIndex ? item.data[dataIndex] : '-'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          },
        }}
      >
        <defs>
          <linearGradient id="myGradient1" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="rgba(32, 89, 255, 0.10)" />
            <stop offset="100%" stopColor="rgba(32, 89, 255, 0.00)" />
          </linearGradient>
          <linearGradient id="myGradient2" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="rgba(233, 157, 101, 0.10)" />
            <stop offset="100%" stopColor="rgba(233, 157, 101, 0.00)" />
          </linearGradient>
          <linearGradient id="myGradient3" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="rgba(179, 233, 79, 0.10)" />
            <stop offset="100%" stopColor="rgba(179, 233, 79, 0.00)" />
          </linearGradient>
        </defs>
      </LineChart>
    </div>
  );
}
