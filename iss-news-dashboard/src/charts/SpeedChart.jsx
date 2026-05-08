import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 text-white text-xs rounded-lg p-2 shadow-lg border border-slate-700">
        <p className="font-semibold">{label}</p>
        <p className="text-blue-400">{payload[0].value.toFixed(2)} km/h</p>
      </div>
    );
  }
  return null;
};

const SpeedChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="h-full w-full flex items-center justify-center text-slate-500 text-sm">Waiting for speed data...</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} vertical={false} />
        <XAxis dataKey="time" tick={{ fontSize: 10 }} stroke="#64748b" tickMargin={10} minTickGap={20} />
        <YAxis tick={{ fontSize: 10 }} stroke="#64748b" domain={['dataMin - 1000', 'dataMax + 1000']} />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone" 
          dataKey="speed" 
          stroke="#3b82f6" 
          strokeWidth={3} 
          dot={false}
          activeDot={{ r: 6, fill: "#3b82f6", stroke: "#fff", strokeWidth: 2 }} 
          animationDuration={300}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SpeedChart;
