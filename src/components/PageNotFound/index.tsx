import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileQuestion } from 'lucide-react'; // or Search, AlertCircle

const NotFound: React.FC = () => {
  return (
    <div className="container section" style={{ textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {/* Icon instead of emoji */}
        <FileQuestion 
          size={80} 
          strokeWidth={1.5} 
          style={{ 
            color: 'var(--text-muted)', 
            marginBottom: 'var(--space-md)' 
          }} 
        />
        
        <h1 className="text-display-lg" style={{ marginBottom: 'var(--space-sm)' }}>
          404
        </h1>
        <h2 className="text-display-sm" style={{ marginBottom: 'var(--space-lg)' }}>
          Page not found
        </h2>

        <p className="text-body-md" style={{ marginBottom: 'var(--space-xl)', color: 'var(--text-muted)' }}>
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <Link to="/" className="btn">
          <ArrowLeft size={18} style={{ marginRight: 'var(--space-sm)' }} />
          Go back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;