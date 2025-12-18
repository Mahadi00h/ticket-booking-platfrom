import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChartCard } from '../dashboard/shared';

const MonthlyRevenueChart = ({
  data = [],
  title = 'Monthly Performance',
  subtitle = 'Revenue and bookings comparison',
  isLoading = false,
  height = 300,
}) => {
  const chartData = data.map((item) => ({
    name: `${item._id?.month || item.month}/${item._id?.year || item.year}`,
    revenue: item.revenue || 0,
    bookings: item.count || item.bookings || 0,
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-100 border border-base-300 rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-base-content mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.name === 'Revenue' ? `$${entry.value.toLocaleString()}` : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <ChartCard title={title} subtitle={subtitle} isLoading={isLoading}>
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
          <XAxis
            dataKey="name"
            className="text-xs"
            tick={{ fill: 'currentColor', fontSize: 12 }}
          />
          <YAxis
            yAxisId="left"
            className="text-xs"
            tick={{ fill: 'currentColor', fontSize: 12 }}
            tickFormatter={(value) => `$${value}`}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            className="text-xs"
            tick={{ fill: 'currentColor', fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar
            yAxisId="left"
            dataKey="revenue"
            name="Revenue"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="bookings"
            name="Bookings"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ fill: '#f59e0b', r: 4 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default MonthlyRevenueChart;