import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./DemoPage.module.css";
import { getNames } from 'country-list';
import { submitDemoForm, ApiResponse } from "../services/api";

type ProductKey = "epm" | "sra";

export function DemoPage() {
  const navigate = useNavigate();
  
  // ----- form state -----
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState(""); // "Company Country" select
  const [phone, setPhone] = useState("");
  const [workEmail, setWorkEmail] = useState("");

  const [products, setProducts] = useState<Record<ProductKey, boolean>>({
    epm: false, // Endpoint Privilege Management (EPM)
    sra: false, // Secure Remote Access
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get all country names
  const countryNames = getNames();

  // ----- handlers -----
  function toggleProduct(key: ProductKey) {
    setProducts((p) => ({ ...p, [key]: !p[key] }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!products.epm && !products.sra) {
      setError("Please select at least one product.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        fullName,
        companyName,
        country,
        phone,
        workEmail,
        products: Object.entries(products)
          .filter(([, checked]) => checked)
          .map(([k]) => k),
      };

      console.log("Submitting Demo form:", payload);

      const data: ApiResponse = await submitDemoForm(payload);

      if (data.success) {
        // Redirect to success page instead of showing inline success
        navigate("/we-make-it-easy-get-a-demo-success");
      } else {
        setError(data.message || data.error || 'Failed to submit demo request. Please try again.');
      }
    } catch (err) {
      console.error('Demo form submission error:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  // ----- render -----
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        {/* Left hero (tick + headline) */}
        <section className={styles.hero}>
          <img
            className={styles.heroTick}
            src="/Tick Shadow Cropped.PNG"
            alt="Admin By Request circle tick with shadow"
          />
          <h1 className={styles.heroTitle}>
            Lock down admin rights today – no pain, no price tag.
          </h1>
        </section>

        {/* Right card (logo + title + form) */}
        <section className={styles.card}>
          <a href="/en" aria-label="Admin By Request home" className={styles.brandLink}>
            <img
              className={styles.brand}
              src="/abr-logo-white.png"
              alt="Admin By Request — Zero Trust Platform"
            />
          </a>

          <h2 className={styles.cardTitle}>
            Book a demo and watch us remove admin rights without causing chaos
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

          <form className={styles.form} onSubmit={onSubmit} aria-label="Book a demo form">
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
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                aria-label="Company Name"
                disabled={isSubmitting}
              />
            </div>

            {/* Row 2 */}
            <div className={styles.row}>
              {/* Company Country select */}
              <div>
                <div className={styles.selectWrap}>
                  <select
                    className={styles.select}
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    aria-label="Company Country"
                    disabled={isSubmitting}
                  >
                    <option value="">Company Country</option>
                    {countryNames.map((name: string) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <span aria-hidden className={styles.caret} />
                </div>
              </div>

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

            {/* Row 3 (full width email) */}
            <div className={styles.rowSingle}>
              <input
                className={styles.input}
                type="email"
                placeholder="Work Email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                aria-label="Work Email"
                disabled={isSubmitting}
              />
            </div>

            {/* Product checkboxes */}
            <div className={styles.rowSingle}>
              <div className={styles.label}>Product(s):</div>

              <label className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={products.epm}
                  onChange={() => toggleProduct("epm")}
                  disabled={isSubmitting}
                />
                <span>Endpoint Privilege Management (EPM)</span>
              </label>

              <label className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={products.sra}
                  onChange={() => toggleProduct("sra")}
                  disabled={isSubmitting}
                />
                <span>Secure Remote Access</span>
              </label>
            </div>

            {/* Submit */}
            <button type="submit" className={styles.submit} disabled={isSubmitting}>
              <span className={styles.submitText}>
                {isSubmitting ? "Submitting…" : "Submit"}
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
