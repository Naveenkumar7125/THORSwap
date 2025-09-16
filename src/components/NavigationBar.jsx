import React from 'react';
// 1. Import your video file
import backgroundVideo from './bg_video.mp4';

import myLogo from './header_logo.png'

const ThorswapLanding = () => {
  const styles = {
    // ... (all your other styles from container to gradientText)
    container: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      minHeight: '100vh',
      background: '#0f172a',
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
      margin: 0,
      padding: 0,
    },
    videoBackground: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: 'translate(-50%, -50%)',
      zIndex: 0,
    },
    backgroundElements: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      zIndex: 1,
    },
    bgCircle: {
      position: 'absolute',
      borderRadius: '50%',
      filter: 'blur(40px)',
    },
    bgCircle1: {
      top: '25%',
      left: '25%',
      width: '128px',
      height: '128px',
      background: 'rgba(59, 130, 246, 0.1)',
    },
    bgCircle2: {
      top: '33%',
      right: '25%',
      width: '96px',
      height: '96px',
      background: 'rgba(168, 85, 247, 0.1)',
    },
    bgCircle3: {
      bottom: '25%',
      left: '33%',
      width: '160px',
      height: '160px',
      background: 'rgba(6, 182, 212, 0.1)',
    },
    wrapper: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px',
      position: 'relative',
      zIndex: 10,
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '24px 0',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    logoIcon: {
      width: '32px',
      height: '32px',
      background: 'linear-gradient(to right, #22d3ee, #3b82f6)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      fontSize: '14px',
    },
    logoImg: {
    height: '40px', // You can adjust this value
    width: 'auto',
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 'bold',
    },
    nav: {
      display: 'none',
      alignItems: 'center',
      gap: '32px',
    },
    navMd: {
      display: 'flex',
      alignItems: 'center',
      gap: '32px',
    },
    navLink: {
      color: '#d1d5db',
      textDecoration: 'none',
      transition: 'color 0.3s',
    },
    enterAppBtn: {
      background: '#2563eb',
      color: 'white',
      padding: '8px 24px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
    },
    main: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      textAlign: 'center',
      position: 'relative',
    },
    heroTitle: {
      fontSize: '48px',
      fontWeight: 'bold',
      marginBottom: '24px',
      lineHeight: '1.1',
    },
    heroTitleMd: {
      fontSize: '72px',
      fontWeight: 'bold',
      marginBottom: '24px',
      lineHeight: '1.1',
    },
    gradientText: {
      background: 'linear-gradient(to right, #c084fc, #60a5fa, #22d3ee)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    cryptoIcons: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      marginBottom: '32px',
      fontSize: '24px',
    },
    cryptoIconImg: {
      width: '32px',
      height: '32px',
    },
    subtitle: {
      fontSize: '20px',
      color: '#d1d5db',
      marginBottom: '48px',
    },
    // ... (rest of your styles)
    swapInterface: {
      background: 'rgba(30, 41, 59, 0.5)',
      backdropFilter: 'blur(8px)',
      borderRadius: '16px',
      padding: '24px',
      maxWidth: '384px',
      margin: '0 auto 32px',
      border: '1px solid rgba(71, 85, 105, 0.5)',
    },
    searchContainer: {
      position: 'relative',
    },
    searchInput: {
      width: '100%',
      background: 'rgba(51, 65, 85, 0.5)',
      border: '1px solid #475569',
      color: 'white',
      padding: '12px 48px 12px 16px',
      borderRadius: '12px',
      outline: 'none',
      transition: 'border-color 0.3s',
      boxSizing: 'border-box',
    },
    searchIcon: {
      position: 'absolute',
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af',
      width: '20px',
      height: '20px',
    },
    swapBtn: {
      width: '100%',
      marginTop: '16px',
      background: 'linear-gradient(to right, #8b5cf6, #3b82f6)',
      color: 'white',
      padding: '12px',
      border: 'none',
      borderRadius: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    visualElements: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
    },
    shape: {
      position: 'absolute',
      borderRadius: '8px',
    },
    shape1: {
      bottom: '80px',
      left: '40px',
      width: '80px',
      height: '80px',
      background: 'linear-gradient(to right, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))',
      transform: 'rotate(45deg)',
    },
    shape2: {
      bottom: '128px',
      right: '64px',
      width: '64px',
      height: '64px',
      background: 'linear-gradient(to right, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2))',
      transform: 'rotate(-12deg)',
    },
    shape3: {
      top: '33%',
      left: '32px',
      width: '48px',
      height: '48px',
      background: 'linear-gradient(to right, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.2))',
      borderRadius: '50%',
      transform: 'rotate(12deg)',
    },
    shape4: {
      top: '50%',
      right: '48px',
      width: '96px',
      height: '96px',
      background: 'linear-gradient(to right, rgba(59, 130, 246, 0.1), rgba(6, 182, 212, 0.1))',
      transform: 'rotate(-45deg)',
    },
    footer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '24px',
      paddingBottom: '32px',
    },
    socialIcon: {
      color: '#9ca3af',
      textDecoration: 'none',
      transition: 'color 0.3s',
      fontSize: '24px',
    },
  };
  const cryptoIconsList = [
    {
      name: 'Bitcoin',
      image: 'https://www.thorswap.finance/assets/svg/logos/btc.svg'
    },
    {
      name: 'Ethereum',
      image: 'https://www.thorswap.finance/assets/svg/logos/eth.svg'
    },
    {
      name: 'Dogecoin',
      image: 'https://www.thorswap.finance/assets/svg/logos/bnb.svg'
    },
    {
      name: 'Avalanche',
      image: 'https://www.thorswap.finance/assets/svg/logos/cosmos.svg'
    },
    {
      name: 'Cosmos',
      image: 'https://www.thorswap.finance/assets/svg/logos/cosmos.svg'
    },
    {
      name: 'Binance Coin',
      image: 'https://www.thorswap.finance/assets/svg/logos/rune.svg'
    },
    {
      name: 'Binance Coin',
      image: 'https://www.thorswap.finance/assets/svg/logos/avax.svg'
    },
    {
      name: 'Binance Coin',
      image: 'https://www.thorswap.finance/assets/svg/logos/doge.svg'
    },
    {
      name: 'Binance Coin',
      image: 'https://www.thorswap.finance/assets/svg/logos/ltc.svg'
    },
    {
      name: 'Binance Coin',
      image: 'https://www.thorswap.finance/assets/svg/logos/bch.svg'
    },
  ];

  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={styles.container}>
      <video
        style={styles.videoBackground}
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={backgroundVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div style={styles.backgroundElements}>
        <div style={{ ...styles.bgCircle, ...styles.bgCircle1 }}></div>
        <div style={{ ...styles.bgCircle, ...styles.bgCircle2 }}></div>
        <div style={{ ...styles.bgCircle, ...styles.bgCircle3 }}></div>
      </div>

      <div style={styles.wrapper}>
        <header style={styles.header}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>T</div>
            <div style={styles.logo}>
              <img 
                src={myLogo} 
              
                style={styles.logoImg} 
              />
            </div>
          </div>

          <nav style={isMobile ? styles.nav : styles.navMd}>
            <a href="#" style={styles.navLink}>App</a>
            <a href="#" style={styles.navLink}>Products</a> {/* This line was fixed */}
            <a href="#" style={styles.navLink}>Build</a>
            <a href="#" style={styles.navLink}>Connect</a>
            <a href="#" style={styles.navLink}>About</a>
          </nav>

          <button style={styles.enterAppBtn}>Enter App</button>
        </header>

        <main style={styles.main}>
          <h1 style={isMobile ? styles.heroTitle : styles.heroTitleMd}>
            The <span style={styles.gradientText}>Decentralized</span> Cross-chain<br/>
            Exchange
          </h1>
        
          <div style={styles.cryptoIcons}>
            {cryptoIconsList.map((icon) => (
              <img
                key={icon.name}
                src={icon.image}
                alt={`${icon.name} logo`}
                style={styles.cryptoIconImg}
              />
            ))}
          </div>

          <p style={styles.subtitle}>
            One click Swap & Earn on Native<br/>
            Own your
          </p>

          <div style={styles.swapInterface}>
            <div style={styles.searchContainer}>
              <input
                type="text"
                style={styles.searchInput}
                placeholder="Search 5,000+ tokens across 9 Chains..."
              />
              <svg style={styles.searchIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <button style={styles.swapBtn}>Start Swapping</button>
          </div>

          <div style={styles.visualElements}>
            <div style={{...styles.shape, ...styles.shape1}}></div>
            <div style={{...styles.shape, ...styles.shape2}}></div>
            <div style={{...styles.shape, ...styles.shape3}}></div>
            <div style={{...styles.shape, ...styles.shape4}}></div>
          </div>
        </main>

        <footer style={styles.footer}>
          <a href="#" style={styles.socialIcon}>img</a>
          <a href="#" style={styles.socialIcon}>img</a>
          <a href="#" style={styles.socialIcon}>img</a>
          <a href="#" style={styles.socialIcon}>img</a>
        </footer>
      </div>
    </div>
  );
};

export default ThorswapLanding;