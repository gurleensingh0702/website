import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"

export default function InitiativesPremium() {

const initiatives = [

{
title:"Healthcare Seva",
tag:"20+ Medical Camps",
desc:"Providing free health checkups, medicines, and life-saving care to families in need.",
image:"/images/health.jpg"
},

{
title:"Education Support",
tag:"Building Futures",
desc:"Supporting students with sponsorship, books, and mentorship programs.",
image:"/images/edu.jpg"
},

{
title:"Food & Ration Seva",
tag:"Serving Humanity",
desc:"Monthly ration distribution ensuring no family sleeps hungry.",
image:"/images/food.jpg"
}

]


const [index,setIndex] = useState(0)
const [paused,setPaused] = useState(false)

const ref = useRef(null)
const inView = useInView(ref,{ amount:0.6 })


/* TOUCH STATES */

const touchStartX = useRef(0)
const touchEndX = useRef(0)



/* AUTO SLIDE */

useEffect(()=>{

if(!inView || paused) return

const interval = setInterval(()=>{

setIndex(prev =>
prev===initiatives.length-1 ? 0 : prev+1
)

},4000)

return ()=>clearInterval(interval)

},[inView, paused])



/* BUTTON NAV */

const next = ()=>{

setIndex(prev =>
prev===initiatives.length-1 ? 0 : prev+1
)

}

const prev = ()=>{

setIndex(prev =>
prev===0 ? initiatives.length-1 : prev-1
)

}



/* TOUCH EVENTS */

const handleTouchStart = (e:any)=>{

touchStartX.current = e.changedTouches[0].screenX

}

const handleTouchEnd = (e:any)=>{

touchEndX.current = e.changedTouches[0].screenX

handleSwipe()

}

const handleSwipe = ()=>{

const distance = touchStartX.current - touchEndX.current

if(distance > 50){

next()

}

if(distance < -50){

prev()

}

}



return(

<section
ref={ref}
className="relative pt-[56px] pb-[48px] bg-white bg-cover bg-center overflow-hidden"
>


{/* HEADING */}

<div className="text-center mb-[32px]">

<motion.h2
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:1}}
className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6"
>

Our Core Initiatives

</motion.h2>

<motion.p
initial={{opacity:0}}
whileInView={{opacity:1}}
transition={{delay:0.3}}
className="text-gray-500 text-base sm:text-lg"
>

Every act of sewa tells a story of hope

</motion.p>

</div>



{/* SLIDER */}

<div

className="relative max-w-6xl mx-auto h-[420px] sm:h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"

onMouseEnter={()=>setPaused(true)}
onMouseLeave={()=>setPaused(false)}

onTouchStart={handleTouchStart}
onTouchEnd={handleTouchEnd}

>


{/* LEFT */}

<motion.img

key={"left"+index}

src={initiatives[index===0?initiatives.length-1:index-1].image}

initial={{opacity:0,x:-300,scale:0.7}}

animate={{opacity:0.4,x:-180,scale:0.8}}

className="absolute
w-[140px] h-[200px]
sm:w-[180px] sm:h-[260px]
md:w-[240px] md:h-[340px]
lg:w-[300px] lg:h-[450px]
object-cover rounded-3xl shadow-xl"

/>



{/* CENTER */}

<AnimatePresence mode="wait">

<motion.div

key={index}

initial={{x:300,opacity:0,scale:0.9}}

animate={{x:0,opacity:1,scale:1}}

exit={{x:-300,opacity:0,scale:0.9}}

transition={{duration:0.8}}

className="absolute
w-[220px]
sm:w-[260px]
md:w-[320px]
lg:w-[400px]
z-10"

>


<div className="relative rounded-3xl overflow-hidden shadow-2xl">

<img

src={initiatives[index].image}

className="w-full
h-[280px]
sm:h-[340px]
md:h-[420px]
lg:h-[550px]
object-cover"

/>

<div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"/>

<div className="absolute bottom-0 p-4 sm:p-6 md:p-8 text-white">

<p className="text-xs sm:text-sm opacity-80 mb-2">

{initiatives[index].tag}

</p>

<h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">

{initiatives[index].title}

</h3>

<p className="text-xs sm:text-sm opacity-90">

{initiatives[index].desc}

</p>

</div>

</div>

</motion.div>

</AnimatePresence>



{/* RIGHT */}

<motion.img

key={"right"+index}

src={initiatives[index===initiatives.length-1?0:index+1].image}

initial={{opacity:0,x:300,scale:0.7}}

animate={{opacity:0.4,x:180,scale:0.8}}

className="absolute
w-[140px] h-[200px]
sm:w-[180px] sm:h-[260px]
md:w-[240px] md:h-[340px]
lg:w-[300px] lg:h-[450px]
object-cover rounded-3xl shadow-xl"

/>


</div>



{/* BUTTONS */}

<div className="flex justify-center gap-6 mt-16">

<button onClick={prev}
className="bg-blue-900 text-white px-5 py-2 sm:px-6 sm:py-3 rounded-full">

←

</button>

<button onClick={next}
className="bg-blue-900 text-white px-5 py-2 sm:px-6 sm:py-3 rounded-full">

→

</button>

</div>


</section>

)

}