import Navbar from "../components/landing/Navbar";
import "@fontsource-variable/manrope";
import Home from "../components/landing/Home";
import Footer from "../components/landing/Footer";
import Commingsoon from "../components/landing/Commingsoon";
import { Toaster } from "../components/ui/toaster";
export default function Page() {
  return (
    <>
      {/* <Navbar /> */}
      {/* <div id="top" className="agency bg-ink text-paper">
        <Home />
        <Footer />
        <Toaster />
      </div> */}
      <Commingsoon />
    </>
  );
}


