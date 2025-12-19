import React from 'react';
import { Edit2, Save, X } from 'lucide-react';

const BTSSIOOptions = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [content, setContent] = React.useState(
    `Le BTS Services Informatiques aux Organisations (SIO) propose deux options principales:

Option SISR (Solutions d'Infrastructure, Systèmes et Réseaux):
Orientée vers l'infrastructure IT, les systèmes serveurs, les réseaux et la sécurité des systèmes d'information. Cette option forme des professionnels capables de concevoir, mettre en place et maintenir l'infrastructure informatique d'une organisation.

Option SLAM (Solutions Logicielles et Applications Métier):
Orientée vers le développement d'applications métier, les logiciels et les services web. Cette option prépare les étudiants au développement de solutions logicielles adaptées aux besoins spécifiques des organisations.

Compétences communes:
- Gestion de projets informatiques
- Support utilisateur
- Sécurité de l'information
- Administration d'infrastructure ou développement selon l'option
- Communication et travail en équipe`
  );
  const [tempContent, setTempContent] = React.useState(content);

  const handleEdit = () => {
    setIsEditing(true);
    setTempContent(content);
  };

  const handleSave = () => {
    setContent(tempContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <section id="bts-sio-options" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Présentation des options du BTS SIO
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>

          {/* Content Card */}
          <div className="bg-gray-50 rounded-xl shadow-lg overflow-hidden">
            {isEditing ? (
              <div className="p-8">
                <textarea
                  value={tempContent}
                  onChange={(e) => setTempContent(e.target.value)}
                  className="w-full h-96 p-4 border-2 border-blue-500 rounded-lg focus:outline-none focus:border-blue-700 resize-none"
                  placeholder="Entrez votre contenu ici..."
                />
                <div className="flex gap-4 mt-6 justify-end">
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-6 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                  >
                    <X className="w-4 h-4" />
                    Annuler
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    <Save className="w-4 h-4" />
                    Enregistrer
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8">
                <div className="prose prose-lg max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed mb-8">
                  {content}
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={handleEdit}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    <Edit2 className="w-4 h-4" />
                    Modifier
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BTSSIOOptions;
