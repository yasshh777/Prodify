import { CalendarDays, LineChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ReviewPage() {
  const navigate = useNavigate();

  return (
    <div className="p-6 mt-5 shadow-lg">
      <h1 className="text-2xl font-bold text-primary-700 mb-8 text-center">
        Review Dashboard
      </h1>

      <div className="flex flex-wrap gap-6">
        {/* 🔥 Heatmap Section */}
        <div
          onClick={() => navigate('/dashboard/review/heatmap')}
          className="cursor-pointer flex-1 min-w-[300px] bg-primary-50 p-5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-500 bg-gradient-to-r from-primary-bgFrom to-primary-bgTo"
        >
          <div className="flex items-center gap-2 mb-4">
            <CalendarDays className="text-primary-700 w-5 h-5" />
            <h2 className="text-lg font-semibold text-primary-700">
              Activity Heatmap
            </h2>
          </div>
          <p className="text-sm text-primary-800">
            View your daily productivity in a calendar-style heatmap.
          </p>
        </div>

        {/* 📈 Graph Section */}
        <div
          onClick={() => navigate('/dashboard/review/graph')}
          className="cursor-pointer flex-1 min-w-[300px] bg-primary-50 p-5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-500 bg-gradient-to-r from-primary-bgFrom to-primary-bgTo"
        >
          <div className="flex items-center gap-2 mb-4">
            <LineChart className="text-primary-700 w-5 h-5" />
            <h2 className="text-lg font-semibold text-primary-700">
              Progress Graph
            </h2>
          </div>
          <p className="text-sm text-primary-800">
            Analyze your weekly or monthly productivity trends via charts.
          </p>
        </div>
      </div>
    </div>
  );
}
