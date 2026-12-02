import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProjectNav from './components/ProjectNav';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Project01 from './pages/Project01';
import Project02 from './pages/Project02';
import Project03 from './pages/Project03';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ProjectNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/01" element={<Project01 />} />
        <Route path="/project/02" element={<Project02 />} />
        <Route path="/project/03" element={<Project03 />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
