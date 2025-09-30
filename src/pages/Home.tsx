import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Target, Award, Heart, BookOpen, UserPlus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from '../components/common/SEOHead';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Home: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    { number: '500+', label: t('home.stats.members'), icon: Users },
    { number: '25', label: t('home.stats.projects'), icon: Target },
    { number: '15', label: t('home.stats.years'), icon: Award }
  ];

  const recentNews = [
    {
      id: 1,
      title: 'Remise des bourses d\'études 2024',
      description: 'Cérémonie de remise de bourses à 20 étudiants méritants de notre communauté.',
      date: '15 Mars 2024',
      category: 'Éducation',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: 'Nouveau programme de mentorat',
      description: 'Lancement d\'un programme de mentorat pour accompagner les jeunes diplômés.',
      date: '8 Mars 2024',
      category: 'Mentorat',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      title: 'Assemblée générale annuelle',
      description: 'Retour sur l\'assemblée générale et présentation des projets 2024.',
      date: '1 Mars 2024',
      category: 'Événement',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const testimonials = [
    {
      name: 'Marie Dubois',
      role: 'Promotion 2015',
      content: 'L\'AMAEB m\'a aidé à trouver ma voie professionnelle grâce au programme de mentorat. Une communauté solidaire et bienveillante.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      name: 'Jean-Claude Mbarga',
      role: 'Promotion 2010',
      content: 'Être membre de l\'AMAEB, c\'est participer au développement de notre région et soutenir les générations futures.',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  return (
    <>
      <SEOHead 
        title={t('nav.home')}
        description={t('home.hero.subtitle')}
        keywords="AMAEB, anciens élèves, Notre Dame des Béatitudes, éducation, Cameroun"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                {t('home.hero.title')}
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-4xl mx-auto leading-relaxed">
                {t('home.hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  to="/member" 
                  variant="success" 
                  size="lg"
                  icon={UserPlus}
                  className="text-lg px-8 py-4"
                >
                  {t('home.hero.cta.member')}
                </Button>
                <Button 
                  to="/donate" 
                  variant="outline" 
                  size="lg"
                  icon={Heart}
                  className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-blue-800"
                >
                  {t('home.hero.cta.donate')}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <stat.icon className="w-8 h-8 text-blue-700" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {t('about.mission.title')}
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {t('about.mission.text')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start space-x-3">
                    <BookOpen className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Éducation</h3>
                      <p className="text-sm text-gray-600">Soutien à l'excellence académique</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Solidarité</h3>
                      <p className="text-sm text-gray-600">Entraide entre anciens élèves</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Button to="/about" icon={ArrowRight} iconPosition="right">
                    {t('btn.readmore')}
                  </Button>
                </div>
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

        {/* News Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t('home.news.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez nos dernières actualités et les événements marquants de notre communauté.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {recentNews.map((article) => (
                <Card
                  key={article.id}
                  title={article.title}
                  description={article.description}
                  image={article.image}
                  imageAlt={article.title}
                  date={article.date}
                  category={article.category}
                  to={`/news/${article.id}`}
                >
                  <Button variant="outline" size="sm">
                    {t('home.news.readmore')}
                  </Button>
                </Card>
              ))}
            </div>
            
            <div className="text-center">
              <Button to="/news" variant="primary" icon={ArrowRight} iconPosition="right">
                Voir toutes les actualités
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t('home.testimonial.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez les expériences de nos membres et leur impact dans la communauté.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-md">
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Rejoignez notre communauté
            </h2>
            <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
              Ensemble, construisons l'avenir de l'éducation et soutenons les générations futures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                to="/member" 
                variant="secondary" 
                size="lg"
                icon={UserPlus}
                className="bg-white text-green-700 hover:bg-gray-100"
              >
                {t('nav.member')}
              </Button>
              <Button 
                to="/contact" 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-green-700"
              >
                {t('nav.contact')}
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;