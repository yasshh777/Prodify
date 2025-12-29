// import { useEffect, useState } from "react";

// export default function Heatmap() {
//   const [ratings, setRatings] = useState({});

//   useEffect(() => {
//     const stored = localStorage.getItem("dailyRatings");
//     if (stored) setRatings(JSON.parse(stored));
//   }, []);

//   // 📅 Prepare dates
//   const today = new Date();
//   const year = today.getFullYear();
//   const month = today.getMonth(); // 0-indexed

//   const firstDay = new Date(year, month, 1);
//   const lastDay = new Date(year, month + 1, 0);
//   const totalDays = lastDay.getDate();
//   const startDay = firstDay.getDay(); // Sunday = 0

//   // 📆 Calendar grid (add empty spaces before start)
//   const days = [];

//   for (let i = 0; i < startDay; i++) {
//     days.push(null);
//   }

//   for (let i = 1; i <= totalDays; i++) {
//     const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
//     days.push({ day: i, date: dateStr, rating: ratings[dateStr] || null });
//   }

//   // 🎨 Rating colors
//   const getColor = (rating) => {
//     if (!rating) return "bg-gray-200 text-gray-600";
//     return {
//       1: "bg-primary-400 text-white",
//       2: "bg-primary-500 text-white",
//       3: "bg-primary-600 text-white",
//       4: "bg-primary-700 text-white",
//       5: "bg-primary-800 text-white",
//     }[rating];
//   };

//   return (
//     <div className="flex flex-col items-center justify-start min-h-screen py-8 px-4">
//       <h1 className="text-2xl font-bold text-primary-700 mb-6 text-center">
//         {today.toLocaleString("default", { month: "long" })} {year}
//       </h1>

//       {/* Weekdays */}
//       <div className="grid grid-cols-7 w-full max-w-4xl text-center text-sm font-semibold text-primary-800 mb-2">
//         <div>Sun</div><div>Mon</div><div>Tue</div>
//         <div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
//       </div>

//       {/* Calendar Grid */}
//       <div className="grid grid-cols-7 gap-1 w-full max-w-4xl">
//         {days.map((day, idx) =>
//           day ? (
//             <div
//               key={idx}
//               className={`aspect-square rounded-md flex items-center justify-center text-sm font-bold shadow-sm ${getColor(day.rating)}`}
//               title={day.rating ? `Rated ${day.rating}/5` : "No rating"}
//             >
//               {day.day}
//             </div>
//           ) : (
//             <div key={idx} className="aspect-square"></div>
//           )
//         )}
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";

export default function Heatmap() {
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem("dailyRatings");
    if (stored) setRatings(JSON.parse(stored));
  }, []);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const totalDays = lastDay.getDate();
  const startDay = firstDay.getDay(); // Sunday = 0

  const days = [];

  // Add blank days before the 1st of the month
  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }

  // Add actual days with rating
  for (let i = 1; i <= totalDays; i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
    const rawRating = ratings[dateStr];
    const rating = rawRating ? Number(rawRating) : null;

    days.push({ day: i, date: dateStr, rating });
  }

  // 🎨 Rating-based colors
  const getColor = (rating) => {
    if (!rating) return "bg-gray-200 text-gray-600";
    return {
      1: "bg-primary-400 text-white",
      2: "bg-primary-500 text-white",
      3: "bg-primary-600 text-white",
      4: "bg-primary-700 text-white",
      5: "bg-primary-800 text-white",
    }[rating];
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-8 px-4 bg-white">
      <h1 className="text-2xl font-bold text-primary-700 mb-6 text-center">
        {today.toLocaleString("default", { month: "long" })} {year}
      </h1>

      {/* Weekdays Row */}
      <div className="grid grid-cols-7 w-full max-w-3xl mb-2 text-center text-sm font-semibold text-primary-800">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="p-2">{d}</div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 w-full max-w-3xl gap-1">
        {days.map((day, idx) =>
          day ? (
            <div
              key={idx}
              className={`aspect-square flex items-center justify-center rounded-md text-sm font-bold shadow-sm ${getColor(day.rating)}`}
              title={day.rating ? `Rated ${day.rating}/5` : "No rating"}
            >
              {day.day}
            </div>
          ) : (
            <div key={idx} className="aspect-square"></div>
          )
        )}
      </div>
    </div>
  );
}
