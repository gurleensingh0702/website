import MainLayout from "../layout/MainLayout"
import { motion } from "framer-motion"



export default function OurTeam(){



const founders = [

{
name:"Sr. Khem singh lamba",
role:"President",
image:"/images/team/member1.jpg"

},

{
name:"Ashwani Chopra",
role:"Vice President",
image:"/images/team/member2.jpg"
},

{
name:"Adv Manmeet Singh Gulati",
role:"Legal Advisor",
image:"/images/team/member3.jpg"
},

{
name:"Dr Rahul Prabhakar",
role:"Joint Secretary",
image:"/images/team/member4.jpg"
},

{
name:"Jaspreet Singh Lamba",
role:"Coordinator",
image:"/images/team/member5.jpg"
},

{
name:"Gurleen Singh",
role:"Communication Member",
image:"/images/team/member6.jpg"
},

{
name:"Member Name",
role:"Core Member",
image:"/images/team/member7.jpg"
}

]



return(

<MainLayout>

    
 {/* ================= HEADING ================= */}

<section className="pt-25 pb-1 bg-gradient-to-b from-[#584d3e] to-white">

<div className="max-w-4xl mx-auto px-6">

<div className="bg-[#f4f1ea] rounded-3xl py-14 text-center">


<h1 className="text-5xl font-semibold text-gray-900">

Our Team

</h1>

</div>

</div>

</section>



{/* ===================================================== */
/* ================= VOLUNTEERS CLEAR =================== */
/* ===================================================== */}



<section className="bg-white pt-20 md:pt-10 pb-16">


<div className="max-w-7xl mx-auto px-6">



{/* CLEAR IMAGE */}


<motion.div

initial={{opacity:0, y:40}}
whileInView={{opacity:1, y:0}}

viewport={{once:true}}
transition={{duration:1}}

className="rounded-3xl overflow-hidden shadow-xl"

>


<img

src="/images/team/volunteers-group.jpg"

alt="Volunteers"

className="w-full h-auto object-contain"

/>


</motion.div>



{/* MESSAGE */}


<motion.div

initial={{opacity:0, y:30}}
whileInView={{opacity:1, y:0}}

viewport={{once:true}}
transition={{duration:1, delay:0.2}}

className="max-w-3xl mx-auto text-center mt-12"

>


<h2 className="text-3xl md:text-5xl font-semibold text-gray-800 mb-6">

Our Volunteers

</h2>



<p className="text-gray-600 text-lg leading-relaxed">

Kaaraj Safal Hoye is built on the strength of its volunteers.

Every seva, every mission, and every life touched is possible because of their selfless dedication.

They give their time, energy, and hearts without expecting anything in return.

Our team is nothing without them — they are the true foundation of this mission.

</p>


</motion.div>


</div>


</section>




{/* ===================================================== */
/* ================= FOUNDING MEMBERS =================== */
/* ===================================================== */}



<section className="py-20 md:py-32 bg-gradient-to-b from-[#fdfaf6] to-white">



<div className="max-w-6xl mx-auto px-6">



<motion.h2

initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}

className="text-3xl md:text-5xl font-semibold text-center text-gray-800 mb-4"

>

Founding Members

</motion.h2>



<p className="text-center text-gray-600 mb-16">

The pillars who laid the foundation of Kaaraj Safal Hoye.

</p>



{/* ROW 1 */}


<div className="grid md:grid-cols-3 gap-10 mb-10">

{founders.slice(0,3).map((member,index)=>(

<Card member={member} key={index}/>

))}

</div>



{/* ROW 2 */}


<div className="grid md:grid-cols-3 gap-10 mb-10">

{founders.slice(3,6).map((member,index)=>(

<Card member={member} key={index}/>

))}

</div>



{/* ROW 3 CENTER */}


<div className="flex justify-center">

<div className="w-full md:w-1/3">

<Card member={founders[6]}/>

</div>

</div>



</div>


</section>




{/* ===================================================== */
/* ================= END ================================ */
/* ===================================================== */}



<section className="py-16 text-center bg-gradient-to-br from-[#f8f4ec] to-[#f1ece3]">


<h2 className="text-3xl font-semibold text-gray-800 mb-4">

Together in Sewa

</h2>


<p className="text-gray-600">

One mission. One family.

</p>


</section>



</MainLayout>

)

}




/* ===================================================== */
/* ================= PREMIUM CARD ======================= */
/* ===================================================== */



function Card({member}){


return(


<motion.div

initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}

viewport={{once:true}}

className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500"

>



<div className="w-full h-[340px] bg-white overflow-hidden">

  <img
    src={member.image}
    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
  />

</div>



<div className="p-6 text-center">


<h3 className="text-xl font-semibold text-gray-800">

{member.name}

</h3>


<p className="text-yellow-600">

{member.role}

</p>


</div>


</motion.div>


)

}