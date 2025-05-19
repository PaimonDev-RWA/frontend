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
    <div className="mt-3 md:mt-12 flex flex-col gap-10 w-full md:w-auto p-4 md:p-0">
      {barData.map((d) => {
        return (
          <div className="flex justify-start items-start md:items-center gap-2 md:gap-5 flex-col md:flex-row" key={d.label}>
            <div className="md:w-[155px] flex-0 text-base font-medium text-secondary text-left md:text-right">
              {d.label}
            </div>
            <div className='flex gap-2 md:gap-5'>
              <div
                  className={`h-[30px] bg-[#1539A3]`}
                  style={{ width: `${(d.value / maxValue) * maxWidth}px` }}
                />
                <div className="flex-1 text-lg font-semibold text-primary text-left">
                  {d.value}%
                </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
