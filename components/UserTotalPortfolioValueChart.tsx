import { DEFAULT_STATISTICS_USER_TOTAL_PORTFOLIO_DATA } from '@/constants/defaultData';
import { STATISTICS_USER_TOTAL_PORTFOLIO_URL } from '@/constants/url';
import { BCRED, BCRED_id, StatisticsUserTotalPortfolioI } from '@/utils/types';
import { formatBigNumber } from '@/utils/utils';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { useMemo, useState } from 'react';
import Image from 'next/image';
import { RWAToken } from '@/constants/config';
import { formatPercentageNumber } from '@dodoex/widgets';

const pieChartColors = {
  [BCRED]: '#2059FF',
};

export const UserTotalPortfolioValueChart = ({
  account,
}: {
  account?: string;
}) => {
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  const {
    data: {
      data: {
        userTotalValue,
        chart: { [BCRED]: BCRED_data },
        productFinnalValue,
      },
    },
  } = useQuery<StatisticsUserTotalPortfolioI>({
    queryKey: ['user-portfolio', account],
    enabled: !!account,
    queryFn: async () => {
      const response = await fetch(
        `${STATISTICS_USER_TOTAL_PORTFOLIO_URL}?user=${account}`,
        {
          method: 'GET',
          redirect: 'follow',
        },
      );
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    },
    initialData: DEFAULT_STATISTICS_USER_TOTAL_PORTFOLIO_DATA,
  });

  const chartData = useMemo(() => {
    if (!BCRED_data) {
      return [];
    }
    return Object.entries(BCRED_data)
      .map(([, value]) => value)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [BCRED_data]);

  const chartDataLength = Math.min(chartData.length);
  const userTotalValueNumber = Number(userTotalValue);
  const isUserTotalValueZero = userTotalValueNumber === 0;

  const pieData = useMemo(() => {
    return Object.entries(productFinnalValue).map(([key, value]) => {
      const valueNumber = Number(value);

      return {
        value: isUserTotalValueZero ? 1 : valueNumber,
        label: key,
        color: isUserTotalValueZero
          ? '#0000004D'
          : pieChartColors[key as keyof typeof pieChartColors],
        percentage: isUserTotalValueZero
          ? 1
          : valueNumber / userTotalValueNumber,
      };
    });
  }, [isUserTotalValueZero, productFinnalValue, userTotalValueNumber]);

  if (!chartData.length) {
    return null;
  }

  return (
    <div className="mt-10 px-16 flex items-center justify-between">
      <div className="flex flex-col items-start gap-5">
        <div className="flex items-center gap-2 text-xl font-semibold text-secondary">
          Total portfolio value
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="17"
            viewBox="0 0 16 17"
            fill="none"
          >
            <path
              d="M10.7334 9.3667L9.76675 8.40003C9.86675 7.87781 9.71675 7.38892 9.31675 6.93337C8.91675 6.47781 8.40008 6.30003 7.76675 6.40003L6.80008 5.43337C6.98897 5.34448 7.18064 5.27781 7.37508 5.23337C7.56953 5.18892 7.77786 5.1667 8.00008 5.1667C8.83342 5.1667 9.54175 5.45837 10.1251 6.0417C10.7084 6.62503 11.0001 7.33337 11.0001 8.1667C11.0001 8.38892 10.9779 8.59726 10.9334 8.7917C10.889 8.98614 10.8223 9.17781 10.7334 9.3667ZM12.8667 11.4667L11.9001 10.5334C12.3223 10.2111 12.6973 9.85837 13.0251 9.47503C13.3529 9.0917 13.6334 8.65559 13.8667 8.1667C13.3112 7.04448 12.514 6.15281 11.4751 5.4917C10.4362 4.83059 9.27786 4.50003 8.00008 4.50003C7.67786 4.50003 7.36119 4.52225 7.05008 4.5667C6.73897 4.61114 6.43341 4.67781 6.13342 4.7667L5.10008 3.73337C5.55564 3.54448 6.0223 3.40281 6.50008 3.30837C6.97786 3.21392 7.47786 3.1667 8.00008 3.1667C9.67786 3.1667 11.1723 3.63059 12.4834 4.55837C13.7945 5.48614 14.7445 6.68892 15.3334 8.1667C15.0779 8.82226 14.7417 9.43059 14.3251 9.9917C13.9084 10.5528 13.4223 11.0445 12.8667 11.4667ZM13.2001 15.5667L10.4001 12.8C10.0112 12.9223 9.61953 13.0139 9.22508 13.075C8.83064 13.1361 8.4223 13.1667 8.00008 13.1667C6.3223 13.1667 4.82786 12.7028 3.51675 11.775C2.20564 10.8473 1.25564 9.64448 0.666748 8.1667C0.900081 7.57781 1.19453 7.03059 1.55008 6.52503C1.90564 6.01948 2.31119 5.5667 2.76675 5.1667L0.933415 3.30003L1.86675 2.3667L14.1334 14.6334L13.2001 15.5667ZM3.70008 6.10003C3.37786 6.38892 3.08341 6.70559 2.81675 7.05003C2.55008 7.39448 2.3223 7.7667 2.13341 8.1667C2.68897 9.28892 3.48619 10.1806 4.52508 10.8417C5.56397 11.5028 6.7223 11.8334 8.00008 11.8334C8.2223 11.8334 8.43897 11.8195 8.65008 11.7917C8.86119 11.7639 9.07786 11.7334 9.30008 11.7L8.70008 11.0667C8.57786 11.1 8.46119 11.125 8.35008 11.1417C8.23897 11.1584 8.1223 11.1667 8.00008 11.1667C7.16675 11.1667 6.45842 10.875 5.87508 10.2917C5.29175 9.70837 5.00008 9.00003 5.00008 8.1667C5.00008 8.04448 5.00841 7.92781 5.02508 7.8167C5.04175 7.70559 5.06675 7.58892 5.10008 7.4667L3.70008 6.10003Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-5xl font-semibold text-primary">
            {formatBigNumber(Number(userTotalValue))}&nbsp;USDC
          </div>
          <div className="flex flex-col items-start">
            <div className="text-base font-medium text-secondary">
              {chartData[chartData.length - 1].date}
            </div>
            <div className="text-sm font-medium text-[#3CA26F]">
              +{formatBigNumber(Number(chartData[chartData.length - 1].value))}
              &nbsp;(&nbsp;
              {formatBigNumber(Number(chartData[chartData.length - 1].rate))}
              %&nbsp;)
            </div>
          </div>
        </div>
      </div>
      <div className="w-[50%] flex flex-col items-end">
        <button
          className={clsx('btn gap-2 bg-[#0000000F] px-2 py-1 rounded-lg')}
          onClick={() => setChartType(chartType === 'line' ? 'bar' : 'line')}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <path
              d="M3.87422 16.1075C3.32047 16.1075 2.85078 15.9147 2.46516 15.529C2.07953 15.1434 1.88672 14.6737 1.88672 14.12V3.87422C1.88672 3.32047 2.07953 2.85078 2.46516 2.46516C2.85078 2.07953 3.32047 1.88672 3.87422 1.88672H14.12C14.6737 1.88672 15.1434 2.07953 15.529 2.46516C15.9147 2.85078 16.1075 3.32047 16.1075 3.87422V14.12C16.1075 14.6737 15.9147 15.1434 15.529 15.529C15.1434 15.9147 14.6737 16.1075 14.12 16.1075H3.87422ZM14.12 5.46647L9.74147 10.4075L6.77897 7.44497L3.87422 10.3495V12.7096L6.77897 9.80503L9.81647 12.8425L14.12 7.96022V5.46647Z"
              fill={chartType === 'line' ? '#2059FF' : '#00000080'}
            />
          </svg>
          <div className="h-[18px] w-px bg-[#0000004D]" />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <path
              d="M8.25984 16.8305C6.23597 16.6289 4.54672 15.782 3.19209 14.2899C1.83747 12.7978 1.16016 11.0335 1.16016 8.99714C1.16016 6.96077 1.83747 5.19295 3.19209 3.6937C4.54672 2.19458 6.23597 1.3442 8.25984 1.14258V3.73158C6.94572 3.90658 5.86191 4.49489 5.00841 5.49652C4.15491 6.49814 3.72816 7.66502 3.72816 8.99714C3.72816 10.3293 4.15491 11.4926 5.00841 12.4871C5.86191 13.4817 6.94572 14.0665 8.25984 14.2415V16.8305ZM9.75984 16.8305V14.2415C10.942 14.0915 11.9463 13.6005 12.773 12.7683C13.5996 11.9363 14.1004 10.9293 14.2754 9.74714H16.8434C16.6613 11.6335 15.9068 13.2402 14.5799 14.5672C13.253 15.8941 11.6463 16.6485 9.75984 16.8305ZM14.2754 8.24714C14.1004 7.05802 13.5996 6.04564 12.773 5.21002C11.9463 4.37439 10.942 3.88158 9.75984 3.73158V1.14258C11.6533 1.32458 13.2618 2.08083 14.5852 3.41133C15.9085 4.7417 16.6613 6.35364 16.8434 8.24714H14.2754Z"
              fill={chartType === 'bar' ? '#2059FF' : '#00000080'}
            />
          </svg>
        </button>
        <div className="w-full h-[160px] flex justify-end items-center gap-12">
          {chartType === 'line' && (
            <LineChart
              sx={{
                '& .MuiChartsAxis-tick, & .MuiChartsAxis-line': {
                  display: 'none',
                },
                [`& .MuiAreaElement-series-${BCRED_id}`]: {
                  fill: "url('#myGradient1')",
                },
              }}
              xAxis={[
                {
                  id: 'Years',
                  data: chartData
                    .slice(0, chartDataLength)
                    .map((item) => new Date(item.date)),
                  min: new Date(chartData[0].date),
                  max: new Date(chartData[chartData.length - 1].date),
                  scaleType: 'time',
                  valueFormatter: (date) => {
                    return `${date.getFullYear()}-${date.getMonth() + 1}`;
                  },
                  tickLabelStyle: {
                    fontSize: 12,
                    fill: '#00000080',
                    fontWeight: 500,
                  },
                  tickLabelInterval: (_, index) => {
                    return index % 2 === 0;
                  },
                },
              ]}
              leftAxis={{
                disableLine: true,
              }}
              series={[
                {
                  id: BCRED_id,
                  data: chartData.slice(0, chartDataLength).map((item) => {
                    return Number(item.rate) / 100 - 1;
                  }),
                  area: true,
                  showMark: false,
                  color: '#2059FF',
                },
              ]}
              margin={{ left: 20, top: 20, right: 20 }}
              height={160}
              slots={{
                axisContent: (props) => {
                  const { axisData, dataIndex, series } = props;
                  const date = axisData.x?.value;
                  const time =
                    typeof date === 'object'
                      ? `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
                      : '-';
                  return (
                    <div className="min-w-[81px] bg-paper rounded-lg p-2 shadow-lg flex flex-col gap-2 items-stretch">
                      <div className="text-sm font-medium text-secondary">
                        {time}
                      </div>
                      <div>
                        {series.map((item) => {
                          return (
                            <div
                              key={item.id}
                              className="text-base font-semibold text-primary"
                            >
                              {dataIndex != null
                                ? `${formatBigNumber(
                                    (item.data[
                                      dataIndex
                                    ] as unknown as number) + 1,
                                  )}`
                                : '-'}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                },
              }}
              slotProps={{
                legend: {
                  hidden: true,
                },
              }}
            >
              <defs>
                <linearGradient id="myGradient1" gradientTransform="rotate(90)">
                  <stop offset="0%" stopColor="rgba(32, 89, 255, 0.12)" />
                  <stop offset="100%" stopColor="rgba(32, 89, 255, 0)" />
                </linearGradient>
              </defs>
            </LineChart>
          )}
          {chartType === 'bar' && (
            <>
              <div>
                <PieChart
                  series={[
                    {
                      data: pieData,
                      innerRadius: 50,
                      outerRadius: 80,
                      startAngle: 90,
                      endAngle: 360 + 90,
                    },
                  ]}
                  sx={{
                    '& .MuiPieArc-root': {
                      stroke: 'none',
                    },
                  }}
                  slots={{
                    legend: () => null,
                    axisContent: () => null,
                  }}
                  disableAxisListener
                  margin={{ left: 0, top: 0, right: 0, bottom: 0 }}
                  width={160}
                  height={160}
                />
              </div>
              <div className="flex flex-col items-end gap-3">
                {pieData.map((item) => {
                  return (
                    <div key={item.label} className="flex items-center gap-5">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <div className="text-base font-medium text-primary min-w-[68px]">
                          {isUserTotalValueZero ? 'No assets' : item.label}
                        </div>
                        <div className="text-base font-semibold text-secondary min-w-[68px]">
                          {isUserTotalValueZero
                            ? '-%'
                            : formatPercentageNumber({
                                input: item.percentage,
                              })}
                        </div>
                      </div>
                      {isUserTotalValueZero ? null : (
                        <div className="flex items-center gap-1">
                          <div className="text-base font-medium text-primary">
                            {formatBigNumber(item.value)}
                          </div>
                          <Image
                            src={RWAToken.logoURI}
                            alt={RWAToken.name}
                            width={16}
                            height={16}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
