import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { motion } from 'motion/react';

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-8 md:px-16 border-b border-gold/20 ${
        scrolled ? 'h-20 lux-glass-navy' : 'h-24 md:h-28 bg-transparent'
      } flex items-center justify-between`}
    >
      <Link to="/" className="hover:opacity-80 transition-opacity">
        <Logo light={scrolled || true} /> 
      </Link>
      
      <div className="flex items-center gap-10">
        <nav className="hidden lg:flex items-center gap-10">
        </nav>
        
        <button 
          onClick={onContactClick}
          className="btn-primary"
        >
          <span className="hidden sm:inline text-[10px] tracking-[0.12em]">Join the Stewardship</span>
          <span className="sm:hidden text-[10px] tracking-[0.12em]">Join the Stewardship</span>
        </button>
      </div>
    </header>
  );
}
