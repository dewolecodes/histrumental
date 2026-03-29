import React, { useState, useEffect } from 'react';
import './Home.css';

function Home() {
  const [activeFrame, setActiveFrame] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      let calcScale = window.innerWidth / 1440;
      if (window.innerWidth <= 768) {
        calcScale = 1; // Handled by native CSS flexbox stacking for mobile
      }
      setScale(Math.min(1, calcScale));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const section5Images = [
    { src: '/images/sec5img1.png', label: 'Education' },
    { src: '/images/sec5img2.png', label: 'sport' },
    { src: '/images/sec5img3.png', label: 'Technology' },
    { src: '/images/sec5img4.png', label: 'Arts&Crafts' },
    { src: '/images/sec5img5.png', label: 'Health' },
  ];

  return (
    <main style={{ overflowX: 'hidden' }}>
      <section className="hero" style={{ zoom: scale }}>

        {/* 1. Base dark background overlay */}
        <div className="hero-overlay"></div>

        {/* 2. icons layer providing color */}
        <div className="hero-icons">
          <img src="/icons/greenrectangle.svg" alt="" className="shape green-shape" />
          <img src="/icons/purplerectangle.svg" alt="" className="shape purple-shape" />
          <img src="/icons/bluerectangle.svg" alt="" className="shape blue-shape" />
          <img src="/icons/redrectangle.svg" alt="" className="shape red-shape" />
          <img src="/icons/yellowrectangle.svg" alt="" className="shape yellow-shape" />
        </div>

        {/* 3. Image layer providing lightness with mix-blend-mode */}
        <div className="hero-img-container">
          <img src="/images/heroimg.png" alt="Hero Background" className="hero-img" />
        </div>

        {/* 4. Content layer for logo and text */}
        <div className="hero-content">
          <img src="/images/logo.png" alt="Histrumental Logo" className="logo" />
          <h1 className="hero-text">accelerating change together!</h1>
        </div>

      </section>

      <section className="intro" style={{ zoom: scale }}>

        <h2 className="intro-title">
          Histru<br />mental<br />.org
        </h2>

        <p className="intro-subtitle">
          The boy-child care org.
        </p>

        <p className="intro-paragraph">
          To ensure a progressive society free from all vices, we believe there is an urgent need to start making effort, at a greater velocity than we witness today...
        </p>

        <button className="intro-button">
          Become a volunteer
        </button>

      </section>
      <section className="about" style={{ zoom: scale }}>
        <p className="about-badge">Who we are</p>

        <h2 className="about-heading">
          We exist to help the boy child grow into a socially responsible man.
        </h2>


        <p className="about-paragraph">
          Through programs and activities, Histrumental.org channels funding from active campaigns, donations, and live events directly into creating awareness for the role the boy child plays towards a <strong>progressive society</strong>.
        </p>
      </section>

      <section className="section-4" style={{ zoom: scale }}>
        {/* Background Image placed perfectly to slide UNDER the purple background */}
        <img className="sec4-img" src="/images/section4img.png" alt="Children outdoors" />

        {/* Content Container positioned above everything */}
        <div className="sec4-content">
          <img src="/icons/line1.svg" className="about-line" alt="separator" />

          <h3 className="about-subheading">
            We define that through the lens of transformative interactions in areas like:
          </h3>

          <div className="about-pills">
            <span className="pill">Community</span>
            <span className="pill">Education</span>
            <span className="pill">Girls & Women</span>
            <span className="pill">Economic growth</span>
          </div>

          <a className="sec4-link" href="/">
            To donate today, send us a message at <strong>histrumental.org</strong>
          </a>
        </div>
      </section>

      <section className="section-5">
        <h2 className="sec5-heading">
          Our mission is to provide people living in developing countries with safe and hot water in a portable, environmentally friendly way
        </h2>

        <img src="/icons/line2.svg" className="sec5-line" alt="separator" />

        <p className="sec5-subheading">
          We consider ourselves the next generation non-profit. Our mission is to provide people living in developing countries.
        </p>

        <div className="sec5-slider">
          <div className={section5Images.length > 3 ? "sec5-marquee scroll" : "sec5-marquee"}>
            {section5Images.map((img, index) => (
              <div className="sec5-card" key={`orig-${index}`}>
                <img src={img.src} alt={img.label} className="sec5-img" />
                <p className="sec5-label">{img.label}</p>
              </div>
            ))}
            {section5Images.length > 3 && section5Images.map((img, index) => (
              <div className="sec5-card" key={`dup-${index}`} aria-hidden="true">
                <img src={img.src} alt={img.label} className="sec5-img" />
                <p className="sec5-label">{img.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-6">
        <div className="sec6-top">
          <div className="sec6-header">
            <div className="sec6-title-group">
              <h2 className="sec6-title">Join us to be a volunteer</h2>
              <p className="sec6-paragraph-1">
                We consider ourselves the next generation non-profit. Our mission is to provide people living.
              </p>
            </div>
            <button className="sec6-btn">Become a volunteer</button>
          </div>

          <img src="/icons/line3.svg" className="sec6-line" alt="separator" />

          <p className="sec6-paragraph-2">
            Raha Foundation is now Histrumental.org.<br />
            Same vision, different direction.
          </p>
        </div>

        <div className="sec6-accordion">
          <div
            className={`sec6-panel sec6-panel-1 ${activeFrame === 1 ? 'active' : (activeFrame !== 0 ? 'inactive' : 'default')}`}
            onClick={() => setActiveFrame(activeFrame === 1 ? 0 : 1)}
          >
            <div className="sec6-black-circle">
              Raha Charity<br />Foundation
            </div>
          </div>
          <div
            className={`sec6-panel sec6-panel-2 ${activeFrame === 2 ? 'active' : (activeFrame !== 0 ? 'inactive' : 'default')}`}
            onClick={() => setActiveFrame(activeFrame === 2 ? 0 : 2)}
          >
            <div className="sec6-black-circle">
              Vision
            </div>
          </div>
          <div
            className={`sec6-panel sec6-panel-3 ${activeFrame === 3 ? 'active' : (activeFrame !== 0 ? 'inactive' : 'default')}`}
            onClick={() => setActiveFrame(activeFrame === 3 ? 0 : 3)}
          >
            <div className="sec6-black-circle">
              Histrumental.org
            </div>
          </div>
        </div>
        <div className="sec6-footer">
          <p className="sec6-footer-copy">© Copyright 2026 Histrumental.org</p>
          <div className="sec6-footer-social">
            <img src="/icons/socials.svg" alt="Social Icons" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;