import React, { useState } from 'react';
import Modal from '../Modal';

const CallToAction = () => {
  const [modal, setModal] = useState(false);

  const toggleBookingModal = () => {
    setModal(prev => !prev);
  };

  return (
    <section className='call-to-action'>
      <h2>Hurry Up Book your Tickets</h2>
      <button onClick={toggleBookingModal} style={{ backgroundColor: 'blue', color: 'white' }}>
        Know more
      </button>

      {modal && <Modal />}
    </section>
  );
};

export default CallToAction;
