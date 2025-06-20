import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  {
    name: '2002',
    date: new Date('2002-12-18'),
    timeValue: 2002.96, // 2002 + (12/12) for December
    round: 'Series A',
    amountRaised: 30.5,
    postMoneyValuation: 122,
    keyInvestors: ['Undisclosed Investors'],
  },
  {
    name: '2005',
    date: new Date('2005-03-09'),
    timeValue: 2005.21, // 2005 + (3/12) for March
    round: 'Series B',
    amountRaised: 5.5,
    postMoneyValuation: 177.33,
    keyInvestors: ['Undisclosed Investors'],
  },
  {
    name: '2007',
    date: new Date('2007-03-07'),
    timeValue: 2007.21, // 2007 + (3/12) for March
    round: 'Series C',
    amountRaised: 31.5,
    postMoneyValuation: 308,
    keyInvestors: ['Undisclosed Investors'],
  },
  {
    name: '2008',
    date: new Date('2008-08-01'),
    timeValue: 2008.67, // 2008 + (8/12) for August
    round: 'Series D',
    amountRaised: 29.1,
    postMoneyValuation: 437.15,
    keyInvestors: ['Founders Fund'],
  },
  {
    name: '2009',
    date: new Date('2009-06-30'),
    timeValue: 2009.5, // 2009 + (6/12) for June
    round: 'Series E',
    amountRaised: 47.25,
    postMoneyValuation: 570,
    keyInvestors: ['Draper Fisher Jurvetson', 'Elon Musk'],
  },
  {
    name: '2010',
    date: new Date('2010-10-28'),
    timeValue: 2010.83, // 2010 + (10/12) for October
    round: 'Series F',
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
      'Bracket Capital',
      'Craft Ventures',
      'David Sacks',
      'Dbl Partners',
      'Decacorn Capital',
      'Ecosystem Ventures',
      'Ernest H. Pomerantz',
      'Fidelity Investments',
      'Founders Fund',
      'Gc1 Ventures',
      'G Squared',
      'Hemisphere Ventures',
      'Lord Rothschild',
      'M13',
      'Matthew Pritzker Company',
      'Michael Cheung',
      'Microventures',
      'Musket Research Associates',
      'Oakhouse Partners',
      'Otter Rock Capital',
      'Peter Diamandis',
      'Rizvi Traverse Management',
      'Rothenberg Ventures',
      'Scott Banister',
      'Seed-Resolute',
      'Sherpa Capital',
      'Straightpath Venture Partners',
      'Syren Capital Advisors',
      'Tao Capital Partners',
      'Team In Residence',
      'The K Fund',
      'Threshold Ventures',
      'Troy Capital Partners',
      'Valor Equity Partners',
      'Zillow Group',
    ],
  },
  {
    name: '2019',
    date: new Date('2019-05-24'),
    timeValue: 2019.42, // 2019 + (5/12) for May
    round: 'Series K',
    amountRaised: 540.8,
    postMoneyValuation: 33300,
    keyInvestors: ['Foundersx Ventures', 'Gigafund'],
  },
  {
    name: '2019',
    date: new Date('2019-06-24'),
    timeValue: 2019.5, // 2019 + (6/12) for June
    round: 'Series L',
    amountRaised: 314.15,
    postMoneyValuation: 34100,
    keyInvestors: ['Adm Ventures', "Ontario Teachers' Penion Plan"],
  },
  {
    name: '2020',
    date: new Date('2020-05-26'),
    timeValue: 2020.42, // 2020 + (5/12) for May
    round: 'Series M',
    amountRaised: 350,
    postMoneyValuation: 36190,
    keyInvestors: ['Pegasus Tech Ventures', 'Space Angels', 'Vika Ventures'],
  },
  {
    name: '2020',
    date: new Date('2020-08-04'),
    timeValue: 2020.67, // 2020 + (8/12) for August
    round: 'Series N',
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
    const dateStr = data.date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    return (
      <div
        style={{
          backgroundColor: 'white',
          border: '1px solid #ccc',
          padding: '10px',
          borderRadius: '4px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <p
          style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}
        >{`Date: ${dateStr}`}</p>
        <p
          style={{ margin: '0 0 5px 0' }}
        >{`Round/Funding Type: ${data.round}`}</p>
        <p
          style={{ margin: '0 0 5px 0' }}
        >{`Amount Raised: $${data.amountRaised}M`}</p>
        <p
          style={{ margin: '0 0 5px 0' }}
        >{`Post-Money Valuation: $${data.postMoneyValuation}M`}</p>
        <p
          style={{ margin: '0 0 5px 0', fontSize: '12px', maxWidth: '200px' }}
        >{`Key Investors: ${data.keyInvestors.join(', ')}`}</p>
      </div>
    );
  }
  return null;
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
      cy={cy ? cy - 2 : 0}
      r={3}
      fill="transparent"
      stroke="#2059FF"
      strokeWidth={1}
    />
  );
};

export default function SpcxMarketValuationChart() {
  return (
    <ResponsiveContainer width="100%" height={376}>
      <LineChart
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: -14,
          bottom: 0,
        }}
      >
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
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
