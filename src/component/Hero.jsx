// src/components/Hero.jsx
import React, { useCallback } from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = useCallback((id) => {
    const element = document.getElementById(id);
    if (!element) return;

    element.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [prefersReducedMotion]);

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-20 px-4"
      >
        <div className="container mx-auto max-w-6xl relative">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

            {/* Text Content */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -30 }}
              animate={prefersReducedMotion ? false : { opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium text-gray-700">
                  Full-Stack Developer
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Hassan Raza
                </span>
              </h1>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-5">
                Full-Stack Web Developer
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                I build fast, modern, and scalable web applications using
                MERN stack and Next.js to help businesses grow.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollTo('services')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-md transition"
                >
                  View Services
                </button>
                <button
                  onClick={() => scrollTo('contact')}
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition"
                >
                  Get in Touch
                </button>
              </div>
            </m.div>

            {/* Image Section */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={prefersReducedMotion ? false : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:w-1/2"
            >
              <div className="relative mx-auto max-w-sm bg-white rounded-2xl p-6 shadow-xl border">
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src="/profile.jpg"
                    alt="Hassan Raza - Full Stack Developer"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Tech Badges */}
                <div className="absolute -top-3 -right-3 bg-white px-3 py-1 rounded-full shadow border">
                  <span className="text-sm font-semibold text-blue-600">
                    MERN
                  </span>
                </div>
                <div className="absolute -bottom-3 -left-3 bg-white px-3 py-1 rounded-full shadow border">
                  <span className="text-sm font-semibold text-purple-600">
                    Next.js
                  </span>
                </div>
              </div>
            </m.div>
          </div>

          {/* Scroll Indicator */}
          {!prefersReducedMotion && (
            <m.button
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              onClick={() => scrollTo('services')}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
            >
              <ChevronDown className="w-8 h-8 text-gray-400" />
            </m.button>
          )}
        </div>
      </section>
    </LazyMotion>
  );
};

export default Hero;
