// src/components/TechStack.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiReact, 
  SiNextdotjs, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiTypescript
} from 'react-icons/si';

const TechStack = () => {
  const technologies = [
    { icon: <SiReact />, name: 'React', color: 'text-cyan-500', level: 'Expert' },
    { icon: <SiNextdotjs />, name: 'Next.js', color: 'text-gray-800', level: 'Expert' },
    { icon: <SiNodedotjs />, name: 'Node.js', color: 'text-green-600', level: 'Advanced' },
    { icon: <SiExpress />, name: 'Express.js', color: 'text-gray-400', level: 'Advanced' },
    { icon: <SiMongodb />, name: 'MongoDB', color: 'text-green-500', level: 'Advanced' },
    { icon: <SiTailwindcss />, name: 'Tailwind CSS', color: 'text-sky-500', level: 'Expert' },
    { icon: <SiJavascript />, name: 'JavaScript', color: 'text-yellow-500', level: 'Expert' },
    { icon: <SiTypescript />, name: 'TypeScript', color: 'text-blue-600', level: 'Intermediate' },
  ];

  return (
    <section id="tech" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Tech <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Stack</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            Specializing in the MERN stack and Next.js for modern web development
          </p>
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 rounded-full">
            <span className="font-bold text-blue-600">M</span>
            <span className="font-bold text-green-600">E</span>
            <span className="font-bold text-yellow-500">R</span>
            <span className="font-bold text-green-500">N</span>
            <span className="text-gray-400 mx-2">+</span>
            <span className="font-bold text-gray-800">Next.js</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className={`text-5xl ${tech.color}`}>
                  {tech.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{tech.name}</h3>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: tech.level === 'Expert' ? '100%' : tech.level === 'Advanced' ? '80%' : '60%' }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className={`h-full ${
                          tech.level === 'Expert' ? 'bg-green-500' : 
                          tech.level === 'Advanced' ? 'bg-blue-500' : 'bg-yellow-500'
                        }`}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-500">{tech.level}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Why Choose My Stack?</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Full-stack JavaScript/TypeScript development</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Server-side rendering with Next.js for optimal SEO</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Scalable architecture with MongoDB and Node.js</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;