import { StatisticsI } from '@/utils/types';
import { BarChart } from '@mui/x-charts/BarChart';

export default function SpcxBarChart() {
  const data = [
    {
      label: 'Paimon',
			value: 220.00
    },
		{
			label: 'Hiive',
			value: 380.00
		},
		{
			label: 'Forge Global',
			value: 224.61
		},
		{
			label: 'Yahoo Finance',
			value:	224.62
		},
		{
			label: 'EquityZen', 
			value:	226.43
		},
		{
			label: 'Augment', 
			value:	227.30
		},
		{
			label: 'Average', 
			value:	256.59
		},
		{
			label: 'Discount', 
			value:	14%
		}
 ]
  const maxValue = Math.max(...Object.values(data));

  const pieData = Object.entries(data).map(([key, value]) => ({
    value: value,
    label: key,
    color: value === maxValue ? '#1539A3' : '#2059FF',
  }));

  return (
    <>
      <div className="mt-7 relative w-[280px] h-[280px]">
        <BarChart
          series={[
            {
              data: pieData,
              innerRadius: 110,
              outerRadius: 140,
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
        />
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2">
          <div className="text-[28px] md:text-4xl font-semibold text-center">{maxValue}%</div>
          <div className="text-sm md:text-base font-semibold text-center">
            {pieData.find((item) => item.value === maxValue)?.label}
          </div>
        </div>
      </div>
      <div className="mt-12 w-[375px] mx-auto flex flex-col gap-5">
        {pieData.map((data) => {
          return (
            <div
              key={data.label}
              className="flex justify-start items-center gap-2"
            >
              <div
                className="w-6 h-6"
                style={{ backgroundColor: data.color }}
              />
              <div className="text-sm md:text-base font-medium text-secondary">
                {data.label}
              </div>
              <div className="text-sm md:text-xl font-semibold text-primary">
                {data.value}%
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
