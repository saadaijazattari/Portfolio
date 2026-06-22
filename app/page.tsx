import Image from "next/image";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Projects from "./components/Projects";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Home() {
  return (
    /* 1. Main Container: Poori screen ko kaala (Pure Black) rakhega */
    <main className="relative min-h-screen w-full  overflow-x-hidden selection:bg-cyan-500/30">
      
      {/* 2. Grid Layer: Ye Tailwind ki 'linear-gradient' utility use karke bareek blocks banayega */}
      <div className="fixed inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* 3. Ambient Glow: Peeche halki si purple chamak (optional but looks pro) */}
      <div className="fixed left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px] z-0"></div>

      {/* 4. Asli Content: Jo grid ke upar nazar aayega */}
      <div className="z-10 relative ">

      <Navbar/>
      <Hero/>
      <About/>
      <Projects/>
      <Contact/>
      <Footer/>

      </div>
    </main>
  );
}
