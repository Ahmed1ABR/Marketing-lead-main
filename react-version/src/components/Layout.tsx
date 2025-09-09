import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  showHeader = true, 
  showFooter = true 
}) => {
  return (
    <div className="min-h-screen bg-white">
      {showHeader && <Header />}
      <main style={{ paddingTop: showHeader ? "80px" : "0px" }}>
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};
