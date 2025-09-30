import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEOHead from '../components/common/SEOHead';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.info.address'),
      content: ['BP 123, Douala', 'Cameroun'],
      color: 'text-blue-600'
    },
    {
      icon: Phone,
      title: t('contact.info.phone'),
      content: ['+237 6XX XXX XXX', '+237 6YY YYY YYY'],
      color: 'text-green-600'
    },
    {
      icon: Mail,
      title: t('contact.info.email'),
      content: ['contact@amaeb.org', 'president@amaeb.org'],
      color: 'text-purple-600'
    },
    {
      icon: Clock,
      title: 'Horaires',
      content: ['Lun - Ven: 8h - 17h', 'Sam: 8h - 12h'],
      color: 'text-orange-600'
    }
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/amaeb',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/company/amaeb',
      color: 'bg-blue-700 hover:bg-blue-800'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: 'https://wa.me/237XXXXXXX',
      color: 'bg-green-600 hover:bg-green-700'
    }
  ];

  const officeLocations = [
    {
      city: 'Douala',
      address: 'Quartier Bonanjo, BP 123',
      type: 'Siège principal',
      contact: '+237 6XX XXX XXX'
    },
    {
      city: 'Yaoundé',
      address: 'Quartier Bastos',
      type: 'Antenne régionale',
      contact: '+237 6YY YYY YYY'
    },
    {
      city: 'Bafoussam',
      address: 'Centre-ville',
      type: 'Point de contact',
      contact: '+237 6ZZ ZZZ ZZZ'
    }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est obligatoire';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est obligatoire';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Le sujet est obligatoire';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Le message est obligatoire';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Le message doit contenir au moins 10 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulation d'envoi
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
        <SEOHead title="Message envoyé - Contact" />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
          <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Message Envoyé !
            </h2>
            <p className="text-gray-600 mb-6">
              Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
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
        title={t('contact.title')}
        description="Contactez l'AMAEB pour toute question ou demande d'information. Nous sommes à votre écoute."
        keywords="AMAEB, contact, adresse, téléphone, email, nous contacter"
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-700 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('contact.title')}
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                {t('contact.subtitle')}. Notre équipe est à votre disposition pour répondre à toutes vos questions.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => (
                <div key={index} className="text-center p-6 rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center`}>
                      <info.icon className={`w-8 h-8 ${info.color}`} />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.content.map((line, lineIndex) => (
                      <p key={lineIndex} className="text-gray-600 text-sm">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Suivez-nous sur les Réseaux Sociaux
              </h2>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 ${social.color} text-white rounded-full flex items-center justify-center transition-colors`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Envoyez-nous un Message
                </h2>
                <p className="text-gray-600">
                  Remplissez ce formulaire et nous vous répondrons rapidement.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <FormField
                    id="contactName"
                    name="contactName"
                    label={t('contact.form.name')}
                    type="text"
                    value={formData.name}
                    onChange={(value) => handleInputChange('name', value)}
                    required
                    error={errors.name}
                  />

                  <FormField
                    id="contactEmail"
                    name="contactEmail"
                    label={t('contact.form.email')}
                    type="email"
                    value={formData.email}
                    onChange={(value) => handleInputChange('email', value)}
                    required
                    error={errors.email}
                  />
                </div>

                <FormField
                  id="contactSubject"
                  name="contactSubject"
                  label={t('contact.form.subject')}
                  type="text"
                  value={formData.subject}
                  onChange={(value) => handleInputChange('subject', value)}
                  required
                  error={errors.subject}
                  className="mb-6"
                />

                <FormField
                  id="contactMessage"
                  name="contactMessage"
                  label={t('contact.form.message')}
                  type="textarea"
                  value={formData.message}
                  onChange={(value) => handleInputChange('message', value)}
                  placeholder="Décrivez votre demande ou question..."
                  rows={6}
                  required
                  error={errors.message}
                  className="mb-8"
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={Send}
                  loading={isSubmitting}
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? 'Envoi en cours...' : t('contact.form.submit')}
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nos Bureaux
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                L'AMAEB dispose de plusieurs points de contact à travers le pays pour mieux vous servir.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {officeLocations.map((location, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{location.city}</h3>
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-3">
                    {location.type}
                  </span>
                  <p className="text-gray-600 mb-2">{location.address}</p>
                  <p className="text-gray-800 font-medium">{location.contact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Questions Fréquentes
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Vous avez une question ? Consultez notre section FAQ ou contactez-nous directement.
              Notre équipe se fera un plaisir de vous aider.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/faq" variant="outline">
                Consulter la FAQ
              </Button>
              <Button href="tel:+237XXXXXXX" variant="primary" icon={Phone}>
                Nous appeler
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;