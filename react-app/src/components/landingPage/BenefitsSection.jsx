// import { Target, Repeat, Brain } from 'lucide-react';
// export default function Benefits(){
//     return(
//         <section className="bg-gray-50 py-10">
//             <h2 className="text-3xl font-bold text-center  mt-4 mb-8 text-violet-600 font-mono">
//         Why it works ?
//       </h2>

//         <div className='grid grid-cols-1 md:grid-cols-3 pt-5 gap-5 pb-5  max-w-6xl mx-auto'>

//     <div className='border rounded-lg shadow-lg hover:scale-105 transition-transform duration-500'>    
//         <div className='group bg-gradient-to-r from-violet-100 to-violet-300 rounded-t-lg flex items-center justify-center gap-2 py-2 mb-3'>
//        <Target size={24} className="text-violet-600 animate-spinSlow" />
//         <h1 className='text-center text-xl font-bold font-mono text-violet-600  '>Stay on track</h1> 
//         </div>
//         <p className='text-violet-600 font-mono text-base md:text-lg text-center px-4'>No more scattered thoughts. Prodify helps you focus on what really matters.</p>
//     </div>

//     <div className='group border rounded-lg shadow-lg hover:scale-105 transition-transform duration-500'>
//         <div className='bg-gradient-to-r from-violet-100 to-violet-300 rounded-t-lg flex items-center justify-center gap-2 py-2 mb-3'>
//          <Repeat size={22} className="text-violet-600 animate-repeatPulse"/>   
//         <h1 className='text-center text-xl font-bold font-mono text-violet-600'>Build Habits</h1>
//         </div>
//         <p className='text-violet-600 font-mono text-base md:text-lg text-center px-4'>Small steps each day build lasting success. Prodify keeps you accountable.</p>
//     </div>

//     <div className='group border rounded-lg shadow-lg hover:scale-105 transition-transform duration-500'>
//         <div className='bg-gradient-to-r from-violet-100 to-violet-300 rounded-t-lg flex items-center justify-center gap-2 py-2 mb-3'>
//         <Brain size={22} className="text-violet-600 animate-brainPulse" />
//         <h1 className='text-center text-xl font-bold font-mono text-violet-600 '>Know Yourself</h1>
//         </div>
//         <p className='text-violet-600 font-mono text-base md:text-lg text-center px-4'>Spot patterns, see wins, and grow with data-driven self-awareness.
// </p>
//     </div>
//         </div>
//         </section>
//     )
// }

import { Target, Repeat, Brain } from "lucide-react";
import FeatureGrid from "./FeatureGrid";

const benefitsItems = [
  {
    icon: <Target size={24} className="text-violet-600 animate-spinSlow" />,
    title: "Stay on Track",
    description: "No more scattered thoughts. Prodify helps you focus.",
  },
  {
    icon: <Repeat size={22} className="text-violet-600 animate-repeatPulse" />,
    title: "Build Habits",
    description: "Small steps each day build lasting success.",
  },
  {
    icon: <Brain size={22} className="text-violet-600 animate-brainPulse" />,
    title: "Know Yourself",
    description: "Spot patterns, see wins, and grow with data-driven insights.",
  },
];

export default function BenefitsSection() {
  return <FeatureGrid title="Why it works?" items={benefitsItems} />;
}
