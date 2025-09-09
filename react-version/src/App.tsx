import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Hero } from './components/Hero';
import { CybersecurityTrends } from './components/CybersecurityTrends';
import { Charts } from './components/Charts';
import { ContactForm } from './components/ContactForm';
import { Testimonials } from './components/Testimonials';
import FreePlanLanding from './components/FreePlanPage';
import { DemoPage } from './components/DemoPage';
import { Layout } from './components/Layout';
import SuccessPage from './components/successPage';

// Main Landing Page Component
const LandingPage = () => {
  return (
    <>
      <Hero />
      <CybersecurityTrends />
      <Charts />
      <ContactForm />
      <Testimonials />
    </>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Main Landing Page */}
        <Route path="/" element={
          <Layout>
            <LandingPage />
          </Layout>
        } />
        
        {/* Free Plan Page */}
        <Route path="/we-make-it-easy-free-plan" element={
          <Layout showHeader={true} showFooter={true}>
            <FreePlanLanding />
          </Layout>
        } />
        
        {/* Free Plan Success Page */}
        <Route path="/we-make-it-easy-free-plan-success" element={
          <Layout showHeader={false} showFooter={false}>
            <SuccessPage 
              type="free-plan"
              title="Free Plan Request Submitted!"
              subtitle="You'll hear from us within 24-48 hours with your free plan access details."
              buttonText="Submit Another Request"
              buttonLink="/we-make-it-easy-free-plan"
            />
          </Layout>
        } />
        
        {/* Demo Request Page */}
        <Route path="/we-make-it-easy-get-a-demo" element={
          <Layout showHeader={true} showFooter={true}>
            <DemoPage />
          </Layout>
        } />
        
        {/* Demo Success Page */}
        <Route path="/we-make-it-easy-get-a-demo-success" element={
          <Layout showHeader={false} showFooter={false}>
            <SuccessPage 
              type="demo"
              title="Demo Request Submitted!"
              subtitle="Our team will contact you within 24 hours to schedule your personalized demo."
              buttonText="Request Another Demo"
              buttonLink="/we-make-it-easy-get-a-demo"
            />
          </Layout>
        } />
        
        {/* Contact Form Page */}
        <Route path="/contact" element={
          <Layout showHeader={true} showFooter={true}>
            <ContactForm />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}
