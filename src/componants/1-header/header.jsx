import React, { useState, useEffect } from "react";
import "./header.css";
const Header = () => {
  const [showModel, setShowModel] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("currentMode") ?? "dark"
  );
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  }, [theme]);
  return (
    <header className=" flex">
      <button
        onClick={() => {
          setShowModel(true);
        }}
        className="menu icon-menu flex"
      ></button>
      <div></div>
      <nav>
        <ul className="flex">
          <li>
            <a href="#home">About</a>
          </li>
          <li>
            <a href="#home">Articles</a>
          </li>
          <li>
            <a href="#home">Projects</a>
          </li>
          <li>
            <a href="#home">Speaking</a>
          </li>
          <li>
            <a href="#home">Contact-Us</a>
          </li>
        </ul>
      </nav>
      <button
        onClick={() => {
          localStorage.setItem(
            "currentMode",
            theme === "dark" ? "light" : "dark"
          );
          setTheme(localStorage.getItem("currentMode"));
        }}
        className="mode flex"
      >
    {theme ==="dark"? (<span className="icon-moon-o"> </span>):(<span className="icon-sun"> </span>)}
      </button>

      {showModel && (
        <div className="fixed">
          <ul className="modal ">
            <li>
              <button
                className="icon-close"
                onClick={() => {
                  setShowModel(false);
                }}
              ></button>
            </li>

            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Articles</a>
            </li>
            <li>
              <a href="">Project</a>
            </li>
            <li>
              <a href="">Speaking</a>
            </li>
            <li>
              <a href="">Uses</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
export default Header;
