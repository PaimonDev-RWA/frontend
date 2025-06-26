import { DEFAULT_STATISTICS_TOTAL_PORTFOLIO_DATA } from '@/constants/defaultData';
import { STATISTICS_TOTAL_PORTFOLIO_URL } from '@/constants/url';
import { BCRED, BCRED_id, StatisticsTotalPortfolioI } from '@/utils/types';
import { formatBigNumber } from '@/utils/utils';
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
import { AreaPlot, LineHighlightPlot, LinePlot } from '@mui/x-charts/LineChart';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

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
              key={item.seriesId}
              className="text-base font-semibold text-primary"
            >
              {item.formattedValue}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const TotalPortfolioValueChart = () => {
  const {
    data: {
      data: {
        totalValue,
        chart: { [BCRED]: BCRED_data },
      },
    },
  } = useQuery<StatisticsTotalPortfolioI>({
    queryKey: ['statistics-total-portfolio'],
    queryFn: async () => {
      const response = await fetch(STATISTICS_TOTAL_PORTFOLIO_URL, {
        method: 'GET',
        redirect: 'follow',
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    },
    initialData: DEFAULT_STATISTICS_TOTAL_PORTFOLIO_DATA,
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

  if (!chartData.length) {
    return null;
  }

  return (
    <div className="py-5 flex flex-col gap-[30px] items-stretch">
      <div className="px-5 flex items-center justify-between">
        <div className="flex flex-col items-start gap-[2px]">
          <div className="flex items-center gap-2 text-base font-medium text-secondary">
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
          <div className="text-4xl font-semibold text-primary">
            {formatBigNumber(Number(totalValue))}&nbsp;USDC
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="text-xl font-medium text-[#3CA26F]">
            +{formatBigNumber(Number(chartData[chartData.length - 1].value))}
            &nbsp;(&nbsp;
            {formatBigNumber(Number(chartData[chartData.length - 1].rate))}
            %&nbsp;)
          </div>
          <div className="text-base font-medium text-secondary">
            {chartData[chartData.length - 1].date}
          </div>
        </div>
      </div>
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
              return Number(item.rate) / 100 - 1;
            }),
            area: true,
            showMark: false,
            color: '#2059FF',
          },
        ]}
        margin={{ left: 20, top: 0, right: 20 }}
        height={135}
      >
        <ChartsWrapper
          sx={{
            [`& .${chartsAxisHighlightClasses.root}`]: {
              stroke: 'rgba(0, 0, 0, 0.30)',
            },
            [`& .MuiAreaElement-series-${BCRED_id}`]: {
              fill: "url('#myGradient1')",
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
              <linearGradient id="myGradient1" gradientTransform="rotate(90)">
                <stop offset="0%" stopColor="rgba(32, 89, 255, 0.12)" />
                <stop offset="100%" stopColor="rgba(32, 89, 255, 0)" />
              </linearGradient>
            </defs>
          </ChartsSurface>

          <ChartsTooltipContainer trigger="axis">
            <CustomItemTooltip />
          </ChartsTooltipContainer>
        </ChartsWrapper>
      </ChartDataProvider>
    </div>
  );
};
