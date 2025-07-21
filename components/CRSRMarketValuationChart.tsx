import { useCallback, useState } from 'react';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  LabelList,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const data = [
  {
    name: '2023-10',
    date: new Date('2023-10'),
    timeValue: 2023.83, 
    round: 'Seed',
    fundingType: 'Seed',
    amountRaised: 8,
    amountRaisedText: '$2M',
    postMoneyValuationText: 'Undisclosed',
    postMoneyValuation: 0,
    keyInvestors: ['OpenAI Startup Fund'],
  },
  {
    name: '2024-08',
    date: new Date('2024-08'),
    timeValue: 2024.66,
    round: 'Series A',
    fundingType: 'A',
    amountRaised: 60,
    amountRaisedText: '$60M',
    postMoneyValuationText: '~$400M',
    postMoneyValuation: 400,
    keyInvestors: ['Andreessen Horowitz'],
  },
  {
    name: '2025-01',
    date: new Date('2025-01'),
    timeValue: 2025.08,
    round: 'Series B',
    fundingType: 'B',
    amountRaised: 105,
    amountRaisedText: '$105M',
    postMoneyValuationText: '~$2.5B',
    postMoneyValuation: 2500,
    keyInvestors: ['Thrive, a16z'],
  },
  {
    name: '2025-05',
    date: new Date('2025-05'),
    timeValue: 2025.41,
    round: 'Series C',
    fundingType: 'C',
    amountRaised: 900,
    amountRaisedText: '$900M',
    postMoneyValuationText: '~$9-9.9B',
    postMoneyValuation: 9900,
    keyInvestors: ['Thrive, a16z, Accel, DST'],
  },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: {
      round: string;
      amountRaised: number;
      amountRaisedText: string;
      postMoneyValuation: number;
      postMoneyValuationText: string;
      keyInvestors: string[];
      date: Date;
    };
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload }: TooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;

    const dateStr = data.date.toLocaleDateString();

    return (
      <div
        style={{
          minWidth: '240px',
          backgroundColor: '#FFF',
          boxShadow: '0px 2px 12px 0px rgba(0, 0, 0, 0.12)',
          padding: '12px',
          borderRadius: '8px',
          fontSize: '12px',
          fontWeight: 500,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          color: '#000',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'rgba(0, 0, 0, 0.50)' }}>Date</div>
          <div>{dateStr}</div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'rgba(0, 0, 0, 0.50)' }}>Round/Funding Type</div>
          <div>{data.round}</div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'rgba(0, 0, 0, 0.50)' }}>Amount Raised</div>
          <div>
            {data.amountRaisedText}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'rgba(0, 0, 0, 0.50)' }}>
            Post-Money Valuation
          </div>
          <div>
           {data.postMoneyValuationText}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'rgba(0, 0, 0, 0.50)' }}>Key Investors</div>
          <div
            title={data.keyInvestors.join(', ')}
            style={{
              maxWidth: '120px',
              width: '120px',
              // overflow: 'hidden',
              // textOverflow: 'ellipsis',
              // whiteSpace: 'nowrap',
              textAlign: 'right',
            }}
          >
            {data.keyInvestors.join(', ')}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const RenderCustomizedLabel = (props: {
  x: number;
  y: number;
  value?: string;
  activeIndex?: number | null;
  index?: number;
}) => {
  const { x, y, value, activeIndex, index } = props;
  const textLength = value?.length;
  const rectX = x - 12;
  const rectY = y - 30 - 3;
  const isActive = activeIndex === index;

  return (
    <g>
      <rect
        x={rectX - (((textLength ?? 0) - 1) * 3)}
        y={rectY}
        width={24 + ((textLength ?? 1) - 1) * 6}
        height="20"
        rx="3.5"
        stroke="black"
        stroke-opacity="0.1"
        fill={isActive ? '#2059FF' : 'white'}
      />

      <text
        x={rectX + 12}
        y={rectY + 10}
        text-anchor="middle"
        dominant-baseline="middle"
        font-size="12"
        fill={isActive ? 'white' : 'black'}
        fill-opacity={isActive ? '1' : '0.5'}
      >
        {value}
      </text>

      <path
        d={`M${rectX + 12} ${rectY + 21}V${rectY + 30}`}
        stroke="black"
        stroke-opacity="0.5"
        stroke-dasharray="1 1"
      />
    </g>
  );
};

interface DotProps {
  cx?: number;
  cy?: number;
  value?: number;
}

const CustomizedDot = (props: DotProps) => {
  const { cx, cy } = props;

  return (
    <circle
      cx={cx}
      cy={cy}
      r={3}
      fill="white"
      stroke="#2059FF"
      strokeWidth={1}
    />
  );
};

export default function CRSRMarketValuationChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const onMove = useCallback((data?: any) => {
    if (data.activeTooltipIndex === null) {
      setActiveIndex(null);
      return;
    }

    setActiveIndex(data.activeTooltipIndex);
  }, []);

  return (
    <ResponsiveContainer width="100%" height={376}>
      <ComposedChart
        data={data}
        onMouseDown={onMove}
        onMouseMove={onMove}
        margin={{
          top: 10,
          right: 16,
          left: -14,
          bottom: 0,
        }}
      >
        <defs>
          <linearGradient
            id={`CRSRMarketValuationChart-color1`}
            x1="0"
            y1="0"
            x2="0"
            y2="100%"
            spreadMethod="reflect"
          >
            <stop offset="0" stopColor="#2059FF1A" />
            <stop offset="1" stopColor="#2059FF01" />
          </linearGradient>
        </defs>

        <CartesianGrid vertical={false} />
        <XAxis
          tickLine={false}
          axisLine={false}
          dataKey="timeValue"
          type="number"
          domain={['dataMin', 2025.4]}
          tickFormatter={(value) => Math.floor(value).toString()}
          tick={{
            fontSize: 12,
            fill: 'rgba(0, 0, 0, 0.50)',
            textAnchor: 'middle',
          }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12, fill: 'rgba(0, 0, 0, 0.50)' }}
          domain={['auto', 11000]}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}B`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="linear"
          dataKey="postMoneyValuation"
          stroke="#2059FF"
          strokeWidth={2}
          dot={<CustomizedDot />}
        >
          <LabelList
            dataKey="fundingType"
            content={
              <RenderCustomizedLabel
                key={activeIndex}
                activeIndex={activeIndex}
              />
            }
          />
        </Line>
        <Area
          type="linear"
          dataKey="postMoneyValuation"
          fill="url(#CRSRMarketValuationChart-color1)"
          stroke="none"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
