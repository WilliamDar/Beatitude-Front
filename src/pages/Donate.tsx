import React, { useState } from 'react';
import { Heart, CreditCard, Shield, Users, BookOpen, Handshake, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from '../components/common/SEOHead';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';

const Donate: React.FC = () => {
  const { t } = useLanguage();
  const [selectedAmount, setSelectedAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const predefinedAmounts = [
    { value: '10000', label: '10 000 FCFA' },
    { value: '25000', label: '25 000 FCFA' },
    { value: '50000', label: '50 000 FCFA' },
    { value: '100000', label: '100 000 FCFA' },
    { value: '250000', label: '250 000 FCFA' },
    { value: 'custom', label: 'Autre montant' }
  ];

  const impactExamples = [
    {
      amount: '10 000 FCFA',
      impact: 'Fournitures scolaires pour un étudiant',
      icon: BookOpen
    },
    {
      amount: '25 000 FCFA',
      impact: 'Frais d\'inscription universitaire',
      icon: Users
    },
    {
      amount: '50 000 FCFA',
      impact: 'Bourse partielle pour un trimestre',
      icon: Heart
    },
    {
      amount: '100 000 FCFA',
      impact: 'Formation complète en entrepreneuriat',
      icon: Handshake
    }
  ];

  const projects = [
    {
      title: 'Programme de Bourses 2024',
      description: 'Soutien aux étudiants méritants issus de familles modestes pour poursuivre leurs études supérieures.',
      target: '5 000 000 FCFA',
      raised: '2 800 000 FCFA',
      percentage: 56,
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'Centre de Formation Digitale',
      description: 'Création d\'un centre de formation aux métiers du numérique pour les jeunes diplômés.',
      target: '10 000 000 FCFA',
      raised: '4 200 000 FCFA',
      percentage: 42,
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'Aide d\'Urgence Familles',
      description: 'Soutien alimentaire et médical aux familles d\'anciens élèves en difficulté.',
      target: '2 000 000 FCFA',
      raised: '1 650 000 FCFA',
      percentage: 83,
      image: 'https://images.pexels.com/photos/3992933/pexels-photo-3992933.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const handleAmountSelect = (amount: string) => {
    setSelectedAmount(amount);
    if (amount !== 'custom') {
      setCustomAmount('');
    }
  };

  const getCurrentAmount = () => {
    if (selectedAmount === 'custom') {
      return customAmount;
    }
    return selectedAmount;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const amount = getCurrentAmount();
    if (!amount || !donorInfo.name || !donorInfo.email) {
      setIsSubmitting(false);
      return;
    }

    // Simulation de redirection vers une plateforme de paiement
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      // Ici, on redirigerait vers la plateforme de paiement
      alert(`Redirection vers le paiement sécurisé pour ${parseInt(amount).toLocaleString()} FCFA`);
    } catch (error) {
      console.error('Erreur lors du don:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead 
        title={t('donate.title')}
        description="Soutenez les actions de l'AMAEB par votre don. Aidez-nous à financer les bourses d'études et projets communautaires"
        keywords="AMAEB, don, soutien, bourses, projets, aide financière"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-700 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
                  <Heart className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('donate.title')}
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                {t('donate.subtitle')} et contribuez au développement éducatif de notre communauté. Chaque don compte et fait la différence.
              </p>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                L'Impact de Votre Don
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez comment votre contribution peut transformer des vies et soutenir l'éducation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {impactExamples.map((example, index) => (
                <div key={index} className="text-center p-6 border border-gray-100 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <example.icon className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-lg font-bold text-blue-600 mb-2">{example.amount}</div>
                  <p className="text-gray-600 text-sm">{example.impact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Donation Form */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Faire un Don
                </h2>
                <p className="text-gray-600">
                  Choisissez le montant de votre contribution et remplissez vos informations.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Amount Selection */}
                <div className="mb-8">
                  <label className="block text-lg font-medium text-gray-700 mb-4">
                    {t('donate.amount.label')}
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {predefinedAmounts.map((amount) => (
                      <button
                        key={amount.value}
                        type="button"
                        onClick={() => handleAmountSelect(amount.value)}
                        className={`p-4 border-2 rounded-lg text-center transition-colors ${
                          selectedAmount === amount.value
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-200 hover:border-blue-300 text-gray-700'
                        }`}
                      >
                        {amount.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                {selectedAmount === 'custom' && (
                  <div className="mb-8">
                    <FormField
                      id="customAmount"
                      name="customAmount"
                      label={t('donate.amount.custom')}
                      type="number"
                      value={customAmount}
                      onChange={setCustomAmount}
                      placeholder="Entrez votre montant en FCFA"
                      required={selectedAmount === 'custom'}
                    />
                  </div>
                )}

                {/* Donor Information */}
                <div className="mb-8">
                  <h3 className="text-lg font-medium text-gray-700 mb-4">
                    Vos Informations
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      id="donorName"
                      name="donorName"
                      label={t('donate.form.name')}
                      type="text"
                      value={donorInfo.name}
                      onChange={(value) => setDonorInfo(prev => ({ ...prev, name: value }))}
                      required
                    />
                    <FormField
                      id="donorEmail"
                      name="donorEmail"
                      label={t('donate.form.email')}
                      type="email"
                      value={donorInfo.email}
                      onChange={(value) => setDonorInfo(prev => ({ ...prev, email: value }))}
                      required
                    />
                  </div>
                  <FormField
                    id="donorMessage"
                    name="donorMessage"
                    label="Message (optionnel)"
                    type="textarea"
                    value={donorInfo.message}
                    onChange={(value) => setDonorInfo(prev => ({ ...prev, message: value }))}
                    placeholder="Dites-nous ce qui vous motive à soutenir l'AMAEB..."
                    rows={3}
                    className="mt-6"
                  />
                </div>

                {/* Security Notice */}
                <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start">
                    <Shield className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-green-800">
                      <p className="font-medium mb-1">Paiement 100% Sécurisé</p>
                      <p>Vos données sont protégées par un cryptage SSL et nous ne stockons aucune information bancaire.</p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={CreditCard}
                  loading={isSubmitting}
                  disabled={!getCurrentAmount() || !donorInfo.name || !donorInfo.email || isSubmitting}
                  className="w-full"
                >
                  {isSubmitting 
                    ? 'Redirection en cours...' 
                    : getCurrentAmount() 
                      ? `${t('donate.form.submit')} - ${parseInt(getCurrentAmount()).toLocaleString()} FCFA`
                      : t('donate.form.submit')
                  }
                </Button>

                <p className="text-center text-sm text-gray-500 mt-4">
                  En cliquant sur "Procéder au paiement", vous serez redirigé vers notre plateforme de paiement sécurisée.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* Current Projects */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Projets en Cours
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez les projets que vos dons contribuent à financer.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-gray-50 rounded-lg overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Collecté: {project.raised}</span>
                        <span>Objectif: {project.target}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-right text-sm font-medium text-gray-700 mt-1">
                        {project.percentage}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tax Benefits */}
        <section className="py-16 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Avantages Fiscaux
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Votre don à l'AMAEB peut vous donner droit à des déductions fiscales selon la législation en vigueur. 
                Nous vous fournirons un reçu fiscal pour tous les dons supérieurs à 5 000 FCFA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button to="/contact" variant="outline">
                  Renseignements fiscaux
                </Button>
                <Button href="mailto:dons@amaeb.org" variant="primary">
                  dons@amaeb.org
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Donate;