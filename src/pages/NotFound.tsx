
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--color-muted)',
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ marginBottom: 'var(--spacing-md)', fontSize: '2.5rem', fontWeight: 700 }}>404</h1>
        <p style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem', color: 'var(--color-muted-foreground)' }}>
          Oops! Page not found
        </p>
        <a href="/" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
