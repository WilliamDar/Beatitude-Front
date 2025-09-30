import React, { useState } from 'react';
import { Calendar, User, Tag, Search, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from '../components/common/SEOHead';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const News: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const articles = [
    {
      id: 1,
      title: 'Cérémonie de remise des bourses d\'études 2024',
      excerpt: 'L\'AMAEB a organisé sa cérémonie annuelle de remise de bourses, permettant à 20 étudiants méritants de poursuivre leurs études supérieures.',
      content: 'Cette année, l\'AMAEB a pu attribuer 20 bourses d\'études grâce à la générosité de ses membres et partenaires. La cérémonie s\'est déroulée en présence des bénéficiaires, de leurs familles et du bureau exécutif de l\'association.',
      author: 'Marie-Claire Essomba',
      date: '2024-03-15',
      category: 'Éducation',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=600',
      featured: true
    },
    {
      id: 2,
      title: 'Lancement du nouveau programme de mentorat professionnel',
      excerpt: 'Un programme innovant qui met en relation les jeunes diplômés avec des professionnels expérimentés pour un accompagnement personnalisé.',
      content: 'Ce programme révolutionnaire vise à faciliter l\'insertion professionnelle des jeunes diplômés en leur offrant un accompagnement sur mesure par des mentors expérimentés.',
      author: 'Dr. Paul Mbarga',
      date: '2024-03-08',
      category: 'Mentorat',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600',
      featured: false
    },
    {
      id: 3,
      title: 'Assemblée générale 2024 : bilan et perspectives',
      excerpt: 'Retour sur l\'assemblée générale annuelle qui a réuni plus de 200 membres pour faire le bilan des actions 2023 et présenter les projets 2024.',
      content: 'L\'assemblée générale s\'est tenue le 1er mars 2024 avec une participation record de plus de 200 membres. Les projets 2024 promettent d\'être ambitieux.',
      author: 'Jean-Baptiste Ngono',
      date: '2024-03-01',
      category: 'Événement',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
      featured: false
    },
    {
      id: 4,
      title: 'Partenariat avec l\'Université de Douala',
      excerpt: 'Signature d\'un accord de partenariat stratégique pour renforcer l\'accompagnement des étudiants et faciliter leur insertion professionnelle.',
      content: 'Ce partenariat historique avec l\'Université de Douala ouvre de nouvelles perspectives pour nos programmes d\'accompagnement étudiant.',
      author: 'Sylvie Ateba',
      date: '2024-02-20',
      category: 'Partenariat',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600',
      featured: false
    },
    {
      id: 5,
      title: 'Formation en entrepreneuriat pour les jeunes diplômés',
      excerpt: 'Organisation d\'un séminaire de formation intensive sur l\'entrepreneuriat, destiné à encourager la création d\'entreprises par les jeunes.',
      content: 'Cette formation de 3 jours a rassemblé 50 participants désireux d\'apprendre les bases de la création d\'entreprise et du développement commercial.',
      author: 'Marie-Claire Essomba',
      date: '2024-02-10',
      category: 'Formation',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
      featured: false
    },
    {
      id: 6,
      title: 'Action solidaire COVID-19 : bilan final',
      excerpt: 'Clôture de notre action solidaire COVID-19 qui a permis de soutenir plus de 200 familles durant la période difficile de la pandémie.',
      content: 'Grâce à la mobilisation exceptionnelle de nos membres, nous avons pu distribuer des vivres et fournitures essentielles à 200 familles nécessiteuses.',
      author: 'Dr. Paul Mbarga',
      date: '2024-01-25',
      category: 'Solidarité',
      image: 'https://images.pexels.com/photos/3992933/pexels-photo-3992933.jpeg?auto=compress&cs=tinysrgb&w=600',
      featured: false
    }
  ];

  const categories = ['Éducation', 'Mentorat', 'Événement', 'Partenariat', 'Formation', 'Solidarité'];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = filteredArticles.filter(article => !article.featured);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <>
      <SEOHead 
        title={t('news.title')}
        description="Suivez toutes les actualités de l'AMAEB : événements, projets, témoignages et nouvelles de notre communauté d'anciens élèves"
        keywords="AMAEB, actualités, événements, news, témoignages, projets, communauté"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-800 to-blue-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('news.title')}
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Restez informé de toutes les actualités, événements et initiatives de l'AMAEB. Découvrez comment notre communauté grandit et évolue.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher un article..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Toutes les catégories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        {featuredArticle && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  À la Une
                </h2>
              </div>
              
              <Card
                title={featuredArticle.title}
                description={featuredArticle.excerpt}
                image={featuredArticle.image}
                imageAlt={featuredArticle.title}
                date={formatDate(featuredArticle.date)}
                category={featuredArticle.category}
                to={`/news/${featuredArticle.id}`}
                variant="featured"
                className="max-w-4xl mx-auto"
              >
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="w-4 h-4 mr-1" />
                    <span>{featuredArticle.author}</span>
                  </div>
                  <Button variant="primary" size="sm">
                    {t('news.readmore')}
                  </Button>
                </div>
              </Card>
            </div>
          </section>
        )}

        {/* Articles Grid */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Toutes les Actualités
              </h2>
              {filteredArticles.length > 0 && (
                <p className="text-lg text-gray-600">
                  {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''} trouvé{filteredArticles.length > 1 ? 's' : ''}
                </p>
              )}
            </div>

            {filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Aucun article trouvé
                </h3>
                <p className="text-gray-600 mb-6">
                  Essayez de modifier vos critères de recherche ou de filtrage.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('');
                  }}
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularArticles.map((article) => (
                  <Card
                    key={article.id}
                    title={article.title}
                    description={article.excerpt}
                    image={article.image}
                    imageAlt={article.title}
                    date={formatDate(article.date)}
                    category={article.category}
                    to={`/news/${article.id}`}
                  >
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="w-4 h-4 mr-1" />
                        <span className="truncate">{article.author}</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Lire
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Restez Informé
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Recevez nos dernières actualités directement dans votre boîte mail.
            </p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
                required
              />
              <Button 
                type="submit"
                variant="secondary"
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                S'abonner
              </Button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
};

export default News;