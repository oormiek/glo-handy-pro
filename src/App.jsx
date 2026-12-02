import './App.css';
import Navbar from './components/Navbar';
import Services from './components/Services';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Admin from "./components/Admin";
import Testimonials from './components/Testimonials';
import PrivacyPolicy from './components/PrivacyPolicy';

function App() {
  const path = window.location.pathname;

  if (path === "/admin") {
    return <Admin />;
  }

  if (path === "/privacy-policy") {
    return (
      <>
        <Navbar />
        <PrivacyPolicy />
        <Footer />
      </>
    );
  }

  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;