import MainLayout from "../layout/MainLayout"
import { motion } from "framer-motion"



export default function Seva(){



const seva = [

{
title:"Grocery Sewa",
desc:"Through our grocery sewa, we support families facing hardship by providing essential ration supplies. This effort ensures dignity, stability, and hope for those navigating difficult times.",
image:"/images/seva/grocery.jpg"
},

{
title:"Clothes Distribution Drive",
desc:"We distribute clothes to individuals and families in need, helping them face changing seasons with comfort and confidence. Every contribution restores warmth and dignity.",
image:"/images/seva/clothes.jpg"
},

{
title:"Medical Camps",
desc:"Our medical camps provide free checkups, medicines, and healthcare access to underserved communities, ensuring that health never becomes a privilege.",
image:"/images/seva/medical.jpg"
},

{
title:"Community Support",
desc:"We stand beside communities in times of need, offering support, resources, and care. Our mission is to ensure no one feels alone in their struggle.",
image:"/images/seva/community.jpg"
}

]



return(

<MainLayout>



{/* ================= HERO ================= */}

<section className="pt-25 pb-10 bg-gradient-to-b from-[#584d3e] to-white px-6">


<div className="max-w-4xl mx-auto">


<motion.div

initial={{opacity:0, y:40}}
animate={{opacity:1, y:0}}
transition={{duration:0.8}}

className="bg-[#f4f1ea] rounded-3xl px-8 md:px-16 py-12 md:py-16 text-center shadow-sm"

>


{/* SMALL LABEL */}





{/* MAIN HEADING */}


<h1 className="text-4xl md:text-6xl font-semibold text-gray-900 mb-6">

Our Seva

</h1>



{/* DESCRIPTION */}


<p className="text-gray-600 text-lg max-w-2xl mx-auto">

Serving humanity through meaningful action, compassion, and responsibility.

</p>


</motion.div>


</div>


</section>



{/* ================= SEVA BLOCKS ================= */}



<section className="pb-20 md:pb-32">



<div className="max-w-7xl mx-auto px-6 space-y-32">



{seva.map((item,index)=>(



<div key={index}>



<motion.div

initial={{opacity:0,y:60}}
whileInView={{opacity:1,y:0}}

viewport={{once:true}}

className="grid md:grid-cols-2 gap-12 items-center"

>



{/* IMAGE */}



<div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>



<div className="overflow-hidden rounded-3xl">


<motion.img

whileHover={{scale:1.05}}

transition={{duration:0.6}}

src={item.image}

className="w-full h-[400px] object-cover"

/>


</div>


</div>



{/* TEXT */}



<div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>



<h2 className="text-3xl md:text-5xl font-semibold text-gray-900 mb-6">

{item.title}

</h2>



<div className="w-16 h-[2px] bg-yellow-500 mb-6"/>



<p className="text-gray-600 text-lg leading-relaxed">

{item.desc}

</p>



</div>



</motion.div>



</div>



))}



</div>



</section>




{/* ================= IMPACT ================= */}



<section className="py-20 md:py-32 bg-gradient-to-br from-[#f8f4ec] to-[#f1ece3]">


<div className="max-w-6xl mx-auto px-6 text-center">



<h2 className="text-3xl md:text-5xl font-semibold text-gray-900 mb-16">

Our Impact

</h2>



<div className="grid grid-cols-2 md:grid-cols-4 gap-12">



<Impact number="2000+" label="Grocery Kits Distributed"/>

<Impact number="1500+" label="Clothes Distributed"/>

<Impact number="120+" label="Medical Camps"/>

<Impact number="300+" label="Families Supported"/>



</div>



</div>


</section>



</MainLayout>

)

}





function Impact({number,label}){

return(

<div>

<h3 className="text-3xl md:text-5xl font-semibold text-gray-900 mb-3">

{number}

</h3>

<p className="text-gray-600">

{label}

</p>

</div>

)

}