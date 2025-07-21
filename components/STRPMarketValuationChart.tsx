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
    name: '2011-05',
    date: new Date('2011-05'),
    timeValue: 2011.41, 
    round: 'Seed',
    fundingType: 'Seed',
    amountRaised: 2,
    amountRaisedText: '$2M',
    postMoneyValuationText: '-',
    postMoneyValuation: 0,
    keyInvestors: ['Elon Musk, Peter Thiel, Sequoia, a16z, SV Angel'],
  },
  {
    name: '2018-09',
    date: new Date('2018-09'),
    timeValue: 2018.75,
    round: 'Series E',
    fundingType: 'E',
    amountRaised: 250,
    amountRaisedText: '$250M',
    postMoneyValuationText: '~$35B',
    postMoneyValuation: 35000,
    keyInvestors: ['Sequoia, a16z, General Catalyst'],
  },
  {
    name: '2020-04',
    date: new Date('2020-04'),
    timeValue: 2020.33,
    round: 'Series G',
    fundingType: 'G',
    amountRaised: 600,
    amountRaisedText: '$600M',
    postMoneyValuationText: '~$36B',
    postMoneyValuation: 36000,
    keyInvestors: ['Sequoia, a16z, General Catalyst, GV'],
  },
  {
    name: '2021-03',
    date: new Date('2021-03'),
    timeValue: 2021.25,
    round: 'Series H',
    fundingType: 'H',
    amountRaised: 600,
    amountRaisedText: '$600M',
    postMoneyValuationText: '~$95B',
    postMoneyValuation: 95000,
    keyInvestors: ['Allianz X, AXA, Baillie Gifford, Fidelity, Sequoia, NTMA'],
  },
  {
    name: '2024-02',
    date: new Date('2024-02'),
    timeValue: 2024.16,
    round: 'Secondary',
    fundingType: 'Secondary',
    amountRaised: 861,
    amountRaisedText: '~$861M',
    postMoneyValuationText: '~$70B',
    postMoneyValuation: 70000,
    keyInvestors: ['Sequoia-led secondaries'],
  },
  {
    name: '2025-03',
    date: new Date('2025-03'),
    timeValue: 2025.25,
    round: 'Tender',
    fundingType: 'Tender',
    amountRaised: 0,
    amountRaisedText: 'N/A',
    postMoneyValuationText: '~$91.5B',
    postMoneyValuation: 91500,
    keyInvestors: ['Private tender offer'],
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

export default function STRPMarketValuationChart() {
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
            id={`STRPMarketValuationChart-color1`}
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
          domain={['auto', 101000]}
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
          fill="url(#STRPMarketValuationChart-color1)"
          stroke="none"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
