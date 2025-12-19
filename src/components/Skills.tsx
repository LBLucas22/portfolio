import React from 'react';
import { Code, Database, Globe, Server, Network, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Server,
      title: 'Virtualisation',
      skills: ['Debian', 'Ubuntu', 'Kali Linux', 'Windows Server', 'Proxmox'],
      color: 'from-orange-500 to-orange-700'
    },
    {
      icon: Network,
      title: 'Réseau',
      skills: ['Cisco', 'Configuration réseau', 'Administration', 'Sécurité'],
      color: 'from-red-500 to-red-700'
    },
    {
      icon: Database,
      title: 'Outils',
      skills: ['Git', 'Docker', 'GLPI'],
      color: 'from-yellow-500 to-yellow-700'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Mes Compétences
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une expertise technique variée en développement web et administration système
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {category.title}
                  </h3>
                  
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                        <span className="text-gray-600">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;