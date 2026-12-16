export default function About() {
  return (
    <div
      style={{
        textAlign: 'center',
        margin: '3.5rem auto',
        maxWidth: '720px',
        background: '#ffffff',
        border: '1px solid var(--color-border)',
        padding: '2.5rem',
        borderRadius: 'var(--border-radius-lg)',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <h1 style={{ color: 'var(--color-text-primary)', marginTop: 0 }}>About Us</h1>
      <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
        ExpenseTrak is a modern, intuitive application designed to help you
        effortlessly track your expenses and manage your finances. Our goal is
        to provide a simple, powerful tool that gives you clear insights into
        your spending habits.
      </p>
      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '1.75rem 0' }} />
      <h2 style={{ color: 'var(--color-text-primary)', fontSize: '1.25rem' }}>Developer Details</h2>
      <p
        style={{
          color: 'var(--color-text-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: 0,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
          <img
            src="https://img.icons8.com/?size=128&id=tZuAOUGm9AuS&format=png"
            height="28"
            width="28"
            alt="user icon"
          />
          Abhay Bahuguna
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <img
            src="https://img.icons8.com/?size=128&id=48165&format=png"
            height="28"
            width="28"
            alt="email icon"
          />
          <a href="mailto:abjun504@gmail.com" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
            abjun504@gmail.com
          </a>
        </span>
      </p>
    </div>
  );
}
