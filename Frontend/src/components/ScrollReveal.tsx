import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface Props {
  children: ReactNode
}

export default function ScrollReveal({ children }: Props) {

return (

<motion.div
initial={{ opacity: 0, y: 60 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, ease: "easeOut" }}
viewport={{ once: true, margin: "-80px" }}
>

{children}

</motion.div>

)

}