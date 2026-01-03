import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Layout from '@/components/layout/Layout';

const Index: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <Layout>
      <section className={`min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-center text-white p-8">
          <div className="fade-up delay-1 flex items-center justify-center gap-2 text-white/80 mb-4">
            <span className="font-medium">Your Journey Starts Here</span>
          </div>
          <h1 className="fade-up delay-2 text-5xl font-bold mb-4">Plan Your Dream Adventure</h1>
          <p className="fade-up delay-3 text-xl mb-8">Create stunning multi-city itineraries with TripNest</p>
          <div className="fade-up delay-4 flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Link to="/auth?mode=signup">Start Planning Free</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link to="/auth">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
