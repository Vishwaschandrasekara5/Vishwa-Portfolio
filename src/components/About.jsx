import React from 'react';
import { motion } from "framer-motion";
import { styles } from "../styles";
import { textVariant, fadeIn } from "../utils/motion";
import profileImg from '../assets/profile.jpg';

const About = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className={`${styles.padding} max-w-7xl mx-auto relative z-10`}>

        {/* Heading */}
        <motion.div variants={textVariant()}>
          <p className={`${styles.sectionSubText} text-center`}>Introduction</p>
          <h2 className={`${styles.sectionHeadText} text-center`}>About Me.</h2>
        </motion.div>

        {/* Main Row */}
        <div className="flex flex-col md:flex-row items-center gap-12 mt-10">

          {/* Profile Image */}
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-[#915EFF]/30 shadow-xl shadow-[#915EFF]/20">
                <img
                  src={profileImg}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-4 -right-4 w-28 h-28 rounded-full bg-gradient-to-br from-[#915EFF] to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                3+ Yrs
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="w-full md:w-2/3">
            <motion.h3
              variants={fadeIn("", "", 0.1, 1)}
              className="text-2xl font-bold mb-4 text-[#915EFF]"
            >
              {"Software Engineering Undergraduate".split("").map((char, index) => (
                <span
                  key={index}
                  className="inline-block animate-wave"
                  style={{
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </motion.h3>

            <motion.p
              variants={fadeIn("", "", 0.1, 1)}
              className="text-secondary text-[17px] mb-6 leading-[30px]"
            >
              I am a passionate fourth-year software engineering undergraduate with a
              strong foundation in both frontend and backend development. My journey
              began with a curiosity to solve real-world problems through digital
              solutions, growing into a passion for building elegant, efficient, and
              user-friendly applications.
            </motion.p>

            <motion.p
              variants={fadeIn("", "", 0.2, 1)}
              className="text-secondary text-[17px] mb-8 leading-[30px]"
            >
              Throughout my academic journey, I’ve applied theoretical knowledge to
              practical projects, participated in hackathons, and collaborated with
              diverse teams. I’m eager to bring my skills and creative problem-solving
              mindset to a forward-thinking company.
            </motion.p>

            {/* Info Cards */}
            

          </div>
        </div>
        
      </div>
    </section>
  );
};

export default About;