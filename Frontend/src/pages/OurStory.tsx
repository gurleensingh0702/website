import { motion } from "framer-motion";
import MainLayout from "../layout/MainLayout";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

export default function OurStory() {
  return (
    <MainLayout>
      <div className="bg-white text-gray-900 overflow-hidden antialiased">

        {/* HERO */}
        <section className="relative h-[100vh] flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('/images/seva.jpg')] bg-cover bg-center scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />

          <motion.div {...fadeUp} className="relative z-10 text-center text-white px-6 max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-serif font-semibold mb-6 tracking-tight">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
              A legacy of faith, resilience, and lifelong seva.
            </p>
          </motion.div>
        </section>

        {/* UPDATED BEGINNING WITH FOUNDER IMAGE */}
        <section className="py-24 px-6 md:px-20">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

            <motion.img 
              src="/images/founder.jpg"
              alt="Sardar Khem Singh Lamba Ji"
              className="rounded-2xl shadow-md hover:scale-105 transition duration-500"
              {...fadeUp}
            />

            <motion.div {...fadeUp}>
              <div className="w-12 h-[2px] bg-orange-500 mb-6"></div>

              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">
                Where It All Began
              </h2>

              <p className="text-lg text-gray-700 leading-8 hover:text-gray-900 transition">
                With the blessings of Waheguru Ji and the guidance of Sardar Khem Singh Lamba Ji, this journey began with strong values rooted in discipline, faith, and humility.
              </p>

              <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
                He served as a Mechanical Engineer in Engineers India Limited, where he earned deep respect not only for his professional excellence but for his honesty, kindness, and ever-helpful nature.
              </p>

              <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
                Life, however, was not without its challenges. Despite facing physical hardships, he continued his journey with unwavering determination and strength, never allowing circumstances to define his path.
              </p>

              <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
                Known for his helpful and compassionate nature, he became a source of inspiration for everyone around him. He believed that true strength lies not in ease, but in perseverance — and through every challenge, he chose to serve, uplift, and support others.
              </p>

            </motion.div>

          </div>
        </section>

        {/* GURDWARA */}
        <section className="py-24 px-6 md:px-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <motion.img 
            src="/images/gurdwara.jpg" 
            alt="Gurdwara"
            className="rounded-2xl shadow-md hover:scale-105 transition duration-500" 
            {...fadeUp} 
          />

          <motion.div {...fadeUp}>
            <div className="w-12 h-[2px] bg-orange-500 mb-6"></div>

            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">
              Service to Community
            </h2>

            <p className="text-lg text-gray-700 leading-8 hover:text-gray-900 transition">
              He was a founding member of Gurdwara Bebe Nanki Ji and served as Treasurer for nearly 40 years.
            </p>

            <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
              His honesty and integrity made him a respected figure.
            </p>

            <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
              He was known for his humble nature and selfless service.
            </p>
          </motion.div>

        </section>

        {/* SON */}
        <section className="py-24 bg-gray-50 px-6 md:px-20">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            
            <motion.img 
              src="/images/jaspreet.jpg" 
              alt="Sardar Jaspreet Singh Lamba"
              className="rounded-2xl shadow-md hover:scale-105 transition duration-500" 
              {...fadeUp} 
            />

            <motion.div {...fadeUp}>
              <div className="w-12 h-[2px] bg-orange-500 mb-6"></div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">
                Carrying the Legacy
              </h2>

              <p className="text-lg text-gray-700 leading-8 hover:text-gray-900 transition">
                Sardar Jaspreet Singh Lamba, the youngest son of Sardar Khem Singh Lamba Ji, continues to walk in the footsteps of his father.
              </p>

              <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
                He carries forward the same high standards of honesty, integrity, and selfless service, dedicating himself to helping others and strengthening the mission of seva.
              </p>

              <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
                With deep respect for his father’s values, he strives to uphold the legacy by inspiring others through his actions and commitment.
              </p>

              <p className="text-lg text-gray-700 leading-8 mt-4 hover:text-gray-900 transition">
                His dedication reflects a strong sense of responsibility toward society, ensuring that the spirit of seva continues to grow and touch more lives with compassion and care.
              </p>
            </motion.div>

          </div>
        </section>

        {/* TEAM */}
        <section className="py-24 px-6 md:px-20 max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp}>
            <div className="w-12 h-[2px] bg-orange-500 mx-auto mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">
              Seva Continues Through Our Team
            </h2>
            <p className="text-lg text-gray-600 leading-8 max-w-3xl mx-auto">
              The spirit of seva continues through a dedicated team inspired by the values of Sardar Khem Singh Lamba Ji.
            </p>
            <p className="text-lg text-gray-600 leading-8 mt-4 max-w-3xl mx-auto">
              Under the guidance of Sardar Jaspreet Singh Lamba, this mission continues to grow and serve humanity.
            </p>
          </motion.div>
        </section>

        {/* QUOTE */}
        <section className="py-24 bg-gradient-to-r from-[#3F3F6B] to-[#2a2a4d] text-white px-6">
          <motion.div {...fadeUp} className="max-w-5xl mx-auto text-center">
            <p className="text-3xl md:text-4xl font-serif italic leading-relaxed">
              "Serving humanity with humility is the highest path of devotion and truth."
            </p>
            <p className="mt-6 text-sm opacity-80">
              — Inspired by Sikh teachings
            </p>
          </motion.div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center bg-white">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
              Join Us in Seva
            </h2>
            <p className="mb-8 text-gray-600 text-lg max-w-xl mx-auto">
              Become a part of this journey. Together, we can create real impact through seva, compassion, and unity.
            </p>

            <a 
              href="https://wa.me/918800903709" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <button className="mt-10 bg-green-500 text-white px-10 py-4 rounded-full hover:bg-green-600 hover:scale-105 transition duration-300 shadow-lg">
                Do Volunteer
              </button>
            </a>
          </motion.div>
        </section>

      </div>
    </MainLayout>
  );
}