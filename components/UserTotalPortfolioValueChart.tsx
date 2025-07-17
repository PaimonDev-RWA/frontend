import { DEFAULT_STATISTICS_USER_TOTAL_PORTFOLIO_DATA } from '@/constants/defaultData';
import { STATISTICS_USER_TOTAL_PORTFOLIO_URL } from '@/constants/url';
import {
  BCRED,
  SpaceX,
  XAI,
  STRP,
  CRSR,
  BCRED_id,
  StatisticsUserTotalPortfolioI,
  SpaceX_id,
  XAI_id,
  STRP_id,
  CRSR_id,
} from '@/utils/types';
import { formatBigNumber } from '@/utils/utils';
import { AreaPlot } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { useMemo, useState } from 'react';
import Image from 'next/image';
import { RWAToken } from '@/constants/config';
import { formatPercentageNumber } from '@dodoex/widgets';

import {
  ChartsAxis,
  ChartsAxisHighlight,
  chartsAxisHighlightClasses,
} from '@mui/x-charts';
import { ChartDataProvider } from '@mui/x-charts/ChartDataProvider';
import { ChartsSurface } from '@mui/x-charts/ChartsSurface';
import {
  ChartsTooltipContainer,
  useAxesTooltip,
} from '@mui/x-charts/ChartsTooltip';
import { ChartsWrapper } from '@mui/x-charts/internals';
import { LineHighlightPlot, LinePlot } from '@mui/x-charts/LineChart';

function CustomItemTooltip() {
  const tooltipData = useAxesTooltip();

  const firstAxisData = tooltipData?.[0];

  if (!firstAxisData) {
    return null;
  }

  const { axisValue, seriesItems } = firstAxisData;
  const time =
    typeof axisValue === 'object'
      ? `${axisValue.getFullYear()}-${axisValue.getMonth() + 1}-${axisValue.getDate()}`
      : '-';
  return (
    <div className="min-w-[81px] bg-paper rounded-lg p-2 shadow-lg flex flex-col gap-2 items-stretch">
      <div className="text-sm font-medium text-secondary">{time}</div>
      <div>
        {seriesItems.map((item) => {
          return (
            <div
              className="flex justify-between items-center gap-2"
              key={item.seriesId}
            >
              <div
                className={`w-3 h-3 rounded-[2px]`}
                style={{
                  backgroundColor: item.color,
                }}
              />
              <div className="flex-1 text-base font-semibold text-primary">
                {item.formattedLabel}
              </div>
              <div className="ml-4 text-base font-semibold text-primary">
                {item.formattedValue}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const pieChartColors = {
  [BCRED]: '#2059FF',
  [SpaceX]: '#E99D65',
  [XAI]: '#6862CC',
  [STRP]: '#64D5D1',
  [CRSR]: '#BBBBBB'
};

export const UserTotalPortfolioValueChart = ({
  account,
}: {
  account?: string;
}) => {
  const [isFundVisible, setIsFundVisible] = useState(true);
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  const {
    data: {
      data: {
        userTotalValue,
        chart: { 
          [BCRED]: BCRED_data, 
          [SpaceX]: SpaceX_data,
          [XAI]: XAI_data,
          [STRP]: STRP_data,
          [CRSR]: CRSR_data
        },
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
    if (!BCRED_data && !SpaceX_data && !XAI_data && !STRP_data && !CRSR_data) {
      return [];
    }

    // Get all unique dates from both datasets
    const allDates = new Set([
      ...Object.keys(BCRED_data ?? {}),
      ...Object.keys(SpaceX_data ?? {}),
      ...Object.keys(XAI_data ?? {}),
      ...Object.keys(STRP_data ?? {}),
      ...Object.keys(CRSR_data ?? {}),
    ]);

    // Convert to array and sort by date
    const sortedDates = Array.from(allDates).sort(
      (a, b) => new Date(a).getTime() - new Date(b).getTime(),
    );

    // Create merged data structure
    const mergedData = sortedDates.map((date) => ({
      date,
      value: {
        BCRED: (BCRED_data ?? {})[date]?.value || '0.00',
        SpaceX: (SpaceX_data ?? {})[date]?.value || '0.00',
        XAI: (XAI_data ?? {})[date]?.value || '0.00',
        STRP: (STRP_data ?? {})[date]?.value || '0.00',
        CRSR: (CRSR_data ?? {})[date]?.value || '0.00',
      },
    }));

    // Log the merged data structure for debugging
    // console.log('Merged chart data:', mergedData);

    return mergedData;
  }, [BCRED_data, SpaceX_data, XAI_data, STRP_data, CRSR_data]);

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
    <div className="mt-10 px-4 md:px-16 flex items-start md:items-center justify-between flex-col md:flex-row">
      <div className="flex flex-col items-start gap-4 md:gap-5">
        <div className="flex items-center gap-2 text-base md:text-xl font-semibold text-secondary">
          Total portfolio value On All Chains
          <button
            className="text-secondary hover:text-primary"
            onClick={() => setIsFundVisible(!isFundVisible)}
          >
            {isFundVisible ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 16C13.25 16 14.3125 15.5625 15.1875 14.6875C16.0625 13.8125 16.5 12.75 16.5 11.5C16.5 10.25 16.0625 9.18751 15.1875 8.31251C14.3125 7.43751 13.25 7.00001 12 7.00001C10.75 7.00001 9.68751 7.43751 8.81251 8.31251C7.93751 9.18751 7.50001 10.25 7.50001 11.5C7.50001 12.75 7.93751 13.8125 8.81251 14.6875C9.68751 15.5625 10.75 16 12 16ZM12.0025 13.9033C11.3357 13.9033 10.768 13.6698 10.2995 13.203C9.83101 12.7362 9.59676 12.1693 9.59676 11.5025C9.59676 10.8357 9.83018 10.268 10.297 9.79951C10.7638 9.33101 11.3307 9.09676 11.9975 9.09676C12.6643 9.09676 13.232 9.33018 13.7005 9.79701C14.169 10.2638 14.4033 10.8307 14.4033 11.4975C14.4033 12.1643 14.1698 12.732 13.703 13.2005C13.2362 13.669 12.6693 13.9033 12.0025 13.9033ZM12 19.438C9.45368 19.438 7.14518 18.7118 5.07451 17.2593C3.00384 15.8068 1.49968 13.887 0.562012 11.5C1.49968 9.11301 3.00384 7.19326 5.07451 5.74076C7.14518 4.28826 9.45368 3.56201 12 3.56201C14.5463 3.56201 16.8548 4.28826 18.9255 5.74076C20.9962 7.19326 22.5003 9.11301 23.438 11.5C22.5003 13.887 20.9962 15.8068 18.9255 17.2593C16.8548 18.7118 14.5463 19.438 12 19.438ZM12.0013 17C13.8743 17 15.5936 16.5018 17.1593 15.5055C18.7248 14.509 19.9242 13.1738 20.7575 11.5C19.9242 9.82618 18.7243 8.49101 17.158 7.49451C15.5915 6.49818 13.8718 6.00001 11.9988 6.00001C10.1258 6.00001 8.40643 6.49818 6.84076 7.49451C5.27526 8.49101 4.07585 9.82618 3.24251 11.5C4.07585 13.1738 5.27568 14.509 6.84201 15.5055C8.40851 16.5018 10.1283 17 12.0013 17Z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M16.1 13.3L14.65 11.85C14.8 11.0667 14.575 10.3334 13.975 9.65005C13.375 8.96672 12.6 8.70005 11.65 8.85005L10.2 7.40005C10.4833 7.26672 10.7708 7.16672 11.0625 7.10005C11.3542 7.03338 11.6667 7.00005 12 7.00005C13.25 7.00005 14.3125 7.43755 15.1875 8.31255C16.0625 9.18755 16.5 10.25 16.5 11.5C16.5 11.8334 16.4667 12.1459 16.4 12.4375C16.3333 12.7292 16.2333 13.0167 16.1 13.3ZM19.3 16.4501L17.85 15.05C18.4833 14.5667 19.0458 14.0375 19.5375 13.4626C20.0292 12.8875 20.45 12.2334 20.8 11.5C19.9667 9.81672 18.7708 8.47922 17.2125 7.48755C15.6542 6.49588 13.9167 6.00005 12 6.00005C11.5167 6.00005 11.0417 6.03338 10.575 6.10005C10.1083 6.16672 9.65 6.26672 9.2 6.40005L7.65 4.85005C8.33333 4.56672 9.03333 4.35422 9.75 4.21255C10.4667 4.07088 11.2167 4.00005 12 4.00005C14.5167 4.00005 16.7583 4.69588 18.725 6.08755C20.6917 7.47922 22.1167 9.28338 23 11.5C22.6167 12.4834 22.1125 13.3959 21.4875 14.2375C20.8625 15.0792 20.1333 15.8167 19.3 16.4501ZM19.8 22.6L15.6 18.4501C15.0167 18.6334 14.4292 18.7709 13.8375 18.8626C13.2458 18.9542 12.6333 19 12 19C9.48333 19 7.24167 18.3042 5.275 16.9125C3.30833 15.5209 1.88333 13.7167 1 11.5C1.35 10.6167 1.79167 9.79588 2.325 9.03755C2.85833 8.27922 3.46667 7.60005 4.15 7.00005L1.4 4.20005L2.8 2.80005L21.2 21.2001L19.8 22.6ZM5.55 8.40005C5.06667 8.83338 4.625 9.30838 4.225 9.82505C3.825 10.3417 3.48333 10.9 3.2 11.5C4.03333 13.1834 5.22917 14.5209 6.7875 15.5126C8.34583 16.5042 10.0833 17.0001 12 17.0001C12.3333 17.0001 12.6583 16.9792 12.975 16.9376C13.2917 16.8959 13.6167 16.85 13.95 16.8L13.05 15.85C12.8667 15.9001 12.6917 15.9375 12.525 15.9626C12.3583 15.9875 12.1833 16 12 16C10.75 16 9.6875 15.5625 8.8125 14.6875C7.9375 13.8125 7.5 12.75 7.5 11.5C7.5 11.3167 7.5125 11.1417 7.5375 10.975C7.5625 10.8084 7.6 10.6334 7.65 10.45L5.55 8.40005Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </button>
        </div>
        <div className="flex items-start md:items-center gap-3 flex-col md:flex-row">
          <div className="text-[28px] md:text-5xl font-semibold text-primary">
            {isFundVisible ? formatBigNumber(Number(userTotalValue)) : '--'}
            &nbsp;USDC
          </div>
          <div className="flex md:flex-col items-center md:items-start flex-row">
            <div className="text-xs md:text-base font-medium text-secondary mr-1 md:mr-0">
              {chartData[chartData.length - 1].date}
            </div>
            <div className="text-sm font-medium text-[#3CA26F]">
              {isFundVisible ? (
                <>
                  {' '}
                  +
                  {formatBigNumber(
                    Number(chartData[chartData.length - 1].value.BCRED) +
                      Number(chartData[chartData.length - 1].value.SpaceX) +
                      Number(chartData[chartData.length - 1].value.XAI) +
                      Number(chartData[chartData.length - 1].value.STRP) +
                      Number(chartData[chartData.length - 1].value.CRSR),
                  )}
                  &nbsp;(&nbsp;
                  {formatBigNumber(
                    Number(chartData[chartData.length - 1].value.BCRED) +
                      Number(chartData[chartData.length - 1].value.SpaceX) +
                      Number(chartData[chartData.length - 1].value.XAI) +
                      Number(chartData[chartData.length - 1].value.STRP) +
                      Number(chartData[chartData.length - 1].value.CRSR),
                  )}
                  %&nbsp;)
                </>
              ) : (
                '--'
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="w-[100%] md:w-[50%] flex flex-col items-start md:items-end mt-5 md:mt-0">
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
        <div className="w-full mt-2 md:mt-0 md:h-[160px] flex flex-col md:flex-row justify-end items-center gap-12">
          {chartType === 'line' && (
            <ChartDataProvider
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
              yAxis={[{ position: 'none' }]}
              series={[
                {
                  type: 'line',
                  id: BCRED_id,
                  data: chartData.slice(0, chartDataLength).map((item) => {
                    return Number(item.value.BCRED);
                  }),
                  area: true,
                  showMark: false,
                  label: BCRED,
                  color: pieChartColors[BCRED],
                  connectNulls: true,
                },
                {
                  type: 'line',
                  id: SpaceX_id,
                  data: chartData.slice(0, chartDataLength).map((item) => {
                    return Number(item.value.SpaceX);
                  }),
                  area: true,
                  showMark: false,
                  label: SpaceX,
                  color: pieChartColors[SpaceX],
                  connectNulls: true,
                },
                {
                  type: 'line',
                  id: XAI_id,
                  data: chartData.slice(0, chartDataLength).map((item) => {
                    return Number(item.value.XAI);
                  }),
                  area: true,
                  showMark: false,
                  label: XAI,
                  color: pieChartColors[XAI],
                  connectNulls: true,
                },
                {
                  type: 'line',
                  id: STRP_id,
                  data: chartData.slice(0, chartDataLength).map((item) => {
                    return Number(item.value.STRP);
                  }),
                  area: true,
                  showMark: false,
                  label: STRP,
                  color: pieChartColors[STRP],
                  connectNulls: true,
                },
                {
                  type: 'line',
                  id: CRSR_id,
                  data: chartData.slice(0, chartDataLength).map((item) => {
                    return Number(item.value.CRSR);
                  }),
                  area: true,
                  showMark: false,
                  label: CRSR,
                  color: pieChartColors[CRSR],
                  connectNulls: true,
                },
              ]}
              margin={{ left: 20, top: 20, right: 20 }}
              height={160}
            >
              <ChartsWrapper
                sx={{
                  [`& .${chartsAxisHighlightClasses.root}`]: {
                    stroke: 'rgba(0, 0, 0, 0.30)',
                  },
                  [`& .MuiAreaElement-series-${BCRED_id}`]: {
                    fill: "url('#myGradient1')",
                  },
                  [`& .MuiAreaElement-series-${SpaceX_id}`]: {
                    fill: "url('#myGradient2')",
                  },
                  [`& .MuiAreaElement-series-${XAI_id}`]: {
                    fill: "url('#myGradient3')",
                  },
                  [`& .MuiAreaElement-series-${STRP_id}`]: {
                    fill: "url('#myGradient4')",
                  },
                  [`& .MuiAreaElement-series-${CRSR_id}`]: {
                    fill: "url('#myGradient5')",
                  },
                }}
              >
                <ChartsSurface>
                  <ChartsAxis
                    slots={{
                      axisTick: () => null,
                      axisLine: () => null,
                    }}
                  />

                  <LinePlot />
                  <ChartsAxisHighlight x="line" />
                  <LineHighlightPlot />
                  <AreaPlot />
                  <defs>
                    <linearGradient
                      id="myGradient1"
                      gradientTransform="rotate(90)"
                    >
                      <stop offset="0%" stopColor="#2059FF1F" />
                      <stop offset="100%" stopColor="#2059FF00" />
                    </linearGradient>
                  </defs>
                  <defs>
                    <linearGradient
                      id="myGradient2"
                      gradientTransform="rotate(90)"
                    >
                      <stop offset="0%" stopColor="#E99D651F" />
                      <stop offset="100%" stopColor="#E99D6500" />
                    </linearGradient>
                  </defs>
                  <defs>
                    <linearGradient
                      id="myGradient3"
                      gradientTransform="rotate(90)"
                    >
                      <stop offset="0%" stopColor="#6862CC1F" />
                      <stop offset="100%" stopColor="#6862CC0A" />
                    </linearGradient>
                  </defs>
                  <defs>
                    <linearGradient
                      id="myGradient4"
                      gradientTransform="rotate(90)"
                    >
                      <stop offset="0%" stopColor="rgba(100, 213, 209, 0.12)" />
                      <stop offset="100%" stopColor="rgba(100, 213, 209, 0.04)" />
                    </linearGradient>
                  </defs>
                  <defs>
                    <linearGradient
                      id="myGradient5"
                      gradientTransform="rotate(90)"
                    >
                      <stop offset="0%" stopColor="rgba(187, 187, 187, 0.12)" />
                      <stop offset="100%" stopColor="rgba(187, 187, 187, 0.04)" />
                    </linearGradient>
                  </defs>
                </ChartsSurface>

                <ChartsTooltipContainer trigger="axis">
                  <CustomItemTooltip />
                </ChartsTooltipContainer>
              </ChartsWrapper>
            </ChartDataProvider>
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
                    tooltip: () => null,
                  }}
                  margin={{ left: 0, top: 0, right: 0, bottom: 0 }}
                  width={160}
                  height={160}
                />
              </div>
              <div className="flex flex-col items-start gap-3 w-full md:w-auto">
                {pieData.map((item) => {
                  return (
                    <div key={item.label} className="flex w-full items-center gap-5">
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
                        <div className="flex items-center justify-end flex-1 gap-1">
                          <div className="text-base font-medium text-primary">
                            {isFundVisible
                              ? formatBigNumber(Number(item.value))
                              : '--'}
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
