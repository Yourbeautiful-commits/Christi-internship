import React, { useState, useEffect } from "react";

  const Countdown = ({expiryDate}) => {
    const [timeLeft, setTimeLeft] = useState("");
  

    useEffect(() => {
      function updateTimer() {
        const millisLeft = expiryDate - Date.now();

        if (millisLeft <= 0) {
          setTimeLeft("EXPIRED");
          return;
        }

        const hours = Math.floor(millisLeft / (1000 * 60 * 60));
        const minutes = Math.floor((millisLeft / (1000 * 60)) % 60);
        const seconds = Math.floor((millisLeft / 1000) % 60);

        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    
      updateTimer();
      const interval = setInterval(updateTimer, 1000);
    
      return () => clearInterval(interval);
    }, [expiryDate]);
  
    return <div className="de_countdown">{timeLeft}</div>;
  };

  export default Countdown;