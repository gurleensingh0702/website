import { motion } from "framer-motion"

export default function DonateButton() {

  return (

    <motion.button

      whileHover={{ scale: 1.05 }}

      whileTap={{ scale: 0.95 }}

      className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-2xl transition"

    >

      Donate Now

    </motion.button>

  )

}