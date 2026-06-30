import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Worksheets from './pages/Worksheets';
import Simulation from './pages/Simulation';
import Progress from './pages/Progress';
import Homework from './pages/Homework';
import Resources from './pages/Resources';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/worksheets" element={<Worksheets />} />
          <Route path="/simulations" element={<Simulation />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/homework" element={<Homework />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </div>
  );
}
