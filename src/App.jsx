import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import AboutGrid from './components/sections/AboutGrid';
import ProjectsShowcase from './components/sections/ProjectsShowcase';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-900 text-white">
      <Navbar />
      <Hero />
      <AboutGrid />
      <ProjectsShowcase />
      <Footer />
    </div>
  );
}

export default App;
