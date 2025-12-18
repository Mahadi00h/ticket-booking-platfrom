import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChartCard } from '../dashboard/shared';

const SalesBarChart = ({
  data = [],
  title = 'Sales Overview',
  subtitle = 'Monthly ticket sales',
  isLoading = false,
  height = 300,
}) => {
  const chartData = data.map((item) => ({
    name: `${item._id?.month || item.month}/${item._id?.year || item.year}`,
    sales: item.count || item.sales || 0,
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-100 border border-base-300 rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-base-content mb-1">{label}</p>
          <p className="text-sm text-success font-semibold">
            Tickets Sold: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ChartCard title={title} subtitle={subtitle} isLoading={isLoading}>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
          <XAxis
            dataKey="name"
            className="text-xs"
            tick={{ fill: 'currentColor', fontSize: 12 }}
            tickLine={{ stroke: 'currentColor' }}
          />
          <YAxis
            className="text-xs"
            tick={{ fill: 'currentColor', fontSize: 12 }}
            tickLine={{ stroke: 'currentColor' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar
            dataKey="sales"
            name="Tickets Sold"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default SalesBarChart;