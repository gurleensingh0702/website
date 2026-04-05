import { motion } from "framer-motion"

export default function ImpactCounter(){

const stats = [

{ number:"500+", label:"Children Helped" },
{ number:"2000+", label:"Meals Served" },
{ number:"150+", label:"Volunteers" },
{ number:"50+", label:"Events" }

]

return(

<section className="py-28 bg-[#3F3F6B] text-white relative overflow-hidden">

{/* subtle background glow */}
<div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/5 blur-3xl rounded-full"></div>

<div className="max-w-7xl mx-auto px-6 relative">

{/* Heading */}

<div className="text-center mb-20">

<h2 className="text-4xl md:text-5xl font-bold mb-4">
Our Impact
</h2>

<p className="text-indigo-200 max-w-xl mx-auto text-lg">
Every act of seva creates meaningful change in communities and lives.
</p>

</div>


{/* Stats Grid */}

<div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">

{stats.map((item,index)=>(

<motion.div

key={index}

initial={{ opacity:0, y:60 }}

whileInView={{ opacity:1, y:0 }}

transition={{ duration:0.7, delay:index*0.2 }}

whileHover={{ scale:1.05 }}

viewport={{ once:true }}

className="bg-white/10 backdrop-blur-md rounded-3xl py-12 px-6 border border-white/20 shadow-xl hover:bg-white/15 transition"

>

<h3 className="text-5xl md:text-6xl font-bold text-white mb-3">

{item.number}

</h3>

<p className="text-indigo-200 tracking-wide text-lg">

{item.label}

</p>

</motion.div>

))}

</div>

</div>

</section>

)

}