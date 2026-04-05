import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function PurposeInAction() {

  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  const y = useTransform(scrollYProgress, [0, 1], [120, -120]);

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);


  const items = [

    {
      image: "/images/sewa1.jpg",
      title: "Hope Through Education",
      text:
        "We help students continue their education by providing support, resources, and encouragement for a brighter future."
    },

    {
      image: "/images/sewa2.jpg",
      title: "Healthcare With Compassion",
      text:
        "Through medical support and awareness, we stand beside families when they need care the most."
    },

    {
      image: "/images/sewa3.jpg",
      title: "Serving Humanity",
      text:
        "Every act of seva reflects our mission to bring dignity, hope, and support to communities."
    }

  ];


  return (

    <section
      ref={containerRef}
      className="bg-white py-40 overflow-hidden"
    >


      {/* TOP TEXT */}

      <motion.div

        style={{ opacity }}

        className="text-center mb-32 px-6"
      >

        <h2 className="text-5xl font-bold text-gray-900 mb-6">

          Our Purpose in Action

        </h2>

        <p className="text-gray-600 text-lg">

          Real moments that define our mission.

        </p>

      </motion.div>



      {/* APPLE STYLE BLOCKS */}

      <div className="space-y-40">


        {items.map((item, index) => (

          <div
            key={index}
            className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center px-6"
          >


            {/* IMAGE */}

            <motion.img

              src={item.image}

              style={{ scale, y }}

              className="rounded-3xl shadow-xl w-full h-[600px] object-cover"

            />



            {/* TEXT */}

            <motion.div style={{ opacity, y }}>

              <h3 className="text-4xl font-semibold text-gray-900 mb-6">

                {item.title}

              </h3>


              <p className="text-gray-600 text-lg leading-relaxed">

                {item.text}

              </p>


            </motion.div>


          </div>

        ))}


      </div>


    </section>

  );

}