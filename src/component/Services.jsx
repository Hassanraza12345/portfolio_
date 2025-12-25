// src/components/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Code, Wrench, Zap, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Business Websites",
      description: "Professional, responsive websites that drive business growth and enhance online presence.",
      features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Easy CMS"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: <Code className="w-10 h-10" />,
      title: "Web Applications",
      description: "Custom web applications with modern technologies and scalable architecture.",
      features: ["Full-Stack Development", "REST APIs", "Real-time Features", "Database Design"],
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: <Wrench className="w-10 h-10" />,
      title: "Website Fixes",
      description: "Bug fixes, updates, and maintenance for existing websites and applications.",
      features: ["Bug Fixes", "Security Updates", "Performance Tuning", "Code Refactoring"],
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Speed Optimization",
      description: "Performance optimization for faster loading times and better user experience.",
      features: ["Page Speed", "Image Optimization", "Caching", "CDN Setup"],
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive web development solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`${service.bgColor} rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300`}
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${service.color} text-white`}>
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
              
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;