import React from 'react';
import { cn } from '@/lib/utils';
import logoNavbar from '@/assets/logo_navbar.png';

interface NavbarProps {
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        "h-12", // Más delgado - reducido de h-16 a h-12
        "backdrop-blur-md", // Efecto de desenfoque más pronunciado
        "border-b border-white/5", // Borde más sutil
        "transition-all duration-300 ease-in-out",
        className
      )}
      style={{
        backgroundColor: 'rgba(31, 66, 196, 0.75)', // Ligeramente más transparente para look minimalista
      }}
    >
      <div className="container mx-auto px-6 h-full flex items-center justify-center">
        {/* Logo/Brand - Centrado y más grande */}
        <div className="flex items-center">
          <img 
            src={logoNavbar} 
            alt="Human Souls" 
            className="h-10 w-auto" // Mantenido en h-10 para equilibrio con navbar más delgado
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;