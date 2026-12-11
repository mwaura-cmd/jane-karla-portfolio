import { Navigate, Route, Routes } from 'react-router';
import { Action, Title } from './components/Editorial';
import { SiteShell } from './components/SiteShell';
import About from './pages/About';
import CompCard from './pages/CompCard';
import Contact from './pages/Contact';
import Digitals from './pages/Digitals';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Runway from './pages/Runway';

export default function App() {
  return (
    <SiteShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/runway" element={<Runway />} />
        <Route path="/pageantry" element={<Navigate to="/runway" replace />} />
        <Route path="/digitals" element={<Digitals />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/comp-card" element={<CompCard />} />
        <Route path="*" element={
          <section className="wrap section-pad missing-page">
            <Title as="h1" lines={['Page', 'unavailable.']} />
            <Action to="/" variant="outline">Back to home</Action>
          </section>
        } />
      </Routes>
    </SiteShell>
  );
}
