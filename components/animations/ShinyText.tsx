import React from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

const ShinyText: React.FC<ShinyTextProps> = ({ text, disabled = false, speed = 5, className = '' }) => {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(181, 181, 181, 0.4) 0%, rgba(181, 181, 181, 0.4) 40%, rgba(255, 255, 255, 0.9) 50%, rgba(181, 181, 181, 0.4) 60%, rgba(181, 181, 181, 0.4) 100%)',
        backgroundSize: '200% 100%',
        animationDuration: `${speed}s`,
        animation: disabled ? 'none' : `shine ${speed}s linear infinite`,
      }}
    >
      {text}
    </span>
  );
};

export default ShinyText;