import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { ContactFormData, IndustryOption } from '@/types';
import { Send, CheckCircle } from 'lucide-react';

const industryOptions: IndustryOption[] = [
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'finance', label: 'Finance' },
  { value: 'technology', label: 'Technology' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'retail', label: 'Retail' },
  { value: 'education', label: 'Education' },
  { value: 'government', label: 'Government' },
  { value: 'other', label: 'Other' }
];

const cybersecurityTopics = [
  'Ransomware Evolution',
  'Supply Chain Vulnerabilities',
  'Zero-Day Exploits',
  'AI-Powered Defense Systems',
  'Authentication Bypasses',
  'Compliance Framework Updates'
];

export const ContactForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>({
    defaultValues: {
      topics: ['Ransomware Evolution'],
      gdprConsent: true
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSubmitted(true);
        reset();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to submit form. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-20 bg-secondary-800 text-white" id="custom-report">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <CheckCircle className="w-20 h-20 text-primary-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4 font-['Barlow_Condensed']">
                Thank You!
              </h2>
              <p className="text-lg text-gray-300 font-['Raleway']">
                Your cybersecurity insights request has been submitted successfully. We'll be in touch with personalized recommendations soon.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-secondary-800 text-white" id="custom-report">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Gradient Header Section */}
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-t-xl p-8 mb-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold mb-4 font-['Barlow_Condensed']">
                Explore Cybersecurity Trends
              </h2>
              <p className="text-lg font-semibold mb-4 text-white/90 font-['Raleway']">
                PERSONALIZED INSIGHTS
              </p>
              <p className="text-white/90 font-['Raleway'] leading-relaxed">
                Select the cybersecurity trends you're most concerned about. You will get insights and actionable recommendations using Admin By Request's powerful solutions.
              </p>
            </motion.div>
          </div>

          {/* Form Section */}
          <div className="bg-secondary-700 rounded-b-xl p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Topics Section */}
              <div className="form-section">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold font-['Barlow_Condensed']">
                    Select Your Topics of Interest
                  </h3>
                  <span className="text-red-400 text-sm">* indicates required</span>
                </div>
                
                <div className="checkbox-grid">
                  {cybersecurityTopics.map((topic) => (
                    <label key={topic} className="checkbox-item">
                      <input
                        type="checkbox"
                        value={topic}
                        {...register('topics', { required: 'Please select at least one topic' })}
                        className="w-4 h-4 text-primary-500 bg-secondary-600 border-secondary-500 rounded focus:ring-primary-500 focus:ring-2"
                      />
                      <span className="text-white font-['Raleway']">{topic}</span>
                    </label>
                  ))}
                </div>
                {errors.topics && (
                  <p className="text-red-400 text-sm mt-2">{errors.topics.message}</p>
                )}
              </div>

              {/* Personal Information Section */}
              <div className="form-section">
                <h3 className="text-xl font-semibold mb-6 font-['Barlow_Condensed']">
                  Your Information
                </h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="block text-white font-medium mb-2 font-['Raleway']">
                      First Name *
                    </label>
                    <input
                      type="text"
                      {...register('FNAME', { required: 'First name is required' })}
                      className="w-full px-4 py-3 bg-secondary-600 border border-secondary-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-['Raleway']"
                      placeholder="Enter your first name"
                    />
                    {errors.FNAME && (
                      <p className="text-red-400 text-sm mt-1">{errors.FNAME.message}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="block text-white font-medium mb-2 font-['Raleway']">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      {...register('LNAME', { required: 'Last name is required' })}
                      className="w-full px-4 py-3 bg-secondary-600 border border-secondary-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-['Raleway']"
                      placeholder="Enter your last name"
                    />
                    {errors.LNAME && (
                      <p className="text-red-400 text-sm mt-1">{errors.LNAME.message}</p>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="block text-white font-medium mb-2 font-['Raleway']">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      {...register('EMAIL', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      className="w-full px-4 py-3 bg-secondary-600 border border-secondary-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-['Raleway']"
                      placeholder="Enter your work email"
                    />
                    {errors.EMAIL && (
                      <p className="text-red-400 text-sm mt-1">{errors.EMAIL.message}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="block text-white font-medium mb-2 font-['Raleway']">
                      Company *
                    </label>
                    <input
                      type="text"
                      {...register('COMPANY', { required: 'Company is required' })}
                      className="w-full px-4 py-3 bg-secondary-600 border border-secondary-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-['Raleway']"
                      placeholder="Enter your company name"
                    />
                    {errors.COMPANY && (
                      <p className="text-red-400 text-sm mt-1">{errors.COMPANY.message}</p>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="block text-white font-medium mb-2 font-['Raleway']">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      {...register('JOBTITLE', { required: 'Job title is required' })}
                      className="w-full px-4 py-3 bg-secondary-600 border border-secondary-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-['Raleway']"
                      placeholder="Enter your job title"
                    />
                    {errors.JOBTITLE && (
                      <p className="text-red-400 text-sm mt-1">{errors.JOBTITLE.message}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="block text-white font-medium mb-2 font-['Raleway']">
                      Industry *
                    </label>
                    <select
                      {...register('INDUSTRY', { required: 'Industry is required' })}
                      className="w-full px-4 py-3 bg-secondary-600 border border-secondary-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-['Raleway']"
                    >
                      <option value="">Select your industry</option>
                      {industryOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.INDUSTRY && (
                      <p className="text-red-400 text-sm mt-1">{errors.INDUSTRY.message}</p>
                    )}
                  </div>
                </div>

                <div className="form-group full-width">
                  <label className="block text-white font-medium mb-2 font-['Raleway']">
                    Current Security Challenges
                  </label>
                  <textarea
                    {...register('CHALLENGES')}
                    rows={4}
                    className="w-full px-4 py-3 bg-secondary-600 border border-secondary-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-['Raleway']"
                    placeholder="Describe your current security challenges or concerns..."
                  />
                </div>
              </div>

              {/* GDPR Consent */}
              <div className="checkbox-consent">
                <input
                  type="checkbox"
                  {...register('gdprConsent', { required: 'GDPR consent is required' })}
                  className="w-5 h-5 text-primary-500 bg-secondary-600 border-secondary-500 rounded focus:ring-primary-500 focus:ring-2 mt-1"
                />
                <label className="text-white text-sm font-['Raleway'] leading-relaxed">
                  I consent to Admin By Request processing my personal data in accordance with their Privacy Policy. I understand that I can withdraw my consent at any time.
                </label>
                {errors.gdprConsent && (
                  <p className="text-red-400 text-sm mt-1">{errors.gdprConsent.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="form-actions">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed font-['Raleway']"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <Send className="w-5 h-5 mr-2" />
                      Get Personalized Insights
                    </span>
                  )}
                </button>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg text-center"
                >
                  {error}
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
