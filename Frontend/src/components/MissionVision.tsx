import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaHeart, FaGraduationCap, FaHandsHelping, FaLeaf } from "react-icons/fa"

export default function MissionVisionPremium(){

const [active,setActive] = useState("mission")

const missionPoints = [

{
icon:<FaHeart/>,
title:"Serve With Compassion",
desc:"We exist to serve humanity with pure intention, ensuring that every individual in need receives care, dignity, and emotional support. Our seva is driven not by obligation, but by love."
},

{
icon:<FaGraduationCap/>,
title:"Empower Through Education",
desc:"We believe education is the foundation of freedom. We support students with financial aid, mentorship, and resources so they can build independent and meaningful lives."
},

{
icon:<FaHandsHelping/>,
title:"Support Families in Need",
desc:"From ration distribution to emergency aid, we stand beside families during their hardest times, ensuring no one feels abandoned or helpless."
},

{
icon:<FaLeaf/>,
title:"Build Self-Reliant Communities",
desc:"Our mission is not just to help temporarily, but to create sustainable change where individuals grow into confident, capable contributors to society."
}

]

return(

<section className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50">

<div className="max-w-7xl mx-auto px-6">

{/* HEADING */}

<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:1}}
className="text-center mb-16"
>

<h2 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">
Our Purpose & Direction
</h2>

<p className="text-gray-600 text-lg max-w-2xl mx-auto">
Guided by seva, driven by compassion, and committed to building a better future for humanity.
</p>

</motion.div>



{/* TAB BUTTONS */}

<div className="flex justify-center mb-16">

<div className="bg-blue-100 p-2 rounded-full flex gap-2">

<button
onClick={()=>setActive("mission")}
className={`px-8 py-3 rounded-full font-semibold transition

${active==="mission"
?"bg-blue-900 text-white"
:"text-blue-900"
}
`}
>

Mission

</button>


<button
onClick={()=>setActive("vision")}
className={`px-8 py-3 rounded-full font-semibold transition

${active==="vision"
?"bg-blue-900 text-white"
:"text-blue-900"
}
`}
>

Vision

</button>


</div>

</div>



{/* CONTENT */}

<AnimatePresence mode="wait">


{active==="mission" && (

<motion.div
key="mission"
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
exit={{opacity:0,y:-40}}
className="grid md:grid-cols-2 gap-16 items-center"
>


{/* LEFT */}

<div>

<h3 className="text-3xl font-bold text-blue-900 mb-6">
Our Mission
</h3>

<p className="text-gray-600 mb-10 leading-relaxed">

Kaaraj Safal Hoye was founded with the belief that true success lies in uplifting others.

Our mission is to serve selflessly, empower individuals, and create opportunities for those who need them most.

We aim to transform lives through education, healthcare, and humanitarian support, ensuring every person we touch moves closer to dignity, independence, and hope.

</p>


<div className="space-y-6">

{missionPoints.map((point,index)=>(

<motion.div
key={index}
initial={{opacity:0,x:-40}}
whileInView={{opacity:1,x:0}}
transition={{delay:index*0.2}}
className="flex gap-4"
>

<div className="text-blue-900 text-xl mt-1">
{point.icon}
</div>

<div>

<h4 className="font-semibold text-blue-900">
{point.title}
</h4>

<p className="text-gray-600 text-sm">
{point.desc}
</p>

</div>

</motion.div>

))}

</div>

</div>



{/* IMAGE */}

<motion.img
src="/images/mission.jpg"
initial={{opacity:0,x:100}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
className="rounded-3xl shadow-2xl"
/>

</motion.div>

)}



{/* VISION */}

{active==="vision" && (

<motion.div
key="vision"
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
exit={{opacity:0,y:-40}}
className="grid md:grid-cols-2 gap-16 items-center"
>

<motion.img
src="/images/vision.jpg"
initial={{opacity:0,x:-100}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
className="rounded-3xl shadow-2xl"
/>


<div>

<h3 className="text-3xl font-bold text-blue-900 mb-6">
Our Vision
</h3>

<p className="text-gray-600 leading-relaxed mb-6">

We envision a world where seva becomes a way of life, where every individual has access to education, healthcare, and opportunity.

Our vision is to build a society rooted in compassion, equality, and empowerment.

</p>

<p className="text-gray-600 leading-relaxed">

We strive to inspire others to join this journey of service, creating a ripple effect that transforms communities and future generations.

</p>

</div>

</motion.div>

)}

</AnimatePresence>

</div>

</section>

)
}