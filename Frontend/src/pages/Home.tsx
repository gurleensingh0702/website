import MainLayout from "../layout/MainLayout"
import Hero from "../components/Hero"
import SevaVideoSlider from "../components/SevaVideoslider"
import { motion } from "framer-motion"
import SevaInitiatives from "../components/SevaInitiatives"
import MissionVision from "../components/MissionVision"
import OurJourney from "../components/OurJourney"
import Featured from "../components/Featured In News"
import HowYouCanHelp from "../components/HowYouCanHelp"
import ScrollReveal from "../components/ScrollReveal"

export default function Home() {

return (

<MainLayout>

<main className="overflow-hidden">

{/* ================================================= */}
{/* HERO */}
{/* ================================================= */}

<Hero />


{/* ================================================= */}
{/* SEVA INITIATIVES */}
{/* ================================================= */}

<ScrollReveal>
<SevaInitiatives />
</ScrollReveal>


{/* ================================================= */}
{/* MISSION & VISION */}
{/* ================================================= */}

<ScrollReveal>
<MissionVision />
</ScrollReveal>


{/* ================================================= */}
{/* SPIRIT OF SEVA / OUR JOURNEY */}
{/* ================================================= */}

<ScrollReveal>
<OurJourney />
</ScrollReveal>


{/* ================================================= */}
{/* COMMUNITY RECOGNITION */}
{/* ================================================= */}

<ScrollReveal>
<Featured In News />
</ScrollReveal>


{/* ================================================= */}
{/* MOMENTS OF SEVA (VIDEOS) */}
{/* ================================================= */}

<ScrollReveal>
<SevaVideoSlider />
</ScrollReveal>


{/* ================================================= */}
{/* IMPACT SECTION */}
{/* ================================================= */}

<ScrollReveal>

<section className="py-24 bg-gradient-to-r bg-[#3F3F6B] bg-[#3F3F6B] bg-[#3F3F6B] text-white">

<div className="max-w-7xl mx-auto px-6 text-center">

<h2 className="text-4xl md:text-5xl font-bold mb-6">
Our Impact
</h2>

<p className="text-blue-200 mb-16 max-w-2xl mx-auto text-lg">
Through collective sewa and compassion, we continue to uplift communities and bring hope to those in need.
</p>

<div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">

<motion.div
whileHover={{ scale: 1.06 }}
className="bg-white/10 backdrop-blur-lg rounded-2xl p-10"
>

<h3 className="text-4xl font-bold mb-2">
500+
</h3>

<p className="text-blue-200">
Families Supported
</p>

</motion.div>


<motion.div
whileHover={{ scale: 1.06 }}
className="bg-white/10 backdrop-blur-lg rounded-2xl p-10"
>

<h3 className="text-4xl font-bold mb-2">
300+
</h3>

<p className="text-blue-200">
Students Helped
</p>

</motion.div>


<motion.div
whileHover={{ scale: 1.06 }}
className="bg-white/10 backdrop-blur-lg rounded-2xl p-10"
>

<h3 className="text-4xl font-bold mb-2">
1200+
</h3>

<p className="text-blue-200">
Meals Served
</p>

</motion.div>


<motion.div
whileHover={{ scale: 1.06 }}
className="bg-white/10 backdrop-blur-lg rounded-2xl p-10"
>

<h3 className="text-4xl font-bold mb-2">
50+
</h3>

<p className="text-blue-200">
Active Volunteers
</p>

</motion.div>

</div>

</div>

</section>

</ScrollReveal>


{/* ================================================= */}
{/* HOW YOU CAN HELP */}
{/* ================================================= */}

<ScrollReveal>
<HowYouCanHelp />
</ScrollReveal>


{/* ================================================= */}
{/* DONATE CTA */}
{/* ================================================= */}

<ScrollReveal>

<section className="py-28 bg-[#EA3A0E] text-white text-center">

<div className="max-w-3xl mx-auto px-6">

<h2 className="text-4xl md:text-5xl font-bold mb-6">
Be the Reason Someone Smiles
</h2>

<p className="text-white/80 mb-10 text-lg leading-relaxed">
Your support helps us continue our mission of serving humanity through food distribution, education support, and healthcare initiatives for communities in need.
</p>

<motion.button
whileHover={{ scale:1.07 }}
whileTap={{ scale:0.95 }}
className="
bg-white
text-[#EA3A0E]
px-12 py-5
rounded-full
font-semibold
shadow-xl
transition
hover:bg-gray-100
"
>

Donate Now

</motion.button>

</div>

</section>
</ScrollReveal>

</main>

</MainLayout>

)

}