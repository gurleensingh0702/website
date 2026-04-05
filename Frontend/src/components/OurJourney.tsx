import { motion } from "framer-motion"

export default function SevaPhilosophy() {
  return (
    <section className="relative py-20 bg-[#3F3F6B] text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Section Header */}
        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.8}}
          viewport={{once:true}}
          className="text-center mb-24"
        >

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            The Spirit of Seva
          </h2>

          <p className="text-indigo-200 max-w-2xl mx-auto text-lg">
            Seva is the foundation of compassion, unity, and humanity.
            Our mission is built on the belief that even the smallest act
            of kindness can create meaningful change in the world.
          </p>

          <div className="w-24 h-[2px] bg-red-500 mx-auto mt-8"></div>

        </motion.div>


        {/* Philosophy Cards */}
        <div className="grid md:grid-cols-3 gap-10">

          <motion.div
            whileHover={{y:-8}}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:bg-white/20 transition"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Compassion
            </h3>

            <p className="text-indigo-200 leading-relaxed">
              Every act of service begins with empathy.
              We believe in standing beside those in need and
              supporting communities with kindness and respect.
            </p>
          </motion.div>


          <motion.div
            whileHover={{y:-8}}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:bg-white/20 transition"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Unity
            </h3>

            <p className="text-indigo-200 leading-relaxed">
              Humanity thrives when people come together.
              Our mission welcomes individuals from every
              background to work collectively for a better world.
            </p>
          </motion.div>


          <motion.div
            whileHover={{y:-8}}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:bg-white/20 transition"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Selfless Service
            </h3>

            <p className="text-indigo-200 leading-relaxed">
              True service is given without expectation.
              Through dedication and humility, we strive
              to uplift lives and inspire positive change.
            </p>
          </motion.div>

        </div>

      </div>

    </section>
  )
}