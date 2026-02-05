"use client";

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError('');
    setReport(null);

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (data.success) {
        setReport(data);
      } else {
        setError(data.error || 'Failed to scan website. Please check the URL.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className="container">
          <h1 className={styles.logo}>WebX <span className="text-accent">Health</span></h1>
        </div>
      </header>

      <section className={styles.hero}>
        <div className="container">
          {!report && !loading && (
            <div className={styles.heroContent}>
              <h2 className={styles.title}>
                Is Your Website <br />
                <span className="text-accent">Helping or Hurting</span> Business?
              </h2>
              <p className={styles.subtitle}>
                Get an instant, jargon-free health report. Check Performance, Mobile, SEO, and UX in seconds.
              </p>

              <form onSubmit={handleScan} className={styles.form}>
                <input
                  type="text"
                  placeholder="enter your website (e.g. example.com)"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className={styles.input}
                />
                <button type="submit" className="btn-primary">
                  Run Free Scan
                </button>
              </form>

              {error && <p className={styles.error}>{error}</p>}
            </div>
          )}

          {loading && (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Scanning {url}...</p>
              <p className={styles.loadingSub}>Checking speed... Verifying mobile... Analyzing SEO...</p>
            </div>
          )}

          {report && (
            <div className={styles.report}>
              <div className={styles.scoreContainer}>
                <div className={styles.scoreCircle}>
                  <span>{report.overallScore}</span>
                  <span className={styles.scoreLabel}>Health Score</span>
                </div>
              </div>

              <div className={styles.categories}>
                <CategoryCard title="Performance" data={report.categories.performance} />
                <CategoryCard title="Mobile" data={report.categories.mobile} />
                <CategoryCard title="SEO" data={report.categories.seo} />
                <CategoryCard title="UX Signals" data={report.categories.ux} />
              </div>

              <div className={styles.cta}>
                <h3>Your website needs attention.</h3>
                <p>Don't lose customers to technical issues.</p>
                <div className={styles.leadForm}>
                  {/* Lead Capture MVP Placeholder */}
                  <input type="email" placeholder="Enter email to get full PDF report" className={styles.input} />
                  <button className="btn-primary">Get Fixed</button>
                </div>
                <button onClick={() => setReport(null)} className={styles.retryBtn}>Scan Another Site</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function CategoryCard({ title, data }) {
  const isGood = data.status === 'Good';
  const isPoor = data.status === 'Poor' || data.status === 'Critical Issue';

  return (
    <div className={`card ${styles.categoryCard}`}>
      <div className={styles.cardHeader}>
        <h4>{title}</h4>
        <span className={`${styles.status} ${isGood ? styles.good : isPoor ? styles.poor : styles.warn}`}>
          {data.status}
        </span>
      </div>
      <div className={styles.scoreBar}>
        <div style={{ width: `${data.score}%` }} className={isGood ? styles.bgGood : isPoor ? styles.bgPoor : styles.bgWarn}></div>
      </div>
      <p className={styles.details}>{data.details}</p>
    </div>
  );
}
