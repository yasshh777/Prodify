import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Graph() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("dailyRatings");
    if (!stored) return;

    const parsed = JSON.parse(stored);

    // Convert to array: [{ date: '2025-07-01', rating: 3 }, ...]
    const entries = Object.entries(parsed).map(([date, rating]) => ({
      date,
      rating,
    }));

    // Sort by date
    entries.sort((a, b) => new Date(a.date) - new Date(b.date));

    setData(entries);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold text-primary-700 mb-4 text-center">Your Productivity Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}
         barCategoryGap="2%"
           margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
           barGap={-5}
         >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            interval="preserveStartEnd"
            minTickGap={10}
          />
          <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} />
          <Tooltip />
          <Bar dataKey="rating" 
          fill="#7c3aed" 
          radius={[8, 8, 0, 0]} 
           barSize={18}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
