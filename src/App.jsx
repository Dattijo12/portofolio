import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] dark:bg-[#09090B] dark:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#0F2557] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-[#60A5FA]"
      >
        Skip to main content
      </a>

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <Projects />
        <TechStack />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
