import Link from 'next/link';
import styles from '../styles/Auth.module.css';

const FEATURES = [
  {
    icon: '📊',
    title: 'Visual Analytics',
    description: 'See where your money goes with clear category breakdowns and charts.',
  },
  {
    icon: '🎯',
    title: 'Smart Budgets',
    description: 'Set monthly spending limits and stay on track without guesswork.',
  },
  {
    icon: '⚡',
    title: 'Fast Logging',
    description: 'Add, filter, and import or export expenses in seconds.',
  },
  {
    icon: '🔒',
    title: 'Private & Secure',
    description: 'Protected by Supabase authentication with your data kept private.',
  },
];

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <h1>
          Track <em>Smarter.</em>
          <br />
          Spend <em>Smarter.</em>
        </h1>
        <p className={styles.subtitle}>
          A clean, modern expense tracker to manage your daily spending, set
          budgets, and understand your financial habits at a glance.
        </p>
        <div className={styles.ctaGroup}>
          <Link href="/signup" className={styles.ctaPrimary}>
            Get Started Free
          </Link>
          <Link href="/login" className={styles.ctaSecondary}>
            Sign In
          </Link>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.featureGrid}>
          {FEATURES.map((feature) => (
            <div key={feature.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
