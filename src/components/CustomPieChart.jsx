import PropTypes from 'prop-types';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

export const CustomPieChart = ({ title, data, innerRadius = 0 }) => {
  const renderCustomLabel = ({ name, value, percent }) => {
    return `${name}: ${value} (${(percent * 100).toFixed(1)}%)`;
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 flex flex-col">
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>
      <div className="flex-1 flex justify-center items-center">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={100}
              innerRadius={innerRadius}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => `${value} items`}
              contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

CustomPieChart.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      value: PropTypes.number,
      color: PropTypes.string,
    })
  ).isRequired,
  innerRadius: PropTypes.number,
};

export default CustomPieChart;
