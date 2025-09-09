import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./FreePlanLanding.module.css";
import { submitFreePlanForm, ApiResponse } from "../services/api";

type DataCenterValue = "60" | "40" | "10" | "30" | "20" | "";

export default function FreePlanLanding() {
  const navigate = useNavigate();
  
  // Form state
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactTime, setContactTime] = useState("");
  const [product, setProduct] = useState<"" | "0" | "1">("");
  const [datacenter, setDatacenter] = useState<DataCenterValue>("20"); // default US East (Virginia)
  
  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        fullName,
        company,
        email,
        phone,
        contactTime,
        softwareInterestFreePlan: product,
        datacenters: datacenter,
      };

      console.log("Submitting Free Plan form:", payload);

      const data: ApiResponse = await submitFreePlanForm(payload);

      if (data.success) {
        // Redirect to success page instead of showing inline success
        navigate("/we-make-it-easy-free-plan-success");
      } else {
        setError(data.message || data.error || 'Failed to submit form. Please try again.');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        {/* Left hero */}
        <section className={styles.hero}>
          <img
            className={styles.heroTick}
            src="/Tick Shadow Cropped.PNG"
            alt="Admin By Request circle tick with shadow"
          />
          <h1 className={styles.heroTitle}>
            Lock down admin rights today - no pain, no price tag.
          </h1>
        </section>

        {/* Right card */}
        <section className={styles.card}>
          <a href="/en" aria-label="Admin By Request home" className={styles.brandLink}>
            <img
              className={styles.brand}
              src="/abr-logo-white.png"
              alt="Admin By Request — Zero Trust Platform"
            />
          </a>

          <h2 className={styles.cardTitle}>
            Get the full platform free on up to 25 endpoints
          </h2>

          {error && (
            <div style={{ 
              backgroundColor: '#fee', 
              border: '1px solid #fcc', 
              color: '#c33', 
              padding: '12px', 
              borderRadius: '6px', 
              marginBottom: '20px',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}

          <form className={styles.form} onSubmit={onSubmit} aria-label="Admin by Request Free Plan Form">
            {/* Row 1 */}
            <div className={styles.row}>
              <input
                className={styles.input}
                type="text"
                placeholder="Full Name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-label="Full Name"
                disabled={isSubmitting}
              />
              <input
                className={styles.input}
                type="text"
                placeholder="Company Name"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                aria-label="Company Name"
                disabled={isSubmitting}
              />
            </div>

            {/* Row 2 */}
            <div className={styles.row}>
              <input
                className={styles.input}
                type="email"
                placeholder="Work Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Work Email"
                disabled={isSubmitting}
              />
              <input
                className={styles.input}
                type="tel"
                placeholder="Phone Number"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-label="Phone Number"
                disabled={isSubmitting}
              />
            </div>

            {/* Optional extra field */}
            <div className={styles.rowSingle}>
              <input
                className={styles.input}
                type="text"
                placeholder="Contact time"
                value={contactTime}
                onChange={(e) => setContactTime(e.target.value)}
                aria-label="Contact time"
                disabled={isSubmitting}
              />
            </div>

            {/* Selects */}
            <div className={styles.row}>
              <div>
                <label className={styles.label} htmlFor="primaryProduct">Primary Product Interest:</label>
                <div className={styles.selectWrap}>
                  <select
                    id="primaryProduct"
                    className={styles.select}
                    required
                    value={product}
                    onChange={(e) => setProduct(e.target.value as "" | "0" | "1")}
                    disabled={isSubmitting}
                  >
                    <option value="">–Please choose an option–</option>
                    <option value="0">Endpoint Privilege Management (EPM)</option>
                    <option value="1">Secure Remote Access</option>
                  </select>
                  <span aria-hidden className={styles.caret} />
                </div>
              </div>

              <div>
                <label className={styles.label} htmlFor="dataLocation">Data location:</label>
                <div className={styles.selectWrap}>
                  <select
                    id="dataLocation"
                    className={styles.select}
                    required
                    value={datacenter}
                    onChange={(e) => setDatacenter(e.target.value as DataCenterValue)}
                    disabled={isSubmitting}
                  >
                    <option value="">–Please choose an option–</option>
                    <option value="60">Asia (Singapore)</option>
                    <option value="40">EU Central (Germany)</option>
                    <option value="10">EU West (Netherlands)</option>
                    <option value="30">UK (London)</option>
                    <option value="20">US East (Virginia)</option>
                  </select>
                  <span aria-hidden className={styles.caret} />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className={styles.submit}
              disabled={isSubmitting}
            >
              <span className={styles.submitText}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </span>
              {!isSubmitting && (
                <svg
                  className={styles.submitIcon}
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
                </svg>
              )}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

