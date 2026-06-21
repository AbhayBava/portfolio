"use client";

import { motion, useAnimation, useInView, type Variants } from "framer-motion";
import { useEffect, useRef } from "react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const heroVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section
      ref={ref}
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-gray-900 text-white"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="text-center px-6"
      >
        <motion.h1
          variants={heroVariants}
          className="text-5xl md:text-6xl font-extrabold mb-6"
        >
          Hi, I’m Abhay 👋
        </motion.h1>

        <motion.p
          variants={heroVariants}
          className="text-lg md:text-xl max-w-2xl mx-auto text-gray-300"
        >
          Frontend Developer specializing in React, animations, and modern UI
          experiences.
        </motion.p>
      </motion.div>
    </section>
  );
}