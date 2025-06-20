import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Text,
  XAxis,
  YAxis,
} from 'recharts';

const data = [
  { year: 2015, value: 0.9 },
  { year: 2016, value: 1 },
  { year: 2017, value: 1.3 },
  { year: 2018, value: 2 },
  { year: 2019, value: 0.9 },
  { year: 2020, value: 1.2 },
  { year: 2021, value: 2.3 },
  { year: 2022, value: 4.6 },
  { year: 2023, value: 8.7 },
  { year: 2024, value: 14.2 },
];

const XAxisTick = (props: any) => {
  const { x, y, payload } = props;
  let value = payload.value;

  return (
    <Text
      fontSize={'12px'}
      width={'12px'}
      x={x}
      y={y}
      textAnchor="middle"
      verticalAnchor="start"
    >
      {value}
    </Text>
  );
};

const YAxisTick = (props: any) => {
  const { x, y, payload } = props;
  return (
    <Text
      fontSize={'12px'}
      width={'12px'}
      x={x - 20}
      y={y}
    >{`$${payload.value}B`}</Text>
  );
};

export default function SpcxSingleBarChart() {
  return (
    <ResponsiveContainer width="100%" height={376}>
      <BarChart
        data={data}
        maxBarSize={28}
        margin={{
          top: 10,
          right: 0,
          left: -14,
          bottom: 0,
        }}
      >
        <defs>
          <linearGradient
            id={`color`}
            x1="0"
            y1="0"
            x2="0"
            y2="100%"
            spreadMethod="reflect"
          >
            <stop offset="0" stopColor="#2059FF80" />
            <stop offset="1" stopColor="#2059FF1A" />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} fillOpacity={1} />
        <XAxis
          width={12}
          dataKey="year"
          tickLine={false}
          axisLine={false}
          interval={0}
          tick={<XAxisTick />}
        />
        <YAxis
          tickMargin={20}
          tickLine={false}
          axisLine={false}
          domain={[2, 14]}
          ticks={[0, 2, 4, 6, 8, 10, 12, 14, 16]}
          tick={<YAxisTick />}
        />
        <Bar
          background={false}
          barSize={28}
          dataKey="value"
          activeBar={false}
          fill={`url(#color)`}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
