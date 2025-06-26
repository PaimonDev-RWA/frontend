import { DEFAULT_STATISTICS_CHART_DATA } from '@/constants/defaultData';
import { STATISTICS_CHART_URL } from '@/constants/url';
import {
  StatisticsChartI,
  BCRED,
  BCRED_id,
  productKeyToName,
  Investment,
  US,
  SP,
  Leveraged,
  Investment_id,
  US_id,
  SP_id,
  Leveraged_id,
} from '@/utils/types';
import { formatBigNumber } from '@/utils/utils';
import { LineChart } from '@mui/x-charts/LineChart';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export default function ReturnLineChart() {
  const [onlyBCRED, setOnlyBCRED] = useState(false);

  const {
    data: {
      data: {
        [BCRED]: BCRED_data,
        [Investment]: Investment_data,
        [US]: US_data,
        [SP]: SP_data,
        [Leveraged]: Leveraged_data,
      },
    },
  } = useQuery<StatisticsChartI>({
    queryKey: ['statistics-chart'],
    queryFn: async () => {
      const response = await fetch(STATISTICS_CHART_URL, {
        method: 'GET',
        redirect: 'follow',
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      return response.json();
    },
    initialData: DEFAULT_STATISTICS_CHART_DATA,
  });

  const chartDataLength = Math.min(
    BCRED_data.length,
    Investment_data?.length,
    US_data?.length,
    SP_data?.length,
    Leveraged_data?.length,
  );

  return (
    <div className="bg-[#FFF]">
      <div className="flex items-start md:items-center justify-between flex-col md:flex-row">
        <div className="mr-5">
          <div className="text-lg font-semibold">$100 invested over time.</div>
          <div className="text-sm font-medium text-secondary">
            BCRED has delivered strong returns and low volatility since
            inception in January 2021
          </div>
        </div>

        <div className="flex items-center gap-2 mt-5 md:mt-0">
          <button
            className="bg-[#0000000F] btn px-2 py-[10px] text-sm font-semibold text-secondary gap-2 min-w-[127px]"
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

            <div>Only BCRED</div>
          </button>
          <button
            className="bg-[#0000000F] btn px-2 py-[10px] text-sm font-semibold text-secondary gap-2 min-w-[127px]"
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
          '& .MuiChartsAxis-directionY': {
            // display: 'none',
          },
          '& .MuiChartsAxis-tick, & .MuiChartsAxis-line': {
            display: 'none',
          },
          [`& .MuiAreaElement-series-${BCRED_id}`]: {
            fill: "url('#myGradient1')",
          },
          [`& .MuiAreaElement-series-${Investment_id}`]: {
            fill: "url('#myGradient2')",
          },
          [`& .MuiAreaElement-series-${US_id}`]: {
            fill: "url('#myGradient3')",
          },
          [`& .MuiAreaElement-series-${SP_id}`]: {
            fill: "url('#myGradient4')",
          },
          [`& .MuiAreaElement-series-${Leveraged_id}`]: {
            fill: "url('#myGradient5')",
          },
        }}
        xAxis={[
          {
            id: 'Years',
            data: BCRED_data?.slice(0, chartDataLength).map(
              (item) => new Date(item.date),
            ),
            scaleType: 'time',
            valueFormatter: (date) => {
              return `${date.getFullYear()}-${date.getMonth() + 1}`;
            },
            tickLabelStyle: {
              marginLeft: 12,
              fontSize: 12,
              fill: '#00000080',
              fontWeight: 500,
            },
          },
        ]}
        yAxis={[
          {
            id: 'Rate',
            scaleType: 'linear',
            // min: 200,
            valueFormatter: (v) => {
              // if (v < 200) {
              //   return '';
              // }
              return `$${v}`;
            },
            tickLabelStyle: {
              marginLeft: 0,
              fontSize: 12,
              fill: '#00000080',
              fontWeight: 500,
            },
          },
        ]}
        series={[
          {
            id: BCRED_id,
            data: BCRED_data?.slice(0, chartDataLength).map((item) => {
              return Number(item.rate) * 2;
            }),
            showMark: false,
            color: '#2059FF',
          },
          ...(onlyBCRED
            ? []
            : [
                {
                  id: US_id,
                  data: US_data?.slice(0, chartDataLength).map((item) => {
                    return Number(item.rate) * 2;
                  }),
                  showMark: false,
                  color: '#E99D65',
                },
                {
                  id: Investment_id,
                  data: Investment_data?.slice(0, chartDataLength).map(
                    (item) => {
                      return Number(item.rate) * 2;
                    },
                  ),
                  showMark: false,
                  color: '#64D5D1',
                },
                {
                  id: SP_id,
                  data: SP_data?.slice(0, chartDataLength).map((item) => {
                    return Number(item.rate) * 2;
                  }),
                  showMark: false,
                  color: '#B3E94F',
                },
                {
                  id: Leveraged_id,
                  data: Leveraged_data?.slice(0, chartDataLength).map(
                    (item) => {
                      return Number(item.rate) * 2;
                    },
                  ),
                  showMark: false,
                  color: '#000',
                },
              ]),
        ]}
        margin={{ left: 40, top: 20, right: 40 }}
        height={364}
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
                          className={`w-3 h-3 rounded-[2px]`}
                          style={{
                            backgroundColor: item.color,
                          }}
                        />
                        <div className="flex-1 text-base font-semibold text-primary">
                          {productKeyToName[item.id]}
                        </div>
                        <div className="text-base font-semibold text-primary">
                          {dataIndex != null
                            ? `${formatBigNumber(
                                item.data[dataIndex] as unknown as number,
                              )}`
                            : '-'}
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
            <stop offset="0%" stopColor="rgba(100, 213, 209, 0.1)" />
            <stop offset="100%" stopColor="rgba(100, 213, 209, 0)" />
          </linearGradient>
          <linearGradient id="myGradient4" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="rgba(179, 233, 79, 0.1)" />
            <stop offset="100%" stopColor="rgba(179, 233, 79, 0)" />
          </linearGradient>
        </defs>
      </LineChart>
      <div className="flex border p-5 flex-wrap gap-5">
        <div className="flex items-center text-sm">
          <div className="bg-[#2059FF] w-3 h-3 rounded-sm mr-2" />
          <p className="text-secondary">
            <span className="text-black">HYD</span>(Data source before May 2025
            is from BCRED)
          </p>
        </div>
        <div className="flex items-center text-sm">
          <div className="bg-[#E99D65] w-3 h-3 rounded-sm mr-2" />
          Investment Grade Bonds
        </div>
        <div className="flex items-center text-sm">
          <div className="bg-[#6862CC] w-3 h-3 rounded-sm mr-2" />
          Leveraged Loans
        </div>
        <div className="flex items-center text-sm">
          <div className="bg-[#64D5D1] w-3 h-3 rounded-sm mr-2" />
          US High Yield
        </div>
        <div className="flex items-center text-sm">
          <div className="bg-[#B3E94F] w-3 h-3 rounded-sm mr-2" />
          S&P500
        </div>
      </div>
    </div>
  );
}
