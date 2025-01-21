const maxValue = 27;
const maxWidth = 200;

const data = [
  {
    value: maxValue,
    label: 'Software',
  },
  { value: 11, label: 'Professional Services' },
  { value: 10, label: 'Health Care Providers &Services' },
  { value: 7, label: 'Insurance' },
  { value: 5, label: 'Commercial Services & Supplies' },
];

export interface Top5BarChartProps {}

export const Top5BarChart = (props: Top5BarChartProps) => {
  return (
    <div className="mt-12 flex flex-col gap-10">
      {data.map((d) => {
        return (
          <div className="flex justify-start items-center gap-5" key={d.label}>
            <div className="w-[155px] flex-0 text-base font-medium text-secondary text-right">
              {d.label}
            </div>
            <div
              className="h-[30px] bg-[#1539A3]"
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
