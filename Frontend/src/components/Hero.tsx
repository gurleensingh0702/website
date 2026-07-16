import { motion } from "framer-motion"
import { Link } from "react-router-dom"

export default function Hero() {

return (

<>


{/* ================= HERO SECTION ================= */}

<motion.section

initial={{ opacity: 0, scale: 1.1 }}

animate={{ opacity: 1, scale: 1 }}

transition={{ duration: 1.2 }}

className="relative h-screen w-full overflow-hidden"

>


{/* ===== BACKGROUND with CINEMATIC ZOOM ===== */}

<motion.div

animate={{ scale: [1, 1.12, 1] }}

transition={{

duration: 20,

repeat: Infinity,

ease: "easeInOut"

}}

className="absolute inset-0"

>


<div

className="absolute inset-0 bg-cover bg-center"

style={{

backgroundImage: "url('/images/hero1.jpg')"

}}

/>


<div className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />


</motion.div>



{/* ===== CONTENT ===== */}

<div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-6">


<motion.img

initial={{ opacity: 0, scale: 0.5 }}

animate={{ opacity: 1, scale: 1 }}

transition={{ delay: 0.5 }}

src="/images/logo.png"

className="h-24 md:h-32 mb-2"

/>



<motion.h2

initial={{ opacity: 0, y: 40 }}

animate={{ opacity: 1, y: 0 }}

transition={{ delay: 0.8 }}

className="

text-3xl md:text-5xl lg:text-6xl

font-extrabold

leading-[1.2] py-2

bg-gradient-to-r from-yellow-400 to-yellow-600

bg-clip-text text-transparent

mb-1

"

>

Kaaraj Safal Hoye

</motion.h2>



<motion.h1

initial={{ opacity: 0, y: 40 }}

animate={{ opacity: 1, y: 0 }}

transition={{ delay: 1 }}

className="

text-4xl md:text-6xl lg:text-7xl

font-extrabold

text-white

"

>

Serving Humanity


<span className="block text-red-500">

With Love & Sewa

</span>


</motion.h1>



<motion.p

initial={{ opacity: 0 }}

animate={{ opacity: 1 }}

transition={{ delay: 1.3 }}

className="mt-8 text-white text-lg max-w-2xl"

>

Together we serve society through Langar Sewa,

Medical Camps and Education Support.

</motion.p>



<motion.div

initial={{ opacity: 0, y: 40 }}

animate={{ opacity: 1, y: 0 }}

transition={{ delay: 1.6 }}

className="flex gap-6 mt-6 flex-wrap justify-center"

>


<Link to="/donate">

<motion.button

whileHover={{ scale: 1.1 }}

whileTap={{ scale: 0.95 }}

className="

px-10 py-4

bg-red-600

hover:bg-red-700

text-white

font-bold

rounded-full

text-lg

shadow-2xl

"

>

Donate Now

</motion.button>

</Link>



<Link to="/our-story">

<motion.button

whileHover={{ scale: 1.1 }}

whileTap={{ scale: 0.95 }}

className="

px-10 py-4

border-2 border-white

text-white

font-bold

rounded-full

text-lg

hover:bg-white hover:text-black

transition

"

>

Our Story

</motion.button>

</Link>


</motion.div>


</div>


</motion.section>


</>

)

}