import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const NavigationScrollReset = (props) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return <>{props.children}</>;
};

export default NavigationScrollReset;
