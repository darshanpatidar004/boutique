import React, { useState, Component, type ErrorInfo, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ConsultationModal } from './components/ConsultationModal';
import { AiStylistModal } from './components/AiStylistModal';
import { MeasurementGuideModal } from './components/MeasurementGuideModal';
import { ConversationalAssistant } from './components/ConversationalAssistant';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CustomDesignPage } from './pages/CustomDesignPage';
import { GalleryPage } from './pages/GalleryPage';
import { InstagramPage } from './pages/InstagramPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { LoginPage } from './pages/LoginPage';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught runtime error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFF7F5] p-6 text-center">
          <h1 className="font-heading text-2xl font-bold text-[#222222] mb-2">Classy Missy Wardrobe</h1>
          <p className="text-sm text-gray-600 mb-6">Something went wrong while loading this view. Click below to reload.</p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              window.location.reload();
            }}
            className="px-6 py-3 rounded-full bg-[#B76E79] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#9E5964]"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const AppLayout: React.FC = () => {
  const { toastMessage } = useAuth();
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAiStylistOpen, setIsAiStylistOpen] = useState(false);
  const [isMeasurementGuideOpen, setIsMeasurementGuideOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFF7F5] text-[#222222] selection:bg-[#B76E79] selection:text-white flex flex-col justify-between">
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#1C1819] text-[#FFF7F5] border border-[#D4AF37] px-5 py-3 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Navbar
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onOpenAiStylist={() => setIsAiStylistOpen(true)}
      />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/custom-design" element={<CustomDesignPage onOpenMeasurementGuide={() => setIsMeasurementGuideOpen(true)} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/instagram" element={<InstagramPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/dashboard" element={<CustomerDashboardPage onOpenMeasurementGuide={() => setIsMeasurementGuideOpen(true)} />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>

      <Footer />
      <WhatsAppButton />

      {/* Interactive AI Designer Chat Widget */}
      <ConversationalAssistant />

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      <AiStylistModal
        isOpen={isAiStylistOpen}
        onClose={() => setIsAiStylistOpen(false)}
        onSelectRecommendation={() => {}}
      />

      <MeasurementGuideModal
        isOpen={isMeasurementGuideOpen}
        onClose={() => setIsMeasurementGuideOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
