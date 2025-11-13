import React from "react";
import "./hero.css";
import Lottie from "lottie-react";
import devAnimation from "../../../public/animation/dev.json";
import { useRef } from "react";
const Hero = () => {
  const lottieRef = useRef();
  return (
    <section className="hero flex">
      <div className="left-section">
        <div className="parent-avatar">
          <img src="/img.jpg" className="avatar" alt="avatar" />
          <span className="icon-verified"></span>
        </div>
        <h1 class="title">
          I,m Mahmoud Awaad <br />
          Iam Full Stack developer
        </h1>
        <p class="sub-title">
          I’m a developer experienced in building websites for small and
          medium-sized businesses. Whether you’re trying to win work, list your
          services, or create a new online store, I can help. Knows HTML and
          CSS3, PHP, jQuery, Wordpress,js,React.js, and SEO and more. Full
          project management from start to finish Regular communication is
          important to me, so let’s keep in touch
        </p>
        <div className="all-icons flex">
          <a
            href="https://twitter.com/your_username"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon icon-twitter"></div>
          </a>

          <a
            href="https://www.facebook.com/share/1AYTch2hTE/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon icon-facebook-square"></div>
          </a>
          <a
            href="https://github.com/Mahmoud6awad"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon icon-github"></div>
          </a>
          <a
            href="https://www.linkedin.com/in/mahmoud-mohammed-b89123334"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon icon-linkedin-square"></div>
          </a>
          <a
            href="https://www.instagram.com/mahmoud_mohammed2025?igsh=c3g1MXl6ZGNjanR4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon icon-instagram"></div>
          </a>
        </div>
      </div>

      <div className="right-section animation">
        <Lottie
          lottieRef={lottieRef}
          onLoadedImages={() => {
            lottieRef.current.setSpeed(0.5);

          }}
          style={{ height: 500 }}
          animationData={devAnimation}
        />
      </div>
    </section>
  );
};
export default Hero;
