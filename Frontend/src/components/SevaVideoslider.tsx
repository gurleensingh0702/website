import { motion } from "framer-motion"
import { useRef } from "react"

export default function SevaVideoSlider() {

const videos = [
"/videos/sewa1.mp4",
"/videos/sewa2.mp4",
"/videos/sewa3.mp4"
]

const videoRefs = useRef([])

const handlePlay = (index) => {

videoRefs.current.forEach((video,i)=>{
if(video && i !== index){
video.pause()
}
})

}


const handleScrollPause = () => {

videoRefs.current.forEach((video)=>{
if(video){
const rect = video.getBoundingClientRect()

if(rect.top > window.innerHeight || rect.bottom < 0){
video.pause()
}
}
})

}


window.addEventListener("scroll", handleScrollPause)

return (

<section className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">

<div className="max-w-7xl mx-auto px-6">


{/* HEADER */}

<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
viewport={{once:true}}
className="text-center mb-20"
>

<h2 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6">
Moments of Seva
</h2>

<div className="w-24 h-[2px] bg-red-600 mx-auto mb-6"></div>

<p className="text-gray-600 max-w-2xl mx-auto text-lg">
A glimpse into the meaningful moments of compassion, service,
and unity that define our journey of helping communities.
</p>

</motion.div>


{/* REEL STYLE VIDEOS */}

<div className="grid md:grid-cols-3 gap-10 justify-items-center">

{videos.map((video,index)=>(

<motion.div
key={index}
initial={{opacity:0,y:50}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.7, delay:index * 0.2}}
viewport={{once:true}}
whileHover={{y:-10}}
className="relative"
>

<div className="overflow-hidden rounded-[28px] shadow-2xl">

<video
ref={(el)=> videoRefs.current[index] = el}
src={video}
controls
playsInline
onPlay={()=>handlePlay(index)}
className="w-[280px] h-[500px] object-contain bg-black"
/>

</div>

<div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-[28px] pointer-events-none"></div>

</motion.div>

))}

</div>


<motion.p
initial={{opacity:0}}
whileInView={{opacity:1}}
transition={{delay:0.4}}
viewport={{once:true}}
className="text-center text-gray-500 mt-12 text-lg"
>

Moments captured from our community service initiatives and volunteer efforts.

</motion.p>

</div>

</section>

)
}