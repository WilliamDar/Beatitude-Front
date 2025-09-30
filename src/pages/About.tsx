import React from 'react';
import { Users, Target, Heart, Award, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from '../components/common/SEOHead';
import Card from '../components/common/Card';

const About: React.FC = () => {
  const { t } = useLanguage();

  const teamMembers = [
    {
      name: 'Dr. Paul Mbarga',
      role: 'Président',
      description: 'Ancien élève promotion 1995, Médecin spécialiste',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Marie-Claire Essomba',
      role: 'Vice-Présidente',
      description: 'Promotion 2000, Directrice d\'entreprise',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Jean-Baptiste Ngono',
      role: 'Secrétaire Général',
      description: 'Promotion 1998, Avocat au Barreau du Cameroun',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Sylvie Ateba',
      role: 'Trésorière',
      description: 'Promotion 2005, Expert-comptable',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300',
      linkedin: 'https://linkedin.com'
    }
  ];

  const milestones = [
    {
      year: '2009',
      title: 'Création de l\'AMAEB',
      description: 'Fondation officielle de l\'association par la première promotion d\'anciens élèves'
    },
    {
      year: '2012',
      title: 'Premier programme de bourses',
      description: 'Lancement du programme de bourses d\'études pour les étudiants méritants'
    },
    {
      year: '2015',
      title: 'Expansion régionale',
      description: 'Ouverture de sections dans les principales villes du pays'
    },
    {
      year: '2018',
      title: 'Programme de mentorat',
      description: 'Création du programme de mentorat professionnel pour les jeunes diplômés'
    },
    {
      year: '2020',
      title: 'Transformation digitale',
      description: 'Modernisation des outils et création de la plateforme en ligne'
    },
    {
      year: '2024',
      title: 'Nouveau site web',
      description: 'Lancement du nouveau site web et des outils de communication modernes'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Solidarité',
      description: 'L\'entraide et le soutien mutuel sont au cœur de nos actions'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans l\'éducation et le développement personnel'
    },
    {
      icon: Users,
      title: 'Communauté',
      description: 'Nous renforçons les liens entre anciens élèves et générations futures'
    },
    {
      icon: Award,
      title: 'Intégrité',
      description: 'Nous agissons avec transparence et respect des valeurs éthiques'
    }
  ];

  return (
    <>
      <SEOHead 
        title={t('about.title')}
        description="Découvrez l'histoire, la mission et l'équipe de l'AMAEB - Association des Anciens Élèves du Collège Notre Dame des Béatitudes"
        keywords="AMAEB, histoire, mission, équipe, bureau exécutif, Notre Dame des Béatitudes"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-800 to-blue-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('about.title')}
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Découvrez notre histoire, notre mission et les personnes qui font vivre notre communauté d'anciens élèves depuis plus de 15 ans.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {t('about.mission.title')}
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  L'AMAEB œuvre pour maintenir et renforcer les liens entre les anciens élèves du Collège Notre Dame des Béatitudes, tout en soutenant activement le développement éducatif et social de notre communauté.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Notre association s'engage à promouvoir l'excellence académique, l'entraide professionnelle et la solidarité entre les générations d'anciens élèves, créant ainsi un réseau solide au service de l'éducation et du développement.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Mission AMAEB"
                  className="rounded-lg shadow-xl w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nos Valeurs
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Les principes qui guident nos actions et définissent notre identité en tant qu'association.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <value.icon className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t('about.history.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Retracez les étapes importantes de notre développement depuis notre création.
              </p>
            </div>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-blue-200"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className="relative mb-12">
                  <div className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    {/* Content */}
                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600">
                        <div className="flex items-center mb-2">
                          <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                          <span className="text-sm font-semibold text-blue-600">{milestone.year}</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.title}</h3>
                        <p className="text-gray-600 text-sm">{milestone.description}</p>
                      </div>
                    </div>
                    
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t('about.team.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Rencontrez les membres du bureau exécutif qui dirigent et orientent les actions de l'AMAEB.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-4">{member.description}</p>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                        </svg>
                        LinkedIn
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Notre Siège
                </h2>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  L'AMAEB est basée à Douala, au cœur de la région économique du Cameroun, nous permettant de mieux servir notre communauté d'anciens élèves.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-6 h-6 text-blue-200 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Adresse</p>
                      <p className="text-blue-100">BP 123, Douala, Cameroun</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="w-6 h-6 text-blue-200 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Couverture</p>
                      <p className="text-blue-100">Sections dans 5 villes du pays</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Siège AMAEB"
                  className="rounded-lg shadow-xl w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;