import React, { PureComponent } from 'react';
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    product: 'Paimon',
    value: 220.00
  },
  {
    product: 'Hiive',
    value: 380.00
  },
  {
    product: 'Forge Global',
    value: 224.61
  },
  {
    product: 'Yahoo Finance',
    value:	224.62
  },
  {
    product: 'EquityZen', 
    value:	226.43
  },
  {
    product: 'Augment', 
    value:	227.30
  },
];

export default function SpcxBarChart() {
  const TooltipContent = () => {
    return <div>123</div>
  }

  const XAxisTick = ({ payload }:any) => {
    return <div>{payload.value}</div>
  }

  return (
    <BarChart
      width={370}
      height={376}
      data={data}
      barGap={20}
      maxBarSize={28}
      margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5,
      }}
    >
      <defs>
        <linearGradient id={`color`} x1='0' y1='0' x2='0' y2='100%' spreadMethod='reflect'>
          <stop offset='0' stopColor='#2059FF80' />
          <stop offset='1' stopColor='#2059FF1A' />
        </linearGradient>
      </defs>
      <CartesianGrid vertical={false} fillOpacity={1} />
      <XAxis dataKey="product" tick={<XAxisTick />} />
      <YAxis 
        tickMargin={20}
        tickFormatter={(value) => `$${value}`}
        tickLine={false}
        axisLine={false}
        domain={[200, 380]} 
        ticks={[200, 220, 240, 260, 280, 300, 320, 340, 360, 380]}
      />
      <Tooltip cursor={{fill: 'transparent'}} content={<TooltipContent/>}/>
      <Legend />
      <Bar
        background={false}
        barSize={28}
        dataKey="value" 
        activeBar={false}
        fill={`url(#color)`}
      />
    </BarChart>
  );

}
