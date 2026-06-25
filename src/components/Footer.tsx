import { useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleEngagementClick = () => {
    navigate('/engagement');
  };

  const handleUseCasesClick = () => {
    navigate('/use-cases');
  };

  return (
    <footer className="bg-navy text-white py-12 px-8 md:px-16 border-t border-gold/20">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-gold">
          HIGH-PERFORMANCE BRAND STEWARDS
        </div>

        <div className="text-[9px] tracking-[0.15em] text-white/40 font-sans font-bold uppercase hidden lg:block">
          PROPRIETARY & CONFIDENTIAL : Unauthorized use or reproduction is prohibited
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <button 
            onClick={handleEngagementClick}
            className="caps-label text-gold hover:text-white transition-colors text-center md:text-right"
          >
            LEARN HOW ENGAGEMENT STARTS
          </button>
          <button 
            onClick={handleUseCasesClick}
            className="caps-label text-white/50 hover:text-gold transition-colors text-center md:text-right text-[11px] tracking-[0.15em] font-mono font-medium"
          >
            USE CASE EXAMPLES
          </button>
        </div>
      </div>
      
      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4 grayscale opacity-50">
          <Logo light />
          <p className="caps-label text-[9px] text-white/40">© {new Date().getFullYear()} LUXBURY. All rights reserved.</p>
      </div>
    </footer>
  );
}
