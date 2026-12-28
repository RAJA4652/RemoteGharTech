

import { motion } from 'framer-motion';
import hireHome from '../../../assets/hireDeveloperFolder/hireHome.png'


const HireDeveloperHero = () => {


  return (
    <div className="pt-25 md:pt-30 flex flex-col font-sans overflow-x-hidden">
      {/* Main Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 md:py-30  overflow-x-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center w-full">

          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Main Heading */}
            <motion.h4
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className=" text-2xl sm:text-4xl md:text-4xl  manrope-bold  text-[#000000] mb-4 leading-tight"
            >
              Hire Dedicated    <span className='text-[#60A5FA] manrope-bold '> team,</span>
            </motion.h4>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="text-2xl sm:text-4xl md:text-4xl text-[#000000] mb-6 font-medium flex items-center gap-3 flex-wrap manrope-bold"
            >

              <span className='text-[#60A5FA] manrope-bold '> AI,</span> and Software Developers

            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-[#696984] mb-8 sm:text-[15px] text-[12px] md:text-base leading-relaxed Arial-regular"
            >
              Scale your development team with top-tier talent
              tailored to your project needs. We provide expertise that drives innovation and growth in decentralized and intelligent ecosystems.  We empower businesses to unlock new opportunities through decentralized technology, AI-powered automation, and next-generation digital platforms.

            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4">


              {/* CTA Button */}
              <a href="/contact">

                <motion.button
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}

                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-[#275CF0] text-white rounded-lg shadow-lg hover:bg-black transition-colors Arial-regular text-sm"
                >
                  Get Started Today
                </motion.button>
              </a>
            </div>
          </motion.div>

          {/* Right Side - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            <img
              src={hireHome}
              alt="Digital Innovation Solutions"
              className="w-full h-auto max-w-md lg:max-w-lg object-contain"
              loading="eager"
              decoding="async"
            />
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default HireDeveloperHero;








