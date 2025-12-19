import React from 'react';
import { FileText, Download, Eye, Calendar } from 'lucide-react';

type Doc = {
  title: string;
  description: string;
  type: string;
  date: string;
  size: string;
  category: string;
  fileUrl: string;
  viewUrl: string;
};

const Documentation: React.FC = () => {
  const documents: Doc[] = [
    {
      title: 'Proxmox',
      description: 'Guide complet pour l\'installation et la configuration de Proxmox VE',
      type: 'PDF',
      date: '2025/2026',
      size: '2.5 MB',
      category: 'Virtualisation',
      fileUrl: '/Documentation-et-autres/Documentation-proxmox.pdf',
      viewUrl: '/Documentation-et-autres/Documentation-proxmox.pdf'
    },
    {
      title: 'Debian',
      description: 'Documentation sur l\'administration d\'un serveur Debian en production',
      type: 'PDF',
      date: '2025/2026',
      size: '342 Ko',
      category: 'Virtualisation',
      fileUrl: '/Documentation-et-autres/Documentation-Debian.pdf',
      viewUrl: '/Documentation-et-autres/Documentation-Debian.pdf'
    },
    {
      title: 'Windows Server',
      description: "Installation et configuration (DHCP, domaine) - LE BEUZE Lucas",
      type: 'PDF',
      date: '2025/2026',
      size: '2.0 MB',
      category: 'Virtualisation',
      fileUrl: '/Documentation-et-autres/Documentation-windows-serveur DHCP, domaine LE BEUZE Lucas.pdf',
      viewUrl: '/Documentation-et-autres/Documentation-windows-serveur DHCP, domaine LE BEUZE Lucas.pdf'
    },
    {
      title: 'Veille Technologique',
      description: 'Analyse des tendances et innovations technologiques',
      type: 'PDF',
      date: '2025/2026',
      size: '140 Ko',
      category: 'Veille technologique',
      fileUrl: '/Documentation-et-autres/Veille technologique.pdf',
      viewUrl: '/Documentation-et-autres/Veille technologique.pdf'
    },
    
    {
      title: 'Ubuntu',
      description: 'Guide installation Unbuntu',
      type: 'PDF',
      date: '2025/2026',
      size: '329 Ko',
      category: 'Virtualisation',
      fileUrl: '/Documentation-et-autres/Documentation-Unbuntu.pdf',
      viewUrl: '/Documentation-et-autres/Documentation-Unbuntu.pdf'
    },
    {
      title: 'Kali Linux',
      description: 'Installation de KALI Linux',
      type: 'PDF',
      date: '2025/2026',
      size: '951 Ko',
      category: 'Sécurité',
      fileUrl: '/Documentation-et-autres/Documentation-KALI-Linux.pdf',
      viewUrl: '/Documentation-et-autres/Documentation-KALI-Linux.pdf'
    },
    {
      title: 'Tableau de synthèse',
      description: 'Tableau de synthèse des réalisations professionnelles BTS SIO option SISR',
      type: 'PDF',
      date: '2025/2026',
      size: '1.2 MB',
      category: 'Tableau de synthèse',
      fileUrl: '/Documentation-et-autres/Tableau-de-synthèse-LE-BEUZE-Lucas.pdf',
      viewUrl: '/Documentation-et-autres/Tableau-de-synthèse-LE-BEUZE-Lucas.pdf'
    },
    {
      title: 'ZABBIX',
      description: 'Guide d\'installation et configuration de Zabbix pour la surveillance réseau et système',
      type: 'PDF',
      date: '2025/2026',
      size: '537 Ko',
      category: 'Système',
      fileUrl: '/Documentation-et-autres/Documentation-de-ZABBIX-LE-BEUZE-Lucas.pdf',
      viewUrl: '/Documentation-et-autres/Documentation-de-ZABBIX-LE-BEUZE-Lucas.pdf'
    },
    {
      title: 'GLPI',
      description: "Documentation sur l'installation de GLPI, des packets nécessaires, et d'Apache2 ",
      type: 'PDF',
      date: '2025/2026',
      size: '2.8 MB',
      category: 'Système',
      fileUrl: '/Documentation-et-autres/Documentation GLPI.pdf',
      viewUrl: '/Documentation-et-autres/Documentation GLPI.pdf',
    },
    
  ];

  const categories = ['Tous', 'Virtualisation', 'Système', 'Réseau', 'Sécurité', 'Tableau de synthèse', 'Veille technologique'];
  const [selectedCategory, setSelectedCategory] = React.useState('Tous');

  const filteredDocuments = selectedCategory === 'Tous'
    ? documents
    : documents.filter(doc => doc.category === selectedCategory);

  const handleView = (url: string) => {
    // Try to open the resource in a new tab
    try {
      window.open(encodeURI(url), '_blank', 'noopener,noreferrer');
    } catch (err) {
      // Fallback: navigate in same tab
      window.location.href = encodeURI(url);
    }
  };

  const handleDownload = async (url: string, filename?: string) => {
    // Try to fetch the file and trigger a blob download. If fetch fails, open the URL as fallback.
    try {
      const encoded = encodeURI(url);
      const resp = await fetch(encoded, { cache: 'no-cache' });
      if (!resp.ok) throw new Error('Network response was not ok');
      const blob = await resp.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = filename || (url.split('/').pop() || 'download');
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (err) {
      // If fetch fails (e.g., asset not available at that path), open in new tab as fallback
      try {
        window.open(encodeURI(url), '_blank', 'noopener,noreferrer');
      } catch (e) {
        window.location.href = encodeURI(url);
      }
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Virtualisation': 'bg-blue-100 text-blue-800',
      'Système': 'bg-green-100 text-green-800',
      'Réseau': 'bg-purple-100 text-purple-800',
      'Sécurité': 'bg-red-100 text-red-800',
      'Tableau de synthèse': 'bg-indigo-100 text-indigo-800',
      'Veille technologique': 'bg-orange-100 text-orange-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <section id="documentation" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Documentation
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Retrouvez mes documentations techniques et guides de configuration
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDocuments.map((doc, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
              >
                {/* Document Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(doc.category)}`}>
                      {doc.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {doc.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {doc.description}
                  </p>

                  {/* Document Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{doc.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="bg-gray-100 px-2 py-1 rounded">{doc.type}</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                </div>

                {/* Document Actions */}
                <div className="p-4 bg-gray-50">
                  <div className="flex space-x-2">
                    <button onClick={() => handleView(doc.viewUrl)} className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 text-sm">
                      <Eye className="w-4 h-4" />
                      <span>Voir</span>
                    </button>
                    <button onClick={() => handleDownload(doc.fileUrl)} className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2 text-sm">
                      <Download className="w-4 h-4" />
                      <span>Télécharger</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="text-center mt-12">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Documentation en cours de développement
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Cette section sera régulièrement mise à jour avec de nouvelles documentations 
                techniques au fur et à mesure de ma formation en BTS SIO option SISR.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Documentation;