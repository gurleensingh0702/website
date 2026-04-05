import { motion } from "framer-motion"
import { FaHandHoldingHeart, FaShareAlt, FaCalendarAlt, FaDonate } from "react-icons/fa"
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa"

export default function HowYouCanHelp() {

return (

<section className="py-20 bg-gradient-to-b from-white to-gray-50">

<div className="max-w-7xl mx-auto px-6">


{/* HEADER */}

<div className="text-center mb-24">



<h2 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6">
How You Can Help
</h2>

<div className="w-24 h-[2px] bg-red-600 mx-auto mb-6"></div>

<p className="text-gray-600 max-w-2xl mx-auto text-lg">
There are many ways to support our mission and become part of a community
dedicated to compassion, service, and positive change.
</p>

</div>



{/* CARDS */}

<div className="grid md:grid-cols-4 gap-10">

{/* DONATION */}

<motion.div whileHover={{y:-10}} className="bg-white rounded-3xl p-10 shadow-xl text-center">

<div className="text-red-600 text-3xl mb-6 flex justify-center">
<FaDonate />
</div>

<h3 className="text-xl font-semibold text-blue-900 mb-4">
Make a Donation
</h3>

<p className="text-gray-600 mb-6">
Your financial contribution directly helps provide food, education,
healthcare, and essential resources to people in need.
</p>

<a
href="/donate"
className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
>
Donate Now
</a>

</motion.div>



{/* VOLUNTEER */}

<motion.div whileHover={{y:-10}} className="bg-white rounded-3xl p-10 shadow-xl text-center">

<div className="text-red-600 text-3xl mb-6 flex justify-center">
<FaHandHoldingHeart />
</div>

<h3 className="text-xl font-semibold text-blue-900 mb-4">
Volunteer With Us
</h3>

<p className="text-gray-600 mb-6">
Join our team of dedicated volunteers and contribute your time,
skills, and passion to meaningful community service initiatives.
</p>

<a
href="https://wa.me/919999999999?text=Hello%20I%20would%20like%20to%20join%20as%20a%20volunteer"
target="_blank"
className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
>
Join via WhatsApp
</a>

</motion.div>



{/* SHARE */}

<motion.div whileHover={{y:-10}} className="bg-white rounded-3xl p-10 shadow-xl text-center">

<div className="text-red-600 text-3xl mb-6 flex justify-center">
<FaShareAlt />
</div>

<h3 className="text-xl font-semibold text-blue-900 mb-4">
Spread The Word
</h3>

<p className="text-gray-600 mb-6">
Help us reach more people by sharing our mission on social media
and encouraging others to support our work.
</p>

<div className="flex justify-center gap-5 text-2xl text-blue-900">

<a href="https://instagram.com" target="_blank">
<FaInstagram className="hover:text-red-500"/>
</a>

<a href="https://facebook.com" target="_blank">
<FaFacebook className="hover:text-red-500"/>
</a>

<a href="https://wa.me/?text=Check%20this%20NGO%20doing%20great%20work">
<FaWhatsapp className="hover:text-red-500"/>
</a>

</div>

</motion.div>



{/* EVENTS */}

<motion.div whileHover={{y:-10}} className="bg-white rounded-3xl p-10 shadow-xl text-center">

<div className="text-red-600 text-3xl mb-6 flex justify-center">
<FaCalendarAlt />
</div>

<h3 className="text-xl font-semibold text-blue-900 mb-4">
Attend Our Events
</h3>

<p className="text-gray-600 mb-6">
Participate in our community programs, health camps,
education drives, and volunteer initiatives.
</p>

<a
href="/events"
className="bg-blue-900 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
>
View Events
</a>

</motion.div>


</div>

</div>

</section>

)

}