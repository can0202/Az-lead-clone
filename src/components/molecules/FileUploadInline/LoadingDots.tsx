import React from 'react';
import './LoadingDots.css'; // Import CSS file riêng

export const LoadingDots: React.FC = () => {
  return (
    <div className="container">
      <div className="dot" />
      <div className="dot" />
      <div className="dot" />
      <div className="dot" />
      <div className="dot" />
      <div className="dot" />
      <div className="dot" />
      <div className="dot" />
    </div>
  );
};
