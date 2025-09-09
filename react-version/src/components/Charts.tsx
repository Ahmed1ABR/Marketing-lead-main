import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title, Filler, BarElement } from 'chart.js';
import { Pie, Line, Bar, Doughnut } from 'react-chartjs-2';
import { ChartData } from '@/types';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Filler,
  BarElement
);

const attackTypesData: ChartData = {
  labels: ['DDoS', 'Ransomware', 'Phishing', 'Supply Chain', 'API Entries', 'Zero-Day Exploits', 'Insider Threats'],
  datasets: [{
    label: 'Attack Distribution',
    data: [25.0, 21.4, 17.9, 14.3, 10.7, 7.1, 3.6],
    backgroundColor: [
      '#F07057', // Burnt Sienna - Primary brand color
      '#2E363F', // Outer Space - Secondary brand color
      'rgba(240, 112, 87, 0.8)', // Burnt Sienna (80%)
      'rgba(46, 54, 63, 0.8)', // Outer Space (80%)
      'rgba(240, 112, 87, 0.6)', // Burnt Sienna (60%)
      'rgba(46, 54, 63, 0.6)', // Outer Space (60%)
      'rgba(240, 112, 87, 0.4)'  // Burnt Sienna (40%)
    ],
    borderWidth: 1,
    borderColor: '#000000'
  }]
};

const monthlyThreatData: ChartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Ransomware',
      data: [100, 120, 140, 150, 170, 180, 200, 220, 240, 260, 280, 300],
      borderColor: '#F07057',
      backgroundColor: 'rgba(240, 112, 87, 0.1)',
      tension: 0.3,
      fill: false
    },
    {
      label: 'Phishing',
      data: [80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
      borderColor: '#2E363F',
      backgroundColor: 'rgba(46, 54, 63, 0.1)',
      tension: 0.3,
      fill: false
    },
    {
      label: 'DDoS Attacks',
      data: [60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170],
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      tension: 0.3,
      fill: false
    }
  ]
};

const costByIndustryData: ChartData = {
  labels: ['Healthcare', 'Finance', 'Technology', 'Manufacturing', 'Retail', 'Education', 'Government'],
  datasets: [{
    label: 'Average Cost per Breach ($M)',
    data: [10.1, 5.9, 4.5, 4.2, 3.3, 3.2, 2.1],
    backgroundColor: [
      'rgba(240, 112, 87, 0.8)',
      'rgba(46, 54, 63, 0.8)',
      'rgba(240, 112, 87, 0.6)',
      'rgba(46, 54, 63, 0.6)',
      'rgba(240, 112, 87, 0.4)',
      'rgba(46, 54, 63, 0.4)',
      'rgba(240, 112, 87, 0.2)'
    ],
    borderColor: '#F07057',
    borderWidth: 2
  }]
};

const timeToRespondData: ChartData = {
  labels: ['< 1 hour', '1-24 hours', '1-7 days', '1-4 weeks', '1-3 months', '> 3 months'],
  datasets: [{
    label: 'Response Time Distribution',
    data: [15, 25, 30, 20, 8, 2],
    backgroundColor: [
      '#10b981', // Green for fast response
      '#3b82f6', // Blue
      '#f59e0b', // Yellow
      '#f97316', // Orange
      '#ef4444', // Red
      '#7c3aed'  // Purple
    ],
    borderWidth: 1,
    borderColor: '#ffffff'
  }]
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        padding: 10,
        usePointStyle: true,
        pointStyle: 'circle',
        boxWidth: 8,
        color: '#d1d5db'
      }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#ffffff',
      bodyColor: '#d1d5db',
      borderColor: '#F07057',
      borderWidth: 1
    }
  }
};

const pieChartOptions = {
  ...chartOptions,
  plugins: {
    ...chartOptions.plugins,
    tooltip: {
      ...chartOptions.plugins.tooltip,
      callbacks: {
        label: function(context: any) {
          return `${context.label}: ${context.raw}%`;
        }
      }
    }
  }
};

interface ChartsProps {
  className?: string;
}

export const Charts: React.FC<ChartsProps> = ({ className = '' }) => {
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
      
      <section className={`py-20 ${className}`} id="statistics" style={{ backgroundColor: 'var(--darker-bg)', color: 'var(--text-light)' }}>
        <div className="container">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold mb-4 font-['Barlow_Condensed']"
              style={{ color: 'var(--text-light)' }}
            >
              Cybersecurity Threat Landscape
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg font-semibold mb-4 font-['Barlow_Condensed']"
              style={{ color: 'var(--primary-color)' }}
            >
              DATA ANALYTICS
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg max-w-3xl mx-auto font-['Raleway']"
              style={{ color: 'var(--text-muted)' }}
            >
              We've gathered key statistics from across the industry to help you understand the evolving threat landscape.
            </motion.p>
          </div>

          <div className="statistics-grid">
            {/* Attack Types Distribution */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-lg p-6"
              style={{ backgroundColor: 'var(--dark-bg)' }}
            >
              <h3 className="text-xl font-semibold mb-4 font-['Raleway']" style={{ color: 'var(--text-light)' }}>
                Attack Types Distribution (May 2025)
              </h3>
              <div className="h-80">
                <Pie data={attackTypesData} options={pieChartOptions} id="attackTypesChart" />
              </div>
            </motion.div>

            {/* Monthly Threat Detection */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-lg p-6"
              style={{ backgroundColor: 'var(--dark-bg)' }}
            >
              <h3 className="text-xl font-semibold mb-4 font-['Raleway']" style={{ color: 'var(--text-light)' }}>
                Estimated Monthly Threat Detection (Jan-Dec)
              </h3>
              <div className="h-80">
                <Line data={monthlyThreatData} options={chartOptions} id="monthlyThreatChart" />
              </div>
            </motion.div>
          </div>

          <div className="statistics-grid">
            {/* Cost by Industry */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-lg p-6"
              style={{ backgroundColor: 'var(--dark-bg)' }}
            >
              <h3 className="text-xl font-semibold mb-4 font-['Raleway']" style={{ color: 'var(--text-light)' }}>
                Average Cost of Breaches by Industry
              </h3>
              <div className="h-80">
                <Bar data={costByIndustryData} options={chartOptions} id="costByIndustryChart" />
              </div>
            </motion.div>

            {/* Time to Respond */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="rounded-lg p-6"
              style={{ backgroundColor: 'var(--dark-bg)' }}
            >
              <h3 className="text-xl font-semibold mb-4 font-['Raleway']" style={{ color: 'var(--text-light)' }}>
                Time to Detect vs. Time to Contain
              </h3>
              <div className="h-80">
                <Doughnut data={timeToRespondData} options={pieChartOptions} id="timeToRespondChart" />
              </div>
            </motion.div>
          </div>

          {/* Statistics Footnotes - Matching Original */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 space-y-2"
          >
            <div className="text-center space-y-2">
              <p className="text-sm font-['Raleway']" style={{ color: 'var(--text-muted)' }}>
                <strong>Data Source:</strong> Based on the IBM Security X-Force Threat Intelligence Index 2024 and Cybersecurity Ventures Annual Report.
              </p>
              <p className="text-sm font-['Raleway']" style={{ color: 'var(--text-muted)' }}>
                <strong>Time Period:</strong> Data current as of May 14, 2025.
              </p>
              <p className="text-sm font-['Raleway']" style={{ color: 'var(--text-muted)' }}>
                <strong>Geographical Scope:</strong> Global statistics with regional breakdowns available in the full report.
              </p>
            </div>
          </motion.div>

          {/* Statistics CTA - Matching Original */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-8"
          >
            <p className="mb-4 font-['Raleway']" style={{ color: 'var(--text-muted)' }}>
              Get actionable insights on cybersecurity trends.
            </p>
            <a 
              href="#custom-report" 
              className="inline-flex items-center space-x-2 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: 'var(--primary-color)', color: 'var(--text-light)' }}
            >
              Explore Cybersecurity Trends
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};
