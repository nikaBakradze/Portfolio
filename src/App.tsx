import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Certificates from './components/Certificates';
function App() {
  return (
    <div className="bg-[#151515] text-white min-h-screen font-sans overflow-x-hidden selection:bg-[#4EE1A0] selection:text-[#151515]">
      <Header />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;