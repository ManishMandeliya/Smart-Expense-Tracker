import { Card } from "antd";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import dayjs from "dayjs";

// Utility function to get the last 30 days in "YYYY-MM-DD" format
const getLast30Days = () => {
  const dates = [];
  for (let i = 0; i < 30; i++) {
    const date = dayjs().subtract(i, 'day').format("YYYY-MM-DD");
    dates.unshift(date); // add to beginning for ascending order
  }
  return dates;
};

const DailyTransactionChart = ({ transactions = [] }) => {
  const dailyTotals = {};

  transactions && transactions.forEach((txn) => {
    const dateStr = dayjs(txn.date?.$date || txn.date).format("YYYY-MM-DD");
    if (!dailyTotals[dateStr]) {
      dailyTotals[dateStr] = 0;
    }
    dailyTotals[dateStr] += Number(txn.amount);
  });

  const last30Days = getLast30Days();

  // Prepare the chart data for the last 30 days, ensuring that days with no transactions are included with a total of 0
  const chartData = last30Days.map((date) => ({
    date,
    total: dailyTotals[date] || 0,
  }));

  return (
    <Card title="📆 Daily Transaction Summary (Last 30 Days)" className="rounded-2xl shadow-md">
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={transactions}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#3b82f6"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default DailyTransactionChart;
