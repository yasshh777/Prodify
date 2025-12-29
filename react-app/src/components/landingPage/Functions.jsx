// import { ClipboardList, Star, BarChart3 } from 'lucide-react';
// export default function CoreFunctions(){

//     return(
//         <section className="bg-gray-50 py-10">
//             <h2 className="text-3xl font-bold text-center  mt-4 mb-8 text-violet-600 font-mono">
//         Why Prodify ?
//       </h2>

//         <div className='grid grid-cols-1 md:grid-cols-3 pt-5 gap-5 pb-5  max-w-6xl mx-auto'>

//     <div className='border rounded-lg shadow-lg hover:scale-105 transition-transform duration-500'>    
//         <div className='bg-gradient-to-r from-violet-100 to-violet-300 rounded-t-lg flex items-center justify-center gap-2 py-2 mb-3'>
//         <ClipboardList size={24} className="text-violet-600" />
//         <h1 className='text-center text-xl font-bold font-mono text-violet-600  '>Plan with Purpose</h1> 
//         </div>
//         <p className='text-violet-600 font-mono text-base md:text-lg text-center px-4'>Organize your tasks and priorities . start your day in  control and focused.</p>
//     </div>

//     <div className=' border rounded-lg shadow-lg hover:scale-105 transition-transform duration-500'>
//         <div className='bg-gradient-to-r from-violet-100 to-violet-300 rounded-t-lg flex items-center justify-center gap-2 py-2 mb-3'>
//             <Star size={24} className="text-violet-600" />
//         <h1 className='text-center text-xl font-bold font-mono text-violet-600'>Reflect & Rate</h1>
//         </div>
//         <p className='text-violet-600 font-mono text-base md:text-lg text-center px-4'>End your day with a quick check-in  -how productive were you? Rate it!</p>
//     </div>

//     <div className=' border rounded-lg shadow-lg hover:scale-105 transition-transform duration-500'>
//         <div className='bg-gradient-to-r from-violet-100 to-violet-300 rounded-t-lg flex items-center justify-center gap-2 py-2 mb-3'>
//         <BarChart3 size={24} className="text-violet-600" />
//         <h1 className='text-center text-xl font-bold font-mono text-violet-600 '>Review Your Growth</h1>
//         </div>
//         <p className='text-violet-600 font-mono text-base md:text-lg text-center px-4'>Visualize your journey with colorful charts and calendar heatmaps - celebrate progress.
// </p>
//     </div>
//         </div>
//         </section>
//     )
// }

import { ClipboardList, Star, BarChart3 } from "lucide-react";
import FeatureGrid from "./FeatureGrid";

const functionItems = [
  {
    icon: <ClipboardList size={24} className="text-violet-600" />,
    title: "Plan with Purpose",
    description: "Organize your tasks and priorities. Start your day focused.",
  },
  {
    icon: <Star size={24} className="text-violet-600" />,
    title: "Reflect & Rate",
    description: "End your day with a quick check-in—how productive were you?",
  },
  {
    icon: <BarChart3 size={24} className="text-violet-600" />,
    title: "Review Your Growth",
    description: "Visualize your journey with colorful charts and calendar heatmaps.",
  },
];

export default function Functions() {
  return <FeatureGrid title="Why Prodify?" items={functionItems} />;
}
