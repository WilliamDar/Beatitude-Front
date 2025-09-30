import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Dictionnaire de traductions
const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'Qui sommes-nous ?',
    'nav.actions': 'Nos actions',
    'nav.news': 'Actualités',
    'nav.member': 'Devenir membre',
    'nav.donate': 'Faire un don',
    'nav.contact': 'Contact',
    
    // Accueil
    'home.hero.title': 'Association des Anciens Élèves du Collège Notre Dame des Béatitudes',
    'home.hero.subtitle': 'Ensemble, soutenons l\'éducation et créons des opportunités pour les générations futures',
    'home.hero.cta.member': 'Devenir membre',
    'home.hero.cta.donate': 'Faire un don',
    'home.stats.members': 'Membres actifs',
    'home.stats.projects': 'Projets réalisés',
    'home.stats.years': 'Années d\'expérience',
    'home.news.title': 'Dernières actualités',
    'home.news.readmore': 'Lire la suite',
    'home.testimonial.title': 'Témoignages',
    
    // À propos
    'about.title': 'Qui sommes-nous ?',
    'about.mission.title': 'Notre Mission',
    'about.mission.text': 'L\'AMAEB œuvre pour maintenir les liens entre les anciens élèves et soutenir le développement de notre communauté éducative.',
    'about.history.title': 'Notre Histoire',
    'about.team.title': 'Bureau Exécutif',
    
    // Actions
    'actions.title': 'Nos Actions',
    'actions.mentoring.title': 'Mentorat',
    'actions.mentoring.desc': 'Accompagnement personnalisé des élèves et jeunes diplômés',
    'actions.orientation.title': 'Orientation Académique',
    'actions.orientation.desc': 'Conseils pour les choix d\'études et de carrière',
    'actions.projects.title': 'Projets Communautaires',
    'actions.projects.desc': 'Initiatives pour le développement de notre région',
    
    // Actualités
    'news.title': 'Actualités',
    'news.readmore': 'Lire l\'article complet',
    'news.date': 'Publié le',
    
    // Devenir membre
    'member.title': 'Devenir Membre',
    'member.subtitle': 'Rejoignez notre communauté d\'anciens élèves',
    'member.form.firstname': 'Prénom',
    'member.form.lastname': 'Nom',
    'member.form.email': 'Email',
    'member.form.phone': 'Téléphone',
    'member.form.year': 'Année de promotion',
    'member.form.profession': 'Profession actuelle',
    'member.form.message': 'Message (optionnel)',
    'member.form.submit': 'Envoyer ma candidature',
    
    // Don
    'donate.title': 'Faire un Don',
    'donate.subtitle': 'Soutenez nos actions et projets',
    'donate.amount.label': 'Montant du don',
    'donate.amount.custom': 'Montant personnalisé',
    'donate.form.name': 'Nom complet',
    'donate.form.email': 'Email',
    'donate.form.submit': 'Procéder au paiement',
    
    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'N\'hésitez pas à nous contacter',
    'contact.form.name': 'Nom',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Sujet',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Envoyer le message',
    'contact.info.address': 'Adresse',
    'contact.info.phone': 'Téléphone',
    'contact.info.email': 'Email',
    
    // Footer
    'footer.about': 'À propos',
    'footer.links': 'Liens utiles',
    'footer.social': 'Suivez-nous',
    'footer.rights': 'Tous droits réservés',
    
    // Boutons généraux
    'btn.readmore': 'En savoir plus',
    'btn.back': 'Retour',
    'btn.submit': 'Envoyer',
    'btn.cancel': 'Annuler',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.actions': 'Our Actions',
    'nav.news': 'News',
    'nav.member': 'Become Member',
    'nav.donate': 'Donate',
    'nav.contact': 'Contact',
    
    // Home
    'home.hero.title': 'Alumni Association of Notre Dame des Béatitudes College',
    'home.hero.subtitle': 'Together, let\'s support education and create opportunities for future generations',
    'home.hero.cta.member': 'Become a member',
    'home.hero.cta.donate': 'Make a donation',
    'home.stats.members': 'Active members',
    'home.stats.projects': 'Completed projects',
    'home.stats.years': 'Years of experience',
    'home.news.title': 'Latest News',
    'home.news.readmore': 'Read more',
    'home.testimonial.title': 'Testimonials',
    
    // About
    'about.title': 'About Us',
    'about.mission.title': 'Our Mission',
    'about.mission.text': 'AMAEB works to maintain connections between alumni and support the development of our educational community.',
    'about.history.title': 'Our History',
    'about.team.title': 'Executive Board',
    
    // Actions
    'actions.title': 'Our Actions',
    'actions.mentoring.title': 'Mentoring',
    'actions.mentoring.desc': 'Personalized support for students and young graduates',
    'actions.orientation.title': 'Academic Guidance',
    'actions.orientation.desc': 'Advice for study and career choices',
    'actions.projects.title': 'Community Projects',
    'actions.projects.desc': 'Initiatives for the development of our region',
    
    // News
    'news.title': 'News',
    'news.readmore': 'Read full article',
    'news.date': 'Published on',
    
    // Member
    'member.title': 'Become a Member',
    'member.subtitle': 'Join our alumni community',
    'member.form.firstname': 'First Name',
    'member.form.lastname': 'Last Name',
    'member.form.email': 'Email',
    'member.form.phone': 'Phone',
    'member.form.year': 'Graduation Year',
    'member.form.profession': 'Current Profession',
    'member.form.message': 'Message (optional)',
    'member.form.submit': 'Submit Application',
    
    // Donate
    'donate.title': 'Make a Donation',
    'donate.subtitle': 'Support our actions and projects',
    'donate.amount.label': 'Donation Amount',
    'donate.amount.custom': 'Custom Amount',
    'donate.form.name': 'Full Name',
    'donate.form.email': 'Email',
    'donate.form.submit': 'Proceed to Payment',
    
    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Feel free to contact us',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.info.address': 'Address',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    
    // Footer
    'footer.about': 'About',
    'footer.links': 'Useful Links',
    'footer.social': 'Follow Us',
    'footer.rights': 'All rights reserved',
    
    // General buttons
    'btn.readmore': 'Learn more',
    'btn.back': 'Back',
    'btn.submit': 'Submit',
    'btn.cancel': 'Cancel',
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');
  
  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};