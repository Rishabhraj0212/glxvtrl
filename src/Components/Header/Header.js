import React, { useState, useEffect } from 'react';
import './Header.css';
import serviceImg1 from '../../assets/service1.jpeg';
import serviceImg2 from '../../assets/service2.jpeg';
import serviceImg3 from '../../assets/service3.jpeg';
import serviceImg4 from '../../assets/service4.jpeg';

const images = [serviceImg1, serviceImg2, serviceImg3, serviceImg4];

function Header({ heading }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slideWidth = 320;

  function scrollLeft() {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(prevIndex => prevIndex === 0 ? images.length - 1 : prevIndex - 1);
  }

  function scrollRight() {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(prevIndex => prevIndex === images.length - 1 ? 0 : prevIndex + 1);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <div style={{ overflow: 'hidden', background: '#000' }}>
      <section className="header" style={{
        color: 'white',
        textAlign: 'center',
        padding: '50px 0',
        position: 'relative',
        maxWidth: '100vw',
        margin: '0 auto'
      }}>
        <div style={{ position: 'relative', width: '100%', height: '240px' }}>
          <button
            onClick={scrollLeft}
            disabled={isAnimating}
            style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              cursor: 'pointer',
              fontSize: '24px'
            }}
          >
            {'<'}
          </button>

          <div style={{
            display: 'flex',
            position: 'absolute',
            left: '50%',
            transform: `translateX(-50%) translateX(-${currentIndex * slideWidth}px)`,
            transition: 'transform 0.5s ease-in-out',
            gap: '20px'
          }}>
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`service-${idx + 1}`}
                style={{
                  width: '300px',
                  height: '200px',
                  flexShrink: 0,
                  objectFit: 'cover',
                  borderRadius: '20px',
                  border: idx === currentIndex ? '3px solid #fff' : '3px solid transparent',
                  transition: 'all 0.3s ease',
                  transform: `scale(${idx === currentIndex ? 1.1 : 0.9})`,
                  opacity: idx === currentIndex ? 1 : 0.5
                }}
              />
            ))}
          </div>
          {/* done */}
          {/* {done2} */}

          <button
            onClick={scrollRight}
            disabled={isAnimating}
            style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              cursor: 'pointer',
              fontSize: '24px'
            }}
          >
            {'>'}
          </button>
        </div>

        <div style={{ position: 'relative', zIndex: 1, marginTop: '20px' }}>
          <h1>{heading}</h1>
          <p>Choose the best plan that suits your needs</p>
        </div>
      </section>
    </div>
  );
}

export default Header;