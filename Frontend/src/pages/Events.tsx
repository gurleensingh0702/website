import MainLayout from "../layout/MainLayout"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

interface EventType {
category: string
color: string
title: string
desc: string
date: string
time: string
location: string
image: string
details: string
registrationLink: string
}

export default function Events(){

const events: EventType[] = [

{
category:"Health Camp",
color:"bg-green-500",

title:"Monthly Health Check Camp",

desc:"Free medical checkups, basic health screenings, and medicine distribution.",

date:"Saturday, March 7, 2026",

time:"10:00 AM",

location:"Community Center, Gurgaon",

image:"/images/event1.jpg",

details:
"This health camp provides free consultation with qualified doctors, medicine distribution, and health awareness support for the community.",

registrationLink:"#"
},

{
category:"Education",
color:"bg-blue-500",

title:"Education Material Distribution",

desc:"Distribution of books, stationery, and school supplies.",

date:"Saturday, March 14, 2026",

time:"10:00 AM",

location:"Government School, Delhi",

image:"/images/event2.jpg",

details:
"Providing educational kits, mentorship, and support to students to empower their future.",

registrationLink:"#"
},

{
category:"Langar Seva",
color:"bg-orange-500",

title:"Langar Seva",

desc:"Serving free meals with love and dignity.",

date:"Saturday, March 21, 2026",

time:"1:00 PM",

location:"Gurudwara Sahib, Punjab",

image:"/images/event3.jpg",

details:
"Preparation and distribution of fresh meals to ensure no one sleeps hungry.",

registrationLink:"#"
}

]

const [selected,setSelected] = useState<EventType | null>(null)



return(

<MainLayout>


{/* ================= HEADING ================= */}

<section className="pt-32 pb-16 bg-gradient-to-b from-[#584d3e] to-white">

<div className="max-w-4xl mx-auto px-6">

<div className="bg-[#f4f1ea] rounded-3xl py-14 text-center">


<h1 className="text-5xl font-semibold text-gray-900">

Upcoming Events

</h1>

</div>

</div>

</section>




{/* ================= EVENT CARDS ================= */}

<section className="pb-24">

<div className="max-w-7xl mx-auto px-6">

<div className="grid md:grid-cols-3 gap-10">


{events.map((event,index)=>(


<motion.div

key={index}

initial={{opacity:0,y:50}}

whileInView={{opacity:1,y:0}}

whileHover={{y:-12, scale:1.02}}

transition={{duration:0.4}}

className="bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer"

>



{/* IMAGE */}


<div className="relative">

<img

src={event.image}

className="h-56 w-full object-cover"

/>

<div className={`absolute top-4 right-4 text-white px-4 py-1 rounded-full text-sm ${event.color}`}>

{event.category}

</div>

</div>




{/* CONTENT */}


<div className="p-6">


<h3 className="text-2xl font-semibold mb-3 text-gray-900">

{event.title}

</h3>


<p className="text-gray-600 mb-6">

{event.desc}

</p>




{/* DETAILS */}


<div className="space-y-3 text-gray-600 text-sm">


<div className="flex items-center gap-3">

<span className="text-red-500">📅</span>

<span>{event.date}</span>

</div>



<div className="flex items-center gap-3">

<span className="text-red-500">🕒</span>

<span>{event.time}</span>

</div>



<div className="flex items-center gap-3">

<span className="text-red-500">📍</span>

<span>{event.location}</span>

</div>


</div>




{/* BUTTON */}


<button

onClick={()=>setSelected(event)}

className="mt-8 w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-full hover:scale-105 transition font-medium shadow-lg"

>

Learn More

</button>


</div>


</motion.div>


))}


</div>

</div>

</section>




{/* ================= POPUP ================= */}

<AnimatePresence>


{selected && (


<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

exit={{opacity:0}}

className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6"

onClick={()=>setSelected(null)}

>



<motion.div

initial={{scale:0.8}}

animate={{scale:1}}

exit={{scale:0.8}}

onClick={(e)=>e.stopPropagation()}

className="bg-white rounded-3xl max-w-xl w-full overflow-hidden"

>


<img

src={selected.image}

className="h-64 w-full object-cover"

/>



<div className="p-6">


<h2 className="text-3xl font-semibold mb-2 text-gray-900">

{selected.title}

</h2>



<div className="space-y-2 text-gray-600 text-sm mb-4">

<p>📅 {selected.date}</p>

<p>🕒 {selected.time}</p>

<p>📍 {selected.location}</p>

</div>



<p className="text-gray-700 mb-6">

{selected.details}

</p>



<a

href={selected.registrationLink}

target="_blank"

className="block text-center w-full bg-gradient-to-r from-yellow-500 to-yellow-400 text-white py-3 rounded-full hover:scale-105 transition font-medium shadow-lg"

>

Register / Get Information

</a>


</div>


</motion.div>


</motion.div>


)}


</AnimatePresence>



</MainLayout>

)

}