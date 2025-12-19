import React from 'react';
import { User, MapPin, Calendar, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              À propos de moi
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-4 bg-gray-300 rounded-full flex items-center justify-center">
                  <User size={120} className="text-gray-500" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                
              </h3>
              
              <div className="flex items-center space-x-3 mb-4">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <span className="text-lg font-semibold text-gray-700">
                  BTS SIO option SISR - Deuxième années
                </span>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Apprenti administrateur système et réseau passionné par les technologies 
                de l'information. En formation BTS SIO option SISR, je développe mes 
                compétences en administration système, virtualisation et infrastructure réseau.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                Spécialisé dans la virtualisation avec Proxmox, l'administration de systèmes 
                Linux (Debian, Ubuntu, Kali) et Windows Server, ainsi que la configuration 
                d'équipements réseau Cisco.
              </p>

              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">France</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700"> Deuxième années BTS SIO</span>
                </div>
              </div>

              {/* Download CV Button */}
              <a href="/Documentation-et-autres/LE-BEUZE-Lucas-cv.pdf" download className="mt-8 inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Télécharger mon CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;