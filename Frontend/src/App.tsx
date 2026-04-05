import { BrowserRouter, Routes, Route } from "react-router-dom"
import { FaWhatsapp } from "react-icons/fa"

import Home from "./pages/Home"
import OurStory from "./pages/OurStory"
import OurTeam from "./pages/OurTeam"
import Seva from "./pages/Seva"
import Events from "./pages/Events"
import Gallery from "./pages/Gallery"
import Donate from "./pages/Donate"   // NEW IMPORT

export default function App() {

  const phone = "918800903709"

  const message = "Hello, I want to know more about Kaaraj Safal Hoye seva initiatives."

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/seva" element={<Seva />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/donate" element={<Donate />} />  {/* NEW ROUTE */}

      </Routes>


      {/* WHATSAPP FLOATING BUTTON */}

      <a
        href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Chat on WhatsApp"
      >

        <div className="relative flex items-center justify-center">

          <span className="absolute h-14 w-14 rounded-full bg-green-500/30 animate-ping"></span>

          <span className="absolute h-16 w-16 rounded-full bg-green-500/20 blur-md"></span>


          <div className="relative bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-all duration-300 hover:scale-110">

            <FaWhatsapp size={28}/>

          </div>


          <div className="absolute right-16 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">

            <div className="bg-white text-gray-800 text-sm font-medium px-3 py-2 rounded-lg shadow-md whitespace-nowrap border">

              Chat with us

            </div>

          </div>

        </div>

      </a>

    </BrowserRouter>

  )

}