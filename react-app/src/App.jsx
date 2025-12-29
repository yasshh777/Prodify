//postcss file was not created at start
//npm install -D tailwindcss postcss autoprefixer
//npx tailwindcss init -p        came after this command
                                     
import { Routes, Route } from 'react-router-dom';
import LandingMain from './components/landingPage/LandingPage';
import DashboardMain from './components/dashboard/Dashboard';
import Layout from './components/Layout.jsx/Layout';
import Heatmap from './components/dashboard/HeatMap';
import Graph from './components/dashboard/Graph'; 



import './index.css';
import './App.css';
import TaskPage from './components/dashboard/TaskPage';

function App() {
  return (
    <div>
        <Routes>
          <Route path="/" element={<LandingMain />} />
          <Route path="/dashboard" element={<Layout />}>
          <Route index element={<DashboardMain />} />
          <Route path='page/:id' element={<TaskPage/>}/>
          <Route path="review/heatmap" element={<Heatmap/>} />
          <Route path="review/graph"   element={<Graph />} />         

        </Route>
        </Routes>
    </div>
  );
}

export default App;
