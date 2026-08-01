import React from 'react';
import { CustomerDashboard } from '../components/CustomerDashboard';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface CustomerDashboardPageProps {
  onOpenMeasurementGuide: () => void;
}

export const CustomerDashboardPage: React.FC<CustomerDashboardPageProps> = ({ onOpenMeasurementGuide }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#FFF7F5]">
      {user ? (
        <CustomerDashboard
          isOpen={true}
          onClose={() => navigate('/')}
          onOpenMeasurementGuide={onOpenMeasurementGuide}
        />
      ) : (
        <div className="text-center py-20">
          <p className="text-sm text-gray-600 mb-4">Please log in to view your wardrobe dashboard.</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 bg-[#B76E79] text-white text-xs font-bold rounded-full uppercase"
          >
            Go to Login
          </button>
        </div>
      )}
    </div>
  );
};
