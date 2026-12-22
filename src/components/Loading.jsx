
import { useEffect } from "react";


function Loading({ onFinish }) {

  useEffect(() => {
    const timer = setTimeout(onFinish, 5000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash">

      <div className="house">
        <div className="roof"></div>
        <div className="home">
          <div className="door"></div>
          <div className="window"></div>
        </div>
      </div>

      <h1>Household Job Portal</h1>
      <p>Find Trusted Household Workers in Chennai</p>

      <div className="loader">
        <span></span>
        <span></span>
        <span></span>
      </div>

    </div>
  );
}

export default Loading;
