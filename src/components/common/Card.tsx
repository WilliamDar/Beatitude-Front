import React from 'react';
import { Link } from 'react-router-dom';

interface CardProps {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  date?: string;
  category?: string;
  href?: string;
  to?: string;
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'horizontal' | 'featured';
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  imageAlt,
  date,
  category,
  href,
  to,
  children,
  className = '',
  variant = 'default'
}) => {
  const baseClasses = 'bg-white rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-lg';
  const variantClasses = {
    default: 'flex flex-col',
    horizontal: 'flex flex-col sm:flex-row',
    featured: 'flex flex-col border-2 border-blue-100'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  const CardContent = () => (
    <div className={classes}>
      {image && (
        <div className={`${variant === 'horizontal' ? 'sm:w-1/3' : ''} ${variant === 'featured' ? 'h-48' : 'h-40'} overflow-hidden`}>
          <img
            src={image}
            alt={imageAlt || title}
            className="w-full h-full object-cover transition-transform hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      
      <div className={`p-6 flex-1 ${variant === 'horizontal' ? 'sm:w-2/3' : ''}`}>
        {category && (
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mb-2">
            {category}
          </span>
        )}
        
        {date && (
          <p className="text-sm text-gray-500 mb-2">{date}</p>
        )}
        
        <h3 className={`font-bold text-gray-900 mb-2 ${variant === 'featured' ? 'text-xl' : 'text-lg'}`}>
          {title}
        </h3>
        
        {description && (
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            {description}
          </p>
        )}
        
        {children}
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg"
      >
        <CardContent />
      </a>
    );
  }

  if (to) {
    return (
      <Link
        to={to}
        className="block focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg"
      >
        <CardContent />
      </Link>
    );
  }

  return <CardContent />;
};

export default Card;