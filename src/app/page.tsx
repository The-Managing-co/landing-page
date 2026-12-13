import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import Services from '../components/landing/Services';
import About from '../components/landing/About';
import Work from '../components/landing/Work';
import Testimonials from '../components/landing/Testimonials';
import Planes from '../components/landing/Planes';
import Footer from '../components/landing/Footer';
import Products from '../components/landing/Products';
import Research from '../components/landing/Research';
import ContactUs from '../components/landing/ContactUs';
import Commingsoon from '../components/landing/Commingsoon';

export default function Home() {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#0A0A0A] text-[#F0EDE4] selection:bg-[#E9CA32] selection:text-[#0A0A0A] font-sans">
      {/* <Navbar />
      <Hero />
      <About />
      <Products />
      <Services />
      <Work />
      <Testimonials />
      <Planes />
      <ContactUs />
      <Research />
      <Footer /> */}
      <Commingsoon/>
    </main>
  );
}
