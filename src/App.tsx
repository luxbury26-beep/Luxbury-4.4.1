/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import DifferentiationPage from './pages/DifferentiationPage';
import OperationsPage from './pages/OperationsPage';
import DemandPage from './pages/DemandPage';
import MultiplierPage from './pages/MultiplierPage';
import PricingPage from './pages/PricingPage';
import FAQPage from './pages/FAQPage';
import CdpComparisonPage from './pages/CdpComparisonPage';
import OperatingCyclePage from './pages/OperatingCyclePage';
import EngagementPage from './pages/EngagementPage';
import UseCasesPage from './pages/UseCasesPage';
import BrandPromisePage from './pages/BrandPromisePage';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const handleRequestIntroduction = () => {
    window.open('https://forms.gle/nvyJmxVkFMjvLq3VA', '_blank');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-ivory">
        <Header onContactClick={handleRequestIntroduction} />
        
        <Routes>
          <Route path="/" element={<Home onContactClick={handleRequestIntroduction} />} />
          <Route path="/differentiation" element={<DifferentiationPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/operations" element={<OperationsPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/demand" element={<DemandPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/multiplier" element={<MultiplierPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/pricing" element={<PricingPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/faq" element={<FAQPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/cdp-comparison" element={<CdpComparisonPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/operating-cycle" element={<OperatingCyclePage onContactClick={handleRequestIntroduction} />} />
          <Route path="/engagement" element={<EngagementPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/use-cases" element={<UseCasesPage onContactClick={handleRequestIntroduction} />} />
          <Route path="/brand-promise" element={<BrandPromisePage onContactClick={handleRequestIntroduction} />} />
        </Routes>

        <Footer onContactClick={handleRequestIntroduction} />
      </div>
    </Router>
  );
}
