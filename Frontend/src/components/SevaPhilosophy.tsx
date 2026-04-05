import { motion } from "framer-motion"

export default function FeaturedMedicalCamp(){

return(

<section className="pt-[56px] pb-[48px] bg-gradient-to-b from-white to-blue-50">


<div className="max-w-7xl mx-auto px-6">


{/* HEADING */}

<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
className="text-center mb-[32px]"
>

<p className="text-blue-600 font-semibold mb-3">

Signature Seva

</p>

<h2 className="text-4xl md:text-6xl font-bold text-blue-900 mb-4">

Medical Camp Initiative

</h2>

<p className="text-gray-600">

Real care. Real impact. Real seva.

</p>

</motion.div>



{/* MAIN IMAGE */}

<motion.img

initial={{opacity:0,scale:0.95}}
whileInView={{opacity:1,scale:1}}

src="/images/medical/camp1.jpg"

className="

w-full
h-[400px] md:h-[500px]
object-cover
rounded-3xl
shadow-2xl
mb-6

"

/>



{/* SMALL IMAGES */}

<div className="grid grid-cols-3 gap-4 mb-8">

<img
src="/images/medical/camp2.jpg"
className="rounded-xl h-[120px] md:h-[180px] object-cover w-full"
/>

<img
src="/images/medical/camp3.jpg"
className="rounded-xl h-[120px] md:h-[180px] object-cover w-full"
/>

<img
src="/images/medical/camp1.jpg"
className="rounded-xl h-[120px] md:h-[180px] object-cover w-full"
/>

</div>



{/* TEXT */}

<div className="max-w-2xl">

<h3 className="text-2xl font-bold text-blue-900 mb-3">

Serving Communities With Care

</h3>

<p className="text-gray-600 mb-6">

Our medical camps provide free checkups, medicines, and healthcare support
to underserved communities.

Through the dedication of volunteers and doctors,
we ensure every individual receives dignity and care.

</p>

<button className="bg-blue-900 text-white px-6 py-3 rounded-full hover:scale-105 transition">

View All Medical Camps

</button>

</div>


</div>


</section>

)

}