import { StatisticsI } from '@/utils/types';

const maxWidth = 200;

export interface Top5BarChartProps {
  data: StatisticsI['data']['intro']['topFiveIndustries'] | undefined;
}

export const Top5BarChart = ({ data }: Top5BarChartProps) => {
  if (!data) {
    return null;
  }

  const maxValue = Math.max(...Object.values(data));

  const barData = Object.entries(data).map(([key, value]) => ({
    value: value,
    label: key,
  }));

  return (
    <div className="mt-12 flex flex-col gap-10">
      {barData.map((d) => {
        return (
          <div className="flex justify-start items-center gap-5" key={d.label}>
            <div className="w-[155px] flex-0 text-base font-medium text-secondary text-right">
              {d.label}
            </div>
            <div
              className={`h-[30px] bg-[#1539A3]`}
              style={{ width: `${(d.value / maxValue) * maxWidth}px` }}
            />
            <div className="flex-1 text-lg font-semibold text-primary text-left">
              {d.value}%
            </div>
          </div>
        );
      })}
    </div>
  );
};
