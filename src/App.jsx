// src/App.jsx
import React, { useEffect } from 'react';
import Navigation from './component/Navigation';
import Hero from './component/Hero';
import Services from './component/Services';
import TechStack from './component/TechStack';
import Contact from './component/Contact';
import './styles.css';

const scrollToElement = (elementId) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const App = () => {
  // Initialize Zenscroll as fallback, but also provide scrollToElement
  useEffect(() => {
    (async () => {
      try {
        const z = await import('zenscroll');
        const zenscroll = z && (z.default || z);
        if (typeof zenscroll.createScroller === 'function') {
          window.zenscroll = zenscroll.createScroller(document.documentElement, 0, 400);
        }
      } catch (err) {
        // If zenscroll isn't available, use native scrolling
        window.zenscroll = { to: scrollToElement };
      }
    })();
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-x-hidden">
      <Navigation />
      <Hero />
      <Services />
      <TechStack />
      <Contact />
      
      {/* Floating Action Button for WhatsApp */}
      <a 
        href="https://wa.me/+923086290925" // Replace with your WhatsApp number
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-white text-[#25D366] p-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
      >
        <img className="w-6 h-6" src="/whatsapp.png" alt="WhatsApp" />
        {/* <svg className="w-6 h-6" fill="#25D366" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004c-1.183 0-2.35-.308-3.369-.894l-2.417 1.261 1.257-2.387C6.029 17.382 5 15.698 5 13.83 5 10.841 7.691 8.5 11 8.5c1.895 0 3.676.792 5.015 2.228 1.34 1.437 2.078 3.348 2.078 5.351 0 3.99-2.96 6.706-6.622 6.706M20.52 3.449C18.24 1.245 15.24 0 12.05 0 5.495 0 .153 5.186.153 11.574c0 2.096.548 4.142 1.588 5.945L0 24l6.765-1.782a12.11 12.11 0 0 0 5.285 1.202h.005c6.554 0 11.896-5.186 11.896-11.574 0-3.102-1.213-6.017-3.431-8.197"/>
        </svg> */}
      </a>
    </div>
  );
};

export default App;