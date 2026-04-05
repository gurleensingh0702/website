import { useEffect } from "react"
import { useLocation } from "react-router-dom"

import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

import { motion, AnimatePresence } from "framer-motion"

interface Props {
  children: React.ReactNode
}

export default function MainLayout({ children }: Props) {

  const location = useLocation()


  // Scroll to top on route change

  useEffect(() => {

    window.scrollTo({

      top: 0,

      behavior: "smooth"

    })

  }, [location.pathname])



  return (

    <div className="bg-white overflow-x-hidden">


      {/* ✅ APPLE STYLE NAVBAR */}

      <Navbar />



      {/* PAGE CONTENT */}

      <AnimatePresence mode="wait">

        <motion.main

          key={location.pathname}

          initial={{ opacity: 0, y: 30 }}

          animate={{ opacity: 1, y: 0 }}

          exit={{ opacity: 0, y: -30 }}

          transition={{ duration: 0.4 }}

        >

          {children}

        </motion.main>

      </AnimatePresence>



      {/* FOOTER */}

      <Footer />


    </div>

  )

}