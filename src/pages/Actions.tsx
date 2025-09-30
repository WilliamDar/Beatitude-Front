import React from 'react';
import { Users, BookOpen, Target, Handshake, Award, TrendingUp, Heart, Lightbulb } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from '../components/common/SEOHead';
import Button from '../components/common/Button';

const Actions: React.FC = () => {
  const { t } = useLanguage();

  const mainActions = [
    {
      icon: Users,
      title: t('actions.mentoring.title'),
      description: t('actions.mentoring.desc'),
      details: [
        'Accompagnement personnalisé des étudiants',
        'Coaching professionnel pour jeunes diplômés',
        'Sessions de networking régulières',
        'Suivi individuel sur 6 mois minimum'
      ],
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600',
      color: 'blue'
    },
    {
      icon: BookOpen,
      title: t('actions.orientation.title'),
      description: t('actions.orientation.desc'),
      details: [
        'Conseils d\'orientation académique',
        'Information sur les débouchés professionnels',
        'Ateliers de préparation aux concours',
        'Guidance pour choix d\'universités'
      ],
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=600',
      color: 'green'
    },
    {
      icon: Target,
      title: t('actions.projects.title'),
      description: t('actions.projects.desc'),
      details: [
        'Projets de développement communautaire',
        'Initiatives d\'aide aux familles démunies',
        'Programmes de bourses d\'études',
        'Actions de solidarité locales'
      ],
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600',
      color: 'purple'
    }
  ];

  const additionalPrograms = [
    {
      icon: Award,
      title: 'Programme de Bourses',
      description: 'Attribution de bourses d\'études aux étudiants méritants issus de familles modestes',
      stats: '20 bourses/an'
    },
    {
      icon: Handshake,
      title: 'Partenariats Entreprises',
      description: 'Développement de partenariats avec les entreprises pour faciliter l\'insertion professionnelle',
      stats: '15 partenaires'
    },
    {
      icon: TrendingUp,
      title: 'Formation Continue',
      description: 'Organisation de séminaires et formations pour le développement des compétences',
      stats: '8 formations/an'
    },
    {
      icon: Heart,
      title: 'Actions Caritatives',
      description: 'Soutien aux familles en difficulté et actions humanitaires dans la communauté',
      stats: '50 familles aidées'
    }
  ];

  const successStories = [
    {
      name: 'Programme Mentorat 2023',
      description: '85% des participants ont trouvé un emploi dans les 6 mois',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Bourses d\'Excellence',
      description: '20 étudiants soutenus dans leurs études supérieures',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Projet Solidarité COVID-19',
      description: '200 familles soutenues durant la pandémie',
      image: 'https://images.pexels.com/photos/3992933/pexels-photo-3992933.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-600 text-white',
      green: 'bg-green-600 text-white',
      purple: 'bg-purple-600 text-white'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <>
      <SEOHead 
        title={t('actions.title')}
        description="Découvrez toutes les actions de l'AMAEB : mentorat, orientation académique, projets communautaires et partenariats"
        keywords="AMAEB, actions, mentorat, orientation, projets, partenariats, bourses, formation"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-green-700 to-green-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('actions.title')}
              </h1>
              <p className="text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
                Découvrez comment l'AMAEB agit concrètement pour soutenir l'éducation, l'insertion professionnelle et le développement de notre communauté.
              </p>
            </div>
          </div>
        </section>

        {/* Main Actions */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nos Actions Principales
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Trois piliers d'action qui définissent notre engagement envers la communauté éducative.
              </p>
            </div>

            <div className="space-y-16">
              {mainActions.map((action, index) => (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center mb-6">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mr-4 ${getColorClasses(action.color)}`}>
                        <action.icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{action.title}</h3>
                    </div>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {action.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {action.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="primary" icon={Lightbulb}>
                      En savoir plus
                    </Button>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <img
                      src={action.image}
                      alt={action.title}
                      className="rounded-lg shadow-xl w-full"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Programs */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Programmes Complémentaires
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Des initiatives supplémentaires qui renforcent notre impact dans la communauté.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {additionalPrograms.map((program, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <program.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                      <span className="inline-block bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-3">
                        {program.stats}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{program.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nos Réussites
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Quelques exemples concrets de l'impact positif de nos actions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {successStories.map((story, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-lg border border-blue-100">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                    loading="lazy"
                  />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{story.name}</h3>
                  <p className="text-gray-600 text-sm">{story.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Numbers */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Notre Impact en Chiffres
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Des résultats concrets qui témoignent de notre engagement.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Membres actifs</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">150</div>
                <div className="text-blue-100">Jeunes accompagnés</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">75</div>
                <div className="text-blue-100">Bourses attribuées</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">25</div>
                <div className="text-blue-100">Projets réalisés</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Participez à Nos Actions
            </h2>
            <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
              Que vous souhaitiez bénéficier de nos programmes ou y contribuer, il y a une place pour vous dans l'AMAEB.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                to="/member" 
                variant="secondary" 
                size="lg"
                icon={Users}
                className="bg-white text-green-700 hover:bg-gray-100"
              >
                Devenir membre
              </Button>
              <Button 
                to="/contact" 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-green-700"
              >
                Nous contacter
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Actions;