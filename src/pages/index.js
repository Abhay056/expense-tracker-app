import { useEffect, useState } from 'react';
import Home from '../components/home';
import styles from '../styles/Dashboard.module.css';

export default function IndexPage() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!show && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'linear-gradient(135deg, rgb(87, 78, 213) 0%, #e1e4f0 50%, rgb(133, 176, 179) 100%)',
            zIndex: 9999,
          }}
        >
          <img className={styles.splashAnim} src="/logo.png" alt="Logo" />
        </div>
      )}
      {show && <Home />}
    </>
  );
}
