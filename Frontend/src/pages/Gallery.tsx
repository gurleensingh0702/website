import MainLayout from "../layout/MainLayout"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"



interface ImageType{

src:string
category:string
title:string

}



export default function Gallery(){



const images:ImageType[]=[


{src:"/images/gallery/medical1.jpg",category:"Medical Camps",title:"Medical Camp"},
{src:"/images/gallery/medical2.jpg",category:"Medical Camps",title:"Medical Camp"},

{src:"/images/gallery/nagar1.jpg",category:"Nagar Kirtan",title:"Nagar Kirtan"},
{src:"/images/gallery/nagar2.jpg",category:"Nagar Kirtan",title:"Nagar Kirtan"},

{src:"/images/gallery/langar1.jpg",category:"Langar Seva",title:"Langar Seva"},
{src:"/images/gallery/langar2.jpg",category:"Langar Seva",title:"Langar Seva"},

{src:"/images/gallery/community1.jpg",category:"Community",title:"Community"},
{src:"/images/gallery/community2.jpg",category:"Community",title:"Community"},


]



const categories=["All",...new Set(images.map(i=>i.category))]



const [active,setActive]=useState("All")

const [selected,setSelected]=useState<number | null>(null)



const filtered=active==="All"?images:images.filter(i=>i.category===active)



return(

<MainLayout>



{/* ================= HERO ================= */}



<section className="pt-32 pb-20 bg-gradient-to-b from-[#584d3e] to-white">


<div className="max-w-4xl mx-auto px-6">


<div className="bg-[#f4f1ea] rounded-3xl py-14 text-center">


<h1 className="text-5xl font-semibold">

Seva Archive

</h1>


</div>


</div>


</section>




{/* ================= FILTER ================= */}



<div className="max-w-7xl mx-auto px-6 mb-12">


<div className="flex flex-wrap gap-4 justify-center">


{categories.map(cat=>(


<button

key={cat}

onClick={()=>setActive(cat)}

className={`px-6 py-2 rounded-full transition


${active===cat

?"bg-yellow-500 text-white"

:"bg-gray-100 hover:bg-gray-200"

}

`}


>

{cat}

</button>


))}


</div>


</div>




{/* ================= MASONRY ================= */}



<div className="max-w-7xl mx-auto px-6 columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6 pb-32">



{filtered.map((img,index)=>(


<motion.img

key={index}

src={img.src}

initial={{opacity:0}}

animate={{opacity:1}}

whileHover={{scale:1.03}}

className="rounded-2xl cursor-pointer shadow-md"

onClick={()=>setSelected(index)}

/>


))}



</div>




{/* ================= LIGHTBOX ================= */}



<AnimatePresence>


{selected!==null && (


<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

exit={{opacity:0}}

className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"

onClick={()=>setSelected(null)}

>



<motion.img

initial={{scale:0.8}}

animate={{scale:1}}

exit={{scale:0.8}}

src={filtered[selected].src}

className="max-h-[90%] max-w-[90%] rounded-2xl"

/>



{/* COUNTER */}


<div className="absolute bottom-6 text-white">

{selected+1} / {filtered.length}

</div>


</motion.div>


)}


</AnimatePresence>



</MainLayout>

)

}