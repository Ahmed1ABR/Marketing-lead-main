import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const CybersecurityTrends: React.FC = () => {
  const threats = [
    {
      title: "Ransomware Evolution",
      severity: "CRITICAL",
      description: "New strains with advanced evasion techniques targeting critical infrastructure.",
      severityVar: "--critical-color",
    },
    {
      title: "Supply Chain Vulnerabilities", 
      severity: "HIGH",
      description: "Increasing attacks targeting software dependencies and update systems.",
      severityVar: "--high-color",
    },
    {
      title: "Zero-Day Exploits",
      severity: "HIGH", 
      description: "Rise in previously unknown vulnerabilities being exploited in the wild.",
      severityVar: "--high-color",
    },
    {
      title: "AI-Powered Defense Systems",
      severity: "EMERGING",
      description: "Machine learning solutions for predictive threat detection and response.",
      severityVar: "--emerging-color",
    },
    {
      title: "Authentication Bypasses",
      severity: "MEDIUM",
      description: "Sophisticated methods to circumvent multi-factor authentication systems.",
      severityVar: "--medium-color", 
    },
    {
      title: "Compliance Framework Updates",
      severity: "INFORMATIONAL",
      description: "New regulatory requirements affecting security implementation standards.",
      severityVar: "--info-color",
    }
  ];

  return (
    <>
      <style>{`
        :root {
          --primary-color: #F07057;
          --primary-dark: #e85a3f;
          --secondary-color: #2E363F;
          --black: #000000;
          --white: #FFFFFF;
          --dark-bg: #2E363F;
          --darker-bg: #252b33;
          --light-bg: #3a424c;
          --text-light: #FFFFFF;
          --text-dark: #000000;
          --text-muted: #d1d5db;
          --border-color: #4b5563;
          --critical-color: #ef4444;
          --high-color: #F07057;
          --medium-color: #f59e0b;
          --emerging-color: #10b981;
          --info-color: #3b82f6;
          --box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          --card-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
      `}</style>
      
      <section className="py-20" style={{ backgroundColor: 'var(--darker-bg)', color: 'var(--text-light)' }}>
        <div className="container">
          {/* Header Section */}
          <motion.div 
            className="text-center mb-16 pt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight font-['Barlow_Condensed']">
              Cybersecurity Trends On Our Radar
            </h1>
            <motion.p 
              className="text-sm font-semibold tracking-widest uppercase mb-6 font-['Barlow_Condensed']"
              style={{ color: 'var(--primary-color)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              SECURITY INTELLIGENCE
            </motion.p>
            <motion.p 
              className="text-lg max-w-3xl mx-auto leading-relaxed font-['Raleway']"
              style={{ color: 'var(--text-muted)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We stay current with emerging cybersecurity threats and industry developments to provide 
              you with timely insights on ransomware attacks, supply chain vulnerabilities, zero-day exploits, 
              and other critical security concerns.
            </motion.p>
          </motion.div>

          {/* Threats Grid */}
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-[30px] max-w-6xl mx-auto">
            {threats.map((threat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border-t-0 border-r-0 border-b-0 border-l-4 hover:bg-slate-700/70 transition-all duration-300 group cursor-pointer rounded-lg p-6"
                style={{ 
                  backgroundColor: 'var(--dark-bg)',
                  borderColor: `var(${threat.severityVar})`
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold group-hover:text-gray-100 font-['Raleway']" style={{ color: 'var(--text-light)' }}>
                    {threat.title}
                  </h3>
                  <span 
                    className="text-xs font-bold px-2 py-1 rounded" 
                    style={{
                      backgroundColor: `color-mix(in srgb, var(${threat.severityVar}) 20%, transparent)`,
                      color: `var(${threat.severityVar})`
                    }}
                  >
                    {threat.severity}
                  </span>
                </div>
                
                <p className="text-sm leading-relaxed mb-4 font-['Raleway']" style={{ color: 'var(--text-muted)' }}>
                  {threat.description}
                </p>
                
                <div className="flex items-center hover:text-orange-300 transition-colors duration-200 group/link" style={{ color: 'var(--primary-color)' }}>
                  <span className="text-sm font-medium font-['Raleway']">Learn more</span>
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
