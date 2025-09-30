import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords,
  image,
  url
}) => {
  const { language } = useLanguage();

  const defaultTitle = language === 'fr' 
    ? 'AMAEB - Association des Anciens Élèves Notre Dame des Béatitudes'
    : 'AMAEB - Notre Dame des Béatitudes Alumni Association';
    
  const defaultDescription = language === 'fr'
    ? 'Association des anciens élèves du Collège Notre Dame des Béatitudes. Solidarité, éducation et développement communautaire.'
    : 'Alumni Association of Notre Dame des Béatitudes College. Solidarity, education and community development.';

  const pageTitle = title ? `${title} | AMAEB` : defaultTitle;

  React.useEffect(() => {
    // Mise à jour du title
    document.title = pageTitle;
    
    // Mise à jour des meta tags
    const updateMetaTag = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    const updatePropertyTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMetaTag('description', description || defaultDescription);
    if (keywords) updateMetaTag('keywords', keywords);
    updateMetaTag('author', 'AMAEB');
    updateMetaTag('robots', 'index,follow');
    
    // Open Graph
    updatePropertyTag('og:title', pageTitle);
    updatePropertyTag('og:description', description || defaultDescription);
    updatePropertyTag('og:type', 'website');
    if (url) updatePropertyTag('og:url', url);
    if (image) updatePropertyTag('og:image', image);
    
    // Twitter
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', pageTitle);
    updateMetaTag('twitter:description', description || defaultDescription);
    if (image) updateMetaTag('twitter:image', image);

  }, [pageTitle, description, keywords, image, url, defaultDescription]);

  return null;
};

export default SEOHead;