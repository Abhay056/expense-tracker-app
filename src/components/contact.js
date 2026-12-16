export default function Contact() {
  return (
    <div
      style={{
        margin: '3.5rem auto',
        maxWidth: '720px',
        background: '#ffffff',
        border: '1px solid var(--color-border)',
        padding: '2.5rem',
        borderRadius: 'var(--border-radius-lg)',
        boxShadow: 'var(--shadow-lg)',
        textAlign: 'center',
      }}
    >
      <h1 style={{ color: 'var(--color-text-primary)', marginTop: 0 }}>Contact Us</h1>
      <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
        If you have any questions or need assistance, please reach out to us at <a href="mailto:abjun504@gmail.com">abjun504@gmail.com</a>
      </p>
    
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 0 }}>
        This website is maintained and developed by
      </p>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '0.75rem',
          color: 'var(--color-text-primary)',
          fontWeight: 500,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <img
            src="https://img.icons8.com/?size=128&id=tZuAOUGm9AuS&format=png"
            height="28"
            width="28"
            alt="user icon"
          />
          Abhay Bahuguna
        </span>
      </div>
    </div>
  );
}
