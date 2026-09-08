import { Routes, Route } from 'react-router-dom';
import { useScrollReveal } from './hooks/useScrollReveal';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Pricing from './pages/Pricing';
import Transformations from './pages/Transformations';
import Trainers from './pages/Trainers';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import BmiCalculator from './pages/BmiCalculator';
import Contact from './pages/Contact';
import Join from './pages/Join';

function App() {
  useScrollReveal();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/transformations" element={<Transformations />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/bmi" element={<BmiCalculator />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/join" element={<Join />} />
      </Routes>
    </>
  );
}

export default App;
