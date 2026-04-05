import { motion } from "framer-motion"

export default function ImageReveal(){

return(

<section className="py-20 px-6 md:px-20 bg-white">

<motion.div

initial={{ opacity:0, scale:0.8 }}
whileInView={{ opacity:1, scale:1 }}
transition={{ duration:0.8 }}

className="max-w-5xl mx-auto overflow-hidden rounded-2xl shadow-2xl"

>

<img
src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1920"
/>

</motion.div>

</section>

)

}