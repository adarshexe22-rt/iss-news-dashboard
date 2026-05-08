import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 text-white text-xs rounded-lg p-2 shadow-lg border border-slate-700">
        <p className="font-semibold">{payload[0].name}</p>
        <p className="text-blue-400">{payload[0].value} articles</p>
      </div>
    );
  }
  return null;
};

const NewsChart = ({ data, onCategoryClick }) => {
  if (!data || data.length === 0) {
    return <div className="h-full w-full flex items-center justify-center text-slate-500 text-sm">No data available</div>;
  }

  // Aggregate by category/source
  const counts = data.reduce((acc, curr) => {
    const src = curr.source?.name || 'Unknown';
    acc[src] = (acc[src] || 0) + 1;
    return acc;
  }, {});

  // Sort by count descending and take top 5
  let chartData = Object.keys(counts).map(key => ({
    name: key,
    value: counts[key]
  })).sort((a,b) => b.value - a.value).slice(0, 5);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
          onClick={(data) => onCategoryClick && onCategoryClick(data.name)}
          className="cursor-pointer outline-none"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default NewsChart;
