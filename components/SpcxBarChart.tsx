import { useCallback, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Text,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const data = [
  {
    product: 'Paimon',
    value: 220.0,
  },
  {
    product: 'Platform 1',
    value: 380.0,
  },
  {
    product: 'Platform 2',
    value: 224.61,
  },
  {
    product: 'Platform 3',
    value: 224.62,
  },
  {
    product: 'Platform 4',
    value: 226.43,
  },
  {
    product: 'Platform 5',
    value: 227.3,
  },
];
const TooltipContent = (props: any) => {
  const item = props.payload[0];
  if (!item) return null;

  return (
    <div
      className="bg-white rounded-sm w-[324px] relative p-4 top-0"
      style={{ boxShadow: '0px 2px 12px 0px #0000001F' }}
    >
      <div className="text-sm text-secondary">Absolute price</div>
      <div className="flex justify-between">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-[#2059FF] mr-2 rounded-sm"></div>
          {item.payload.product}
        </div>
        <div className="font-semibold">${item.payload.value}</div>
      </div>
    </div>
  );
};
const XAxisTick = (props: any) => {
  const { x, y, payload } = props;
  let value = payload.value;
  if (value.length > 7) value = `${value.substring(0, 4)}...`;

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
    >{`$${payload.value}`}</Text>
  );
};

const DiscountTooltip = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center ">
        <div
          className="w-0 h-0 float-end"
          style={{
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderBottom: '6px solid blue',
          }}
        ></div>
        <div className="w-[1px] h-2 bg-[#2059FF] float-start"></div>
      </div>
      <div className="bg-[#F0F0F0] text-[#2059FF] flex flex-col items-center justify-center h-10 px-2 rounded-lg">
        <div className="text-sm font-medium">14%</div>
        <div className="text-xs font-medium">discount</div>
      </div>
      <div className="flex flex-col items-center ">
        <div className="w-[1px] h-2 bg-[#2059FF] float-start"></div>
        <div
          className="w-0 h-0 float-end"
          style={{
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '6px solid blue',
          }}
        ></div>
      </div>
    </div>
  );
};

export default function SpcxBarChart() {
  const [currentPoint, setCurrentPoint] = useState<any>(null);

  const onMove = useCallback((data?: any) => {
    if (!data || !data.activePayload) setCurrentPoint(null);
    const { activePayload } = data;
    if (activePayload && Array.isArray(activePayload)) {
      const { payload } = activePayload[0];
      setCurrentPoint(payload);
    } else {
      setCurrentPoint(null);
    }
  }, []);

  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={376}>
        <BarChart
          data={data}
          maxBarSize={28}
          onMouseDown={onMove}
          onMouseMove={onMove}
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
            dataKey="product"
            tick={<XAxisTick />}
            tickLine={false}
            axisLine={false}
            interval={0}
          />
          <YAxis
            tickMargin={20}
            tickLine={false}
            axisLine={false}
            domain={[200, 380]}
            ticks={[200, 220, 240, 260, 280, 300, 320, 340, 360, 380]}
            tick={<YAxisTick />}
          />
          <Tooltip
            position={{ y: 0 }}
            allowEscapeViewBox={{ x: true, y: true }}
            cursor={{ fill: 'transparent' }}
            content={<TooltipContent />}
          />

          <Bar
            background={false}
            barSize={28}
            dataKey="value"
            activeBar={false}
            fill={`url(#color)`}
          >
            {data.map((entry, index) => (
              <Cell
                cursor="pointer"
                fill={index === 0 ? '#2059FF' : 'url(#color)'}
                key={`cell-${index}`}
              />
            ))}
          </Bar>
          <ReferenceLine y={256.59} stroke="#2059FF" strokeDasharray="3 3" />

          {currentPoint && (
            <ReferenceLine
              x={currentPoint.product}
              stroke="#0000004D"
              strokeDasharray="3 3"
            />
          )}
          {currentPoint && (
            <ReferenceDot
              x={currentPoint.product}
              y={currentPoint.value}
              fill="#2059FF"
              r={5}
              stroke="#2059FF"
            />
          )}
        </BarChart>
      </ResponsiveContainer>

      <div className="absolute top-[238px] left-[35px] md:left-[44px]">
        <DiscountTooltip />
      </div>
    </div>
  );
}
