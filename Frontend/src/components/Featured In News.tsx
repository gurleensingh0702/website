import { motion } from "framer-motion"

export default function CommunityRecognition() {

return (

<section className="py-20 bg-white">

<div className="max-w-7xl mx-auto px-6">

{/* Header */}

<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
viewport={{once:true}}
className="text-center mb-24"
>


<h2 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6">
Featured In The News
</h2>

<p className="text-gray-600 max-w-2xl mx-auto text-lg">
Our efforts in serving the community have been recognized and highlighted
by local newspapers. These moments encourage us to continue working toward
a more compassionate society.
</p>

<div className="w-24 h-[2px] bg-red-600 mx-auto mt-8"></div>

</motion.div>



{/* Images */}

<div className="grid md:grid-cols-2 gap-16 items-center">

<motion.img
src="/images/news1.jpg"
initial={{opacity:0,x:-40}}
whileInView={{opacity:1,x:0}}
transition={{duration:0.8}}
viewport={{once:true}}
className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
/>


<motion.img
src="/images/news2.jpg"
initial={{opacity:0,x:40}}
whileInView={{opacity:1,x:0}}
transition={{duration:0.8}}
viewport={{once:true}}
className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
/>

</div>

</div>

</section>

)
}