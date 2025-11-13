import React from "react";
import Header from "./componants/1-header/header";
import Hero from "./componants/2-hero/hero";
import Main from "./componants/3-main/Main";
import "./index.css";
import Footer from "./componants/5-footer/Footer";
import Contact from "./componants/4-contact/Contact";
import { useEffect, useState } from "react";
function App() {
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        setshowScrollBTN(true);
      } else {
        setshowScrollBTN(false);
      }
    });
  }, []);

  const [showScrollBTN, setshowScrollBTN] = React.useState(false);
  return (
    <div id="up" className="container">
      <Header />

      <Hero />
      <div className="divider"></div>
      <Main />
      <div className="divider"></div>

      <Contact />
      <div className="divider"></div>

      <Footer />

      <a
        style={{ opacity: showScrollBTN ? 1 : 0, transition: "1.5" }}
        href="#up"
      >
        <button className="icon-keyboard_arrow_up scroll2Top"></button>
      </a>
    </div>
  );
}

export default App;
