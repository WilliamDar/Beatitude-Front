import React, { useState } from 'react';
import { UserPlus, Check, Users, Award, Handshake, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from '../components/common/SEOHead';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';

const Member: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    graduationYear: '',
    currentProfession: '',
    company: '',
    motivation: '',
    agreeToTerms: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const benefits = [
    {
      icon: Users,
      title: 'Réseau Professionnel',
      description: 'Accès à un réseau de plus de 500 professionnels dans tous les secteurs d\'activité'
    },
    {
      icon: Award,
      title: 'Formations & Conférences',
      description: 'Participation privilégiée aux séminaires, formations et événements de l\'association'
    },
    {
      icon: Handshake,
      title: 'Mentorat & Parrainage',
      description: 'Possibilité de bénéficier ou de participer aux programmes de mentorat'
    },
    {
      icon: Heart,
      title: 'Actions Solidaires',
      description: 'Participation aux projets caritatifs et initiatives de développement communautaire'
    }
  ];

  const membershipTypes = [
    {
      name: 'Membre Actif',
      price: '25 000 FCFA/an',
      features: [
        'Participation aux assemblées générales',
        'Accès à tous les événements',
        'Répertoire des membres',
        'Newsletter mensuelle',
        'Programme de mentorat'
      ],
      popular: true
    },
    {
      name: 'Membre Bienfaiteur',
      price: '100 000 FCFA/an',
      features: [
        'Tous les avantages du membre actif',
        'Invitation aux événements VIP',
        'Reconnaissance spéciale',
        'Participation au conseil consultatif',
        'Soutien privilégié aux projets'
      ],
      popular: false
    },
    {
      name: 'Membre Étudiant',
      price: '5 000 FCFA/an',
      features: [
        'Accès aux formations',
        'Programme de mentorat prioritaire',
        'Aide à l\'orientation',
        'Réseau jeunes diplômés',
        'Tarifs préférentiels événements'
      ],
      popular: false
    }
  ];

  const graduationYears = Array.from({ length: 30 }, (_, i) => {
    const year = new Date().getFullYear() - i;
    return { value: year.toString(), label: year.toString() };
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est obligatoire';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Le nom est obligatoire';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est obligatoire';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Le téléphone est obligatoire';
    }

    if (!formData.graduationYear) {
      newErrors.graduationYear = 'L\'année de promotion est obligatoire';
    }

    if (!formData.currentProfession.trim()) {
      newErrors.currentProfession = 'La profession actuelle est obligatoire';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'Vous devez accepter les conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulation d'envoi
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitted(true);
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <>
        <SEOHead title="Candidature envoyée - Devenir membre" />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
          <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Candidature Envoyée !
            </h2>
            <p className="text-gray-600 mb-6">
              Merci pour votre candidature. Notre équipe l'examinera et vous contactera dans les plus brefs délais.
            </p>
            <Button to="/" variant="primary">
              Retour à l'accueil
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEOHead 
        title={t('member.title')}
        description="Rejoignez l'AMAEB et bénéficiez d'un réseau professionnel solide, de formations et de programmes de mentorat"
        keywords="AMAEB, adhésion, membre, réseau professionnel, formation, mentorat"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-green-700 to-green-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('member.title')}
              </h1>
              <p className="text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
                {t('member.subtitle')} et bénéficiez d'un réseau professionnel solide, de formations exclusives et d'opportunités de développement.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Pourquoi Devenir Membre ?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez tous les avantages exclusifs offerts à nos membres.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center p-6 rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <benefit.icon className="w-8 h-8 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership Types */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Types d'Adhésion
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Choisissez la formule d'adhésion qui correspond le mieux à votre situation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {membershipTypes.map((type, index) => (
                <div key={index} className={`bg-white p-8 rounded-lg shadow-md relative ${type.popular ? 'ring-2 ring-green-500 transform scale-105' : ''}`}>
                  {type.popular && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Populaire
                      </span>
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{type.name}</h3>
                    <div className="text-3xl font-bold text-green-600 mb-1">{type.price}</div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {type.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant={type.popular ? "primary" : "outline"}
                    className="w-full"
                    onClick={() => document.getElementById('membership-form')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Choisir cette formule
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership Form */}
        <section id="membership-form" className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Formulaire d'Adhésion
              </h2>
              <p className="text-lg text-gray-600">
                Remplissez ce formulaire pour soumettre votre candidature d'adhésion.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-gray-50 p-8 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <FormField
                  id="firstName"
                  name="firstName"
                  label={t('member.form.firstname')}
                  type="text"
                  value={formData.firstName}
                  onChange={(value) => handleInputChange('firstName', value)}
                  required
                  error={errors.firstName}
                />

                <FormField
                  id="lastName"
                  name="lastName"
                  label={t('member.form.lastname')}
                  type="text"
                  value={formData.lastName}
                  onChange={(value) => handleInputChange('lastName', value)}
                  required
                  error={errors.lastName}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <FormField
                  id="email"
                  name="email"
                  label={t('member.form.email')}
                  type="email"
                  value={formData.email}
                  onChange={(value) => handleInputChange('email', value)}
                  required
                  error={errors.email}
                />

                <FormField
                  id="phone"
                  name="phone"
                  label={t('member.form.phone')}
                  type="tel"
                  value={formData.phone}
                  onChange={(value) => handleInputChange('phone', value)}
                  required
                  error={errors.phone}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <FormField
                  id="graduationYear"
                  name="graduationYear"
                  label={t('member.form.year')}
                  type="select"
                  value={formData.graduationYear}
                  onChange={(value) => handleInputChange('graduationYear', value)}
                  options={graduationYears}
                  required
                  error={errors.graduationYear}
                  placeholder="Sélectionnez votre année"
                />

                <FormField
                  id="currentProfession"
                  name="currentProfession"
                  label={t('member.form.profession')}
                  type="text"
                  value={formData.currentProfession}
                  onChange={(value) => handleInputChange('currentProfession', value)}
                  required
                  error={errors.currentProfession}
                />
              </div>

              <FormField
                id="company"
                name="company"
                label="Entreprise/Organisation (optionnel)"
                type="text"
                value={formData.company}
                onChange={(value) => handleInputChange('company', value)}
                className="mb-6"
              />

              <FormField
                id="motivation"
                name="motivation"
                label={t('member.form.message')}
                type="textarea"
                value={formData.motivation}
                onChange={(value) => handleInputChange('motivation', value)}
                placeholder="Expliquez-nous vos motivations pour rejoindre l'AMAEB..."
                rows={4}
                className="mb-6"
              />

              <div className="mb-6">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }));
                      if (errors.agreeToTerms) {
                        setErrors(prev => ({ ...prev, agreeToTerms: '' }));
                      }
                    }}
                    className="mt-1 mr-3 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    J'accepte les <a href="/terms" className="text-green-600 hover:text-green-800 underline">conditions d'adhésion</a> et je consens au traitement de mes données personnelles conformément à notre <a href="/privacy" className="text-green-600 hover:text-green-800 underline">politique de confidentialité</a>.
                    <span className="text-red-500 ml-1">*</span>
                  </span>
                </label>
                {errors.agreeToTerms && (
                  <p className="mt-1 text-sm text-red-600">{errors.agreeToTerms}</p>
                )}
              </div>

              <Button 
                type="submit"
                variant="success"
                size="lg"
                icon={UserPlus}
                loading={isSubmitting}
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? 'Envoi en cours...' : t('member.form.submit')}
              </Button>
            </form>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-green-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Besoin d'Aide ?
            </h2>
            <p className="text-gray-600 mb-6">
              Notre équipe est disponible pour répondre à toutes vos questions sur l'adhésion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/contact" variant="outline">
                Nous contacter
              </Button>
              <Button href="mailto:adhesion@amaeb.org" variant="primary">
                adhesion@amaeb.org
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Member;