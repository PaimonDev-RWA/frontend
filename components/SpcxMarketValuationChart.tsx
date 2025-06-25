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
    name: '2002',
    date: new Date('2002-12-18'),
    timeValue: 2002.96, // 2002 + (12/12) for December
    round: 'Series A',
    fundingType: 'A',
    amountRaised: 30.5,
    postMoneyValuation: 122,
    keyInvestors: ['Undisclosed Investors'],
  },
  {
    name: '2005',
    date: new Date('2005-03-09'),
    timeValue: 2005.21, // 2005 + (3/12) for March
    round: 'Series B',
    fundingType: 'B',
    amountRaised: 5.5,
    postMoneyValuation: 177.33,
    keyInvestors: ['Undisclosed Investors'],
  },
  {
    name: '2007',
    date: new Date('2007-03-07'),
    timeValue: 2007.21, // 2007 + (3/12) for March
    round: 'Series C',
    fundingType: 'C',
    amountRaised: 31.5,
    postMoneyValuation: 308,
    keyInvestors: ['Undisclosed Investors'],
  },
  {
    name: '2008',
    date: new Date('2008-08-01'),
    timeValue: 2008.67, // 2008 + (8/12) for August
    round: 'Series D',
    fundingType: 'D',
    amountRaised: 29.1,
    postMoneyValuation: 437.15,
    keyInvestors: ['Founders Fund'],
  },
  {
    name: '2009',
    date: new Date('2009-06-30'),
    timeValue: 2009.5, // 2009 + (6/12) for June
    round: 'Series E',
    fundingType: 'E',
    amountRaised: 47.25,
    postMoneyValuation: 570,
    keyInvestors: ['Draper Fisher Jurvetson', 'Elon Musk'],
  },
  {
    name: '2010',
    date: new Date('2010-10-28'),
    timeValue: 2010.83, // 2010 + (10/12) for October
    round: 'Series F',
    fundingType: 'F',
    amountRaised: 50.63,
    postMoneyValuation: 1020,
    keyInvestors: [
      'Draper Fisher Jurvetson',
      'Musket Research Associates',
      'The Founders Fund',
      'Valor Equity Partners',
    ],
  },
  {
    name: '2015',
    date: new Date('2015-01-26'),
    timeValue: 2015.08, // 2015 + (1/12) for January
    round: 'Series G',
    fundingType: 'G',
    amountRaised: 1010,
    postMoneyValuation: 12000,
    keyInvestors: [
      '137 Ventures',
      'Dbl Investors',
      'Draper Fisher Jurvetson',
      'Rizvi Traverse Management',
      'Rothenberg Ventures',
      'Seed-Resolute',
    ],
  },
  {
    name: '2017',
    date: new Date('2017-11-27'),
    timeValue: 2017.92, // 2017 + (11/12) for November
    round: 'Series H',
    fundingType: 'H',
    amountRaised: 452.25,
    postMoneyValuation: 21500,
    keyInvestors: [
      'Ace & Company',
      'Bracket Capital',
      'Decacorn Capital',
      'Ecosystem Ventures',
      'G Squared',
      'M13',
      'Matthew Pritzker Company',
      'Microventures',
      'Oakhouse Partners',
      'Zillow Group',
    ],
  },
  {
    name: '2018',
    date: new Date('2018-04-05'),
    timeValue: 2018.33, // 2018 + (4/12) for April
    round: 'Series I',
    fundingType: 'I',
    amountRaised: 214,
    postMoneyValuation: 25000,
    keyInvestors: [
      '7percent Ventures',
      'Ace Capital',
      'Aeon Family Of Funds',
      'Craft Ventures',
      'Fidelity Investments',
      'Hemisphere Ventures',
      'Otter Rock Capital',
      'Straightpath Venture Partners',
      'Team In Residence',
      'The K Fund',
    ],
  },
  {
    name: '2019',
    date: new Date('2019-01-03'),
    timeValue: 2019.08, // 2019 + (1/12) for January
    round: 'Series J',
    fundingType: 'J',
    amountRaised: 273.2,
    postMoneyValuation: 30500,
    keyInvestors: [
      '137 Ventures',
      '7percent Ventures',
      'Ace & Company',
      'Adit Ventures',
      'Aeon Family Of Funds',
      'All Blue Capital',
      'Alphabet',
      'Baillie Gifford',
      'Barney Pell',
      'Bill Lee',
      '...',
      // 'Bracket Capital',
      // 'Craft Ventures',
      // 'David Sacks',
      // 'Dbl Partners',
      // 'Decacorn Capital',
      // 'Ecosystem Ventures',
      // 'Ernest H. Pomerantz',
      // 'Fidelity Investments',
      // 'Founders Fund',
      // 'Gc1 Ventures',
      // 'G Squared',
      // 'Hemisphere Ventures',
      // 'Lord Rothschild',
      // 'M13',
      // 'Matthew Pritzker Company',
      // 'Michael Cheung',
      // 'Microventures',
      // 'Musket Research Associates',
      // 'Oakhouse Partners',
      // 'Otter Rock Capital',
      // 'Peter Diamandis',
      // 'Rizvi Traverse Management',
      // 'Rothenberg Ventures',
      // 'Scott Banister',
      // 'Seed-Resolute',
      // 'Sherpa Capital',
      // 'Straightpath Venture Partners',
      // 'Syren Capital Advisors',
      // 'Tao Capital Partners',
      // 'Team In Residence',
      // 'The K Fund',
      // 'Threshold Ventures',
      // 'Troy Capital Partners',
      // 'Valor Equity Partners',
      // 'Zillow Group',
    ],
  },
  {
    name: '2019',
    date: new Date('2019-05-24'),
    timeValue: 2019.42, // 2019 + (5/12) for May
    round: 'Series K',
    fundingType: 'K',
    amountRaised: 540.8,
    postMoneyValuation: 33300,
    keyInvestors: ['Foundersx Ventures', 'Gigafund'],
  },
  {
    name: '2019',
    date: new Date('2019-06-24'),
    timeValue: 2019.5, // 2019 + (6/12) for June
    round: 'Series L',
    fundingType: 'L',
    amountRaised: 314.15,
    postMoneyValuation: 34100,
    keyInvestors: ['Adm Ventures', "Ontario Teachers' Penion Plan"],
  },
  {
    name: '2020',
    date: new Date('2020-05-26'),
    timeValue: 2020.42, // 2020 + (5/12) for May
    round: 'Series M',
    fundingType: 'M',
    amountRaised: 350,
    postMoneyValuation: 36190,
    keyInvestors: ['Pegasus Tech Ventures', 'Space Angels', 'Vika Ventures'],
  },
  {
    name: '2020',
    date: new Date('2020-08-04'),
    timeValue: 2020.67, // 2020 + (8/12) for August
    round: 'Series N',
    fundingType: 'N',
    amountRaised: 1900,
    postMoneyValuation: 46080,
    keyInvestors: ['Undisclosed Investors'],
  },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: {
      round: string;
      amountRaised: number;
      postMoneyValuation: number;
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
            $
            {data.amountRaised > 350
              ? `${(data.amountRaised / 1000).toFixed(2)}B`
              : `${data.amountRaised}M`}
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
            $
            {data.postMoneyValuation > 570
              ? `${(data.postMoneyValuation / 1000).toFixed(2)}B`
              : `${data.postMoneyValuation}M`}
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

  const rectX = x - 12;
  const rectY = y - 30 - 3;
  const isActive = activeIndex === index;

  return (
    <g>
      <rect
        x={rectX}
        y={rectY}
        width="24"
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

export default function SpcxMarketValuationChart() {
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
            id={`SpcxMarketValuationChart-color1`}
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
          domain={['dataMin', 'dataMax']}
          ticks={[2002, 2007, 2012, 2017, 2020]}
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
          fill="url(#SpcxMarketValuationChart-color1)"
          stroke="none"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
