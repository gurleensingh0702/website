import { motion } from "framer-motion"
import { FaFacebookF, FaInstagram, FaYoutube, FaHeart } from "react-icons/fa"
import { Link } from "react-router-dom"

export default function Footer() {

const iconAnim = {

whileHover: { scale: 1.2, y: -3 },

whileTap: { scale: 0.9 }

}


// Scroll to top function
const scrollTop = () => {
window.scrollTo({
top: 0,
behavior: "smooth"
})
}


// Social Links
const socialLinks = {

facebook: "https://www.facebook.com/share/16rjkLU25f/",

instagram: "https://www.instagram.com/kaarajsafalhoye/",

youtube: "https://youtube.com/@kaarajsafalhoye?si=W8GwoDODDI-UnRA_"

}


return (
<footer className="bg-[#0A1426] text-white pt-16 pb-8">

<div className="max-w-7xl mx-auto px-6">

{/* TOP SECTION */}

<div className="grid md:grid-cols-4 gap-10 mb-12">


{/* LOGO + ABOUT */}

<div>

<div className="flex items-center gap-3 mb-4">

<img src="/images/logo.png" className="h-12" />

<h2 className="text-xl font-bold">

Kaaraj Safal Hoye

</h2>

</div>

<p className="text-gray-300 text-sm leading-relaxed">

Dedicated to serving humanity through education,
healthcare, and community support. Together,
we create hope and transform lives.

</p>

</div>



{/* QUICK LINKS */}

<div>

<h3 className="font-bold mb-4">

Quick Links

</h3>

<ul className="space-y-2 text-gray-300">


<li>

<Link to="/" onClick={scrollTop} className="hover:text-white transition">

Home

</Link>

</li>


<li>

<Link to="/seva" onClick={scrollTop} className="hover:text-white transition">

Seva

</Link>

</li>


<li>

<Link to="/events" onClick={scrollTop} className="hover:text-white transition">

Events

</Link>

</li>


<li>

<Link to="/gallery" onClick={scrollTop} className="hover:text-white transition">

Gallery

</Link>

</li>


</ul>

</div>



{/* CONTACT */}

<div>

<h3 className="font-bold mb-4">

Contact

</h3>

<ul className="space-y-2 text-gray-300 text-sm">

<li>

📍 124 A, Pocket E, Dilshad Garden, Near Hansraj Public School, Delhi

</li>

<li>

📞 +91 8800903709

</li>

<li>

✉️ kaarajsafalhoye@gmail.com

</li>

</ul>

</div>



{/* SOCIAL */}

<div>

<h3 className="font-bold mb-4">

Follow Us

</h3>

<div className="flex gap-4">


<a href={socialLinks.facebook} target="_blank">

<motion.div {...iconAnim}

className="bg-white/10 p-3 rounded-full cursor-pointer hover:bg-white/20">

<FaFacebookF />

</motion.div>

</a>


<a href={socialLinks.instagram} target="_blank">

<motion.div {...iconAnim}

className="bg-white/10 p-3 rounded-full cursor-pointer hover:bg-white/20">

<FaInstagram />

</motion.div>

</a>


<a href={socialLinks.youtube} target="_blank">

<motion.div {...iconAnim}

className="bg-white/10 p-3 rounded-full cursor-pointer hover:bg-white/20">

<FaYoutube />

</motion.div>

</a>


</div>

</div>

</div>



{/* DIVIDER */}

<div className="border-t border-white/20 pt-6">


{/* BOTTOM */}

<div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">


<p>

© 2026 Kaaraj Safal Hoye. All rights reserved.

</p>


<p className="flex items-center gap-2 mt-3 md:mt-0">

Made with

<FaHeart className="text-red-500" />

for Humanity

</p>


</div>

</div>

</div>

</footer>

)

}