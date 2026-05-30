import Navigation from './Navigation';
import Footer from './Footer';

export default function BELayout({ children, noFooter = false, fullScreen = false }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0D1B2A' }}>
      <Navigation />
      <main style={fullScreen ? { paddingTop: '0' } : {}}>
        {children}
      </main>
      {!noFooter && <Footer />}
    </div>
  );
}
