import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaHeart, FaChevronDown } from "react-icons/fa"
import { Link, useLocation } from "react-router-dom"

export default function Navbar() {

const [scrolled, setScrolled] = useState(false)
const [open, setOpen] = useState(false)

const [whoOpen, setWhoOpen] = useState(false)
const [whatOpen, setWhatOpen] = useState(false)

const location = useLocation()
const isHome = location.pathname === "/"

useEffect(() => {

const handleScroll = () => {
setScrolled(window.scrollY > 80)
}

window.addEventListener("scroll", handleScroll)

return () => window.removeEventListener("scroll", handleScroll)

}, [])

return (

<>

<header
className={`fixed top-0 w-full z-50 transition-all duration-500 

${
isHome
? (scrolled ? "bg-white shadow-md" : "bg-transparent")
: "bg-white shadow-md"
}
`}
>

<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

{/* LOGO */}

<a href="/">

<motion.div
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
className="flex items-center gap-3 cursor-pointer"
>

<img src="/images/logo.png" className="h-10 lg:h-12" alt="logo"/>

<span
className={`font-bold text-xl lg:text-2xl transition-all duration-500 

${
isHome
? (scrolled ? "text-blue-900" : "text-white")
: "text-blue-900"
}
`}
>

Kaaraj Safal Hoye

</span>

</motion.div>

</a>


{/* DESKTOP MENU */}

<nav
className={`hidden md:flex items-center gap-8 font-bold transition-all duration-500 

${
isHome
? (scrolled ? "text-blue-900" : "text-white")
: "text-blue-900"
}
`}
>

{/* WHO WE ARE */}

<div
className="relative"
onMouseEnter={() => setWhoOpen(true)}
onMouseLeave={() => setWhoOpen(false)}
>

<motion.div
whileHover={{ scale: 1.08 }}
className="cursor-pointer flex items-center gap-2"
>

Who We Are <FaChevronDown size={12}/>

</motion.div>

<AnimatePresence>

{whoOpen && (

<motion.div
initial={{ opacity: 0, y: 10 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: 10 }}
className="absolute top-8 left-0 bg-white text-blue-900 shadow-xl rounded-xl p-4 w-56"
>

<p className="text-sm text-gray-500 mb-3">
A registered society dedicated to transforming lives.
</p>

<Link to="/our-story">
<p className="hover:text-red-600 mb-2 cursor-pointer">
Our Story
</p>
</Link>

<Link to="/our-team">
<p className="hover:text-red-600 cursor-pointer">
Our Team
</p>
</Link>

</motion.div>

)}

</AnimatePresence>

</div>


{/* WHAT WE DO */}

<div
className="relative"
onMouseEnter={() => setWhatOpen(true)}
onMouseLeave={() => setWhatOpen(false)}
>

<motion.div
whileHover={{ scale: 1.08 }}
className="cursor-pointer flex items-center gap-2"
>

What We Do <FaChevronDown size={12}/>

</motion.div>

<AnimatePresence>

{whatOpen && (

<motion.div
initial={{ opacity: 0, y: 10 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: 10 }}
className="absolute top-8 left-0 bg-white text-blue-900 shadow-xl rounded-xl p-4 w-56"
>

<Link to="/seva">
<p className="hover:text-red-600 mb-2 cursor-pointer">
Our Seva
</p>
</Link>

<Link to="/events">
<p className="hover:text-red-600 cursor-pointer">
Events
</p>
</Link>

</motion.div>

)}

</AnimatePresence>

</div>

{/* GALLERY */}

<Link to="/gallery">

<motion.span
whileHover={{ scale: 1.08 }}
whileTap={{ scale: 0.95 }}
className="inline-block cursor-pointer"
>

Gallery

</motion.span>

</Link>


{/* DONATE */}

<Link to="/donate">

<motion.button
whileHover={{ scale: 1.08 }}
whileTap={{ scale: 0.95 }}
className="flex items-center gap-2 px-6 py-2 rounded-full bg-red-600 text-white hover:bg-red-700"
>

<FaHeart />
Donate

</motion.button>

</Link>

</nav>


{/* MOBILE BUTTON */}

<button
onClick={() => setOpen(!open)}
className="md:hidden"
>

<div className="space-y-2">

<motion.span
animate={open ? { rotate: 45, y: 8 } : {}}
className={`block w-6 h-0.5 
${isHome ? (scrolled ? "bg-blue-900" : "bg-white") : "bg-blue-900"}
`}
/>

<motion.span
animate={open ? { opacity: 0 } : {}}
className={`block w-6 h-0.5 
${isHome ? (scrolled ? "bg-blue-900" : "bg-white") : "bg-blue-900"}
`}
/>

<motion.span
animate={open ? { rotate: -45, y: -8 } : {}}
className={`block w-6 h-0.5 
${isHome ? (scrolled ? "bg-blue-900" : "bg-white") : "bg-blue-900"}
`}
/>

</div>

</button>

</div>

</header>


{/* MOBILE MENU */}

<AnimatePresence>

{open && (

<motion.div
initial={{ opacity: 0, y: -10 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: -10 }}
className="md:hidden bg-white shadow-lg fixed top-[72px] left-0 w-full z-40"
>

<div className="flex flex-col text-blue-900 font-semibold">

{/* WHO WE ARE */}

<div
className="flex justify-between items-center px-6 py-4 border-b cursor-pointer"
onClick={()=>setWhoOpen(!whoOpen)}
>

<span>Who We Are</span>
<FaChevronDown
className={`transition-transform ${whoOpen ? "rotate-180" : ""}`}
/>

</div>

{whoOpen && (

<div className="flex flex-col px-8 py-3 gap-3 text-sm bg-gray-50">

<Link to="/our-story" onClick={()=>setOpen(false)}>
Our Story
</Link>

<Link to="/our-team" onClick={()=>setOpen(false)}>
Our Team
</Link>

</div>

)}


{/* WHAT WE DO */}

<div
className="flex justify-between items-center px-6 py-4 border-b cursor-pointer"
onClick={()=>setWhatOpen(!whatOpen)}
>

<span>What We Do</span>
<FaChevronDown
className={`transition-transform ${whatOpen ? "rotate-180" : ""}`}
/>

</div>

{whatOpen && (

<div className="flex flex-col px-8 py-3 gap-3 text-sm bg-gray-50">

<Link to="/seva" onClick={()=>setOpen(false)}>
Our Seva
</Link>

<Link to="/events" onClick={()=>setOpen(false)}>
Events
</Link>

</div>

)}


{/* GALLERY */}

<Link to="/gallery" onClick={()=>setOpen(false)}>

<div className="px-6 py-4 border-b">
Gallery
</div>

</Link>

</div>

</motion.div>

)}

</AnimatePresence>

</>

)

}