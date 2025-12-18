import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChartCard } from '../dashboard/shared';

const TRANSPORT_COLORS = {
  bus: '#f97316',    // orange
  train: '#3b82f6',  // blue
  launch: '#06b6d4', // cyan
  plane: '#8b5cf6',  // purple
};

const TransportTypeChart = ({
  data = [],
  title = 'Tickets by Transport',
  subtitle = 'Distribution across transport types',
  isLoading = false,
  height = 300,
}) => {
  // Format data for chart
  const chartData = data.map((item) => ({
    name: item.type || item.name || item._id,
    value: item.count || item.value || 0,
    color: TRANSPORT_COLORS[item.type || item.name || item._id] || '#6b7280',
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-base-100 border border-base-300 rounded-lg p-3 shadow-lg">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            <p className="text-sm font-medium text-base-content capitalize">
              {data.name}
            </p>
          </div>
          <p className="text-sm text-base-content/70">
            Tickets: <span className="font-semibold">{data.value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    name,
  }) => {
    if (percent < 0.05) return null;

    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-xs font-medium"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const CustomLegend = ({ payload }) => (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm text-base-content capitalize">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );

  // If no data, show placeholder
  if (!data || data.length === 0) {
    const placeholderData = [
      { name: 'bus', value: 30, color: TRANSPORT_COLORS.bus },
      { name: 'train', value: 25, color: TRANSPORT_COLORS.train },
      { name: 'launch', value: 20, color: TRANSPORT_COLORS.launch },
      { name: 'plane', value: 25, color: TRANSPORT_COLORS.plane },
    ];

    return (
      <ChartCard title={title} subtitle={subtitle} isLoading={isLoading}>
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={placeholderData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={100}
              innerRadius={50}
              paddingAngle={3}
              dataKey="value"
            >
              {placeholderData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    );
  }

  return (
    <ChartCard title={title} subtitle={subtitle} isLoading={isLoading}>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={100}
            innerRadius={50}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default TransportTypeChart;