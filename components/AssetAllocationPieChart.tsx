import { PieChart } from '@mui/x-charts/PieChart';

const data = [
  {
    value: 3,
    label: 'Equity/Structured Finance Investments',
    color: '#2059FF',
  },
  { value: 97, label: 'Senior Secured Debt', color: '#1539A3' },
];

export default function PieArcLabel() {
  return (
    <>
      <div className="mt-7 relative w-[280px] h-[280px]">
        <PieChart
          series={[
            {
              data,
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
          <div className="text-4xl font-semibold text-center">97%</div>
          <div className="text-base font-semibold text-center">
            Senior Secured Debt
          </div>
        </div>
      </div>
      <div className="mt-12 w-[375px] mx-auto flex flex-col gap-5">
        <div className="flex justify-start items-center gap-2">
          <div className={`w-6 h-6 bg-[#1539A3]`} />
          <div className="text-base font-medium text-secondary">
            Senior Secured Debt
          </div>
          <div className="text-xl font-semibold text-primary">97%</div>
        </div>
        <div className="flex justify-start items-center gap-2">
          <div className={`w-6 h-6 bg-[#2059FF]`} />
          <div className="text-base font-medium text-secondary">
            Equity/Structured Finance Investments
          </div>
          <div className="text-xl font-semibold text-primary">3%</div>
        </div>
      </div>
    </>
  );
}
