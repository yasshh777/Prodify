// import { useState } from "react";
// import {Menu ,X} from 'lucide-react'
// import newlogo from '../../assets/newlogo.png'

// export default function HeaderSection(){
//   const [mount , setMount] = useState(false);

//   return(
//   <nav className="bg-gray-100 p-2 shadow-md">
//    <div className="flex justify-between items-center ">
//     <img src={newlogo} alt="err" className="h-16 w-16" />
//     <p className=" text-4xl font-mono text-violet-700  font-bold ">Prodify</p>
//     <div className=" hidden md:flex gap-4 ">
//       <button className="bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-400 text-lg font-mono rounded shadow-lg px-2 text-white transition duration-700 ">About</button>
//       <button className="bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-400 text-lg font-mono rounded shadow-lg px-2 text-white transition duration-700">Contact</button>
//       <button className="bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-400 text-lg font-mono rounded shadow-lg px-2 text-white transition duration-700 ">More</button>
//     </div>

//   {/* for the dispaly of X and Toggle */}
//     <div className="md:hidden bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-400 shadow-lg rounded px-2">
//       <button onClick={() => setMount(!mount)}>
//       {mount? <X size={28}/> : <Menu size={28} />}
//       </button>
//     </div>
//   </div> 
  
//   {/* mobile dropdown menu */}
//   <div className={`flex flex-col gap-2 md:hidden overflow-hidden transition-all duration-700 ease-in-out ${ 
//     mount ? 'max-h-40 mt-4' : 'max-h-0' } `}
//     >
//      <button className="rounded px-2 bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-400 hover:text-white shadow-lg transition duration-700 text-white font-mono ">About</button>
//       <button className="rounded px-2 bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-400 hover:text-white shadow-lg transition duration-700 text-white font-mono">Contact</button>
//       <button className="rounded px-2 bg-violet-600 hover:bg-violet-700 focus:ring-2 focus:ring-violet-400 hover:text-white shadow-lg transition duration-700 text-white font-mono ">More</button>
//   </div>

//   </nav>
//   )
// }

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom"; // use Link for internal routes

export default function HeaderSection({ logo, brand, links = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-200 p-2 shadow-md">
      <div className="flex justify-between items-center">
        <img src={logo} alt="logo" className="h-16 w-16" />
        <p className="text-4xl font-brand text-primary-700 font-bold">{brand}</p>

        {/* desktop links */}
        <div className="hidden md:flex gap-4">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              className="bg-primary-600 hover:bg-primary-700 text-white px-3 py-1 rounded shadow-lg font-brand transition-all duration-300 hover:scale-105 focus:ring-2 focus:ring-violet-400"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden bg-primary-600 text-white px-2 rounded shadow-lg"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* mobile dropdown */}
      <div
        className={`md:hidden flex flex-col gap-2 overflow-hidden transition-all duration-300 ${
          open ? "max-h-40 mt-3" : "max-h-0"
        }`}
      >
        {links.map((l) => (
          <Link
            key={l.label}
            to={l.href}
            className="bg-primary-600 hover:bg-primary-700 text-white px-3 py-1 rounded shadow-lg font-brand"
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
