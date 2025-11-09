import React, { useState } from 'react';
import './Header.css';
import serviceImg1 from '../../assets/service1.jpeg';
import serviceImg2 from '../../assets/service2.jpeg';
import serviceImg3 from '../../assets/service3.jpeg';
import serviceImg4 from '../../assets/service4.jpeg';

const images = [serviceImg1, serviceImg2, serviceImg3, serviceImg4];

const HeaderNew = ({ heading }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollLeft = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const scrollRight = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div>
      <section
        className="header"
        style={{
          background: '#000',
          color: 'white',
          textAlign: 'center',
          padding: '100px 0',
          position: 'relative',
        }}
      >
        <button
          style={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            background: 'rgba(0,0,0,0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: 40,
            height: 40,
            cursor: 'pointer',
          }}
          onClick={scrollLeft}
        >
          {'<'}
        </button>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`service-${idx + 1}`}
              style={{
                width: '300px',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '20px',
                opacity: idx === currentIndex ? 1 : 0.5,
                transition: 'opacity 0.3s',
                border: idx === currentIndex ? '3px solid #fff' : 'none',
              }}
            />
          ))}
        </div>

        <h1>{heading}</h1>
        <p>Choose the best plan that suits your needs</p>

        <button
          style={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            background: 'rgba(0,0,0,0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: 40,
            height: 40,
            cursor: 'pointer',
          }}
          onClick={scrollRight}
        >
          {'>'}
        </button>
      </section>
    </div>
  );
};

export default HeaderNew;
