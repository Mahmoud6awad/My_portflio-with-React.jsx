import { useState } from "react";
import "./Main.css";

const Main = () => {
  const [currentActive, setcurrentActive] = useState("all");
  return (
    <main className="flex">
      <section className="flex left-section">
        <button
          onClick={() => {
            setcurrentActive("all");
          }}
          className={currentActive === "all" ? "active" : null}
        >
          All Projects
        </button>

        <button
          onClick={() => {
            setcurrentActive("css");
          }}
          className={currentActive === "css" ? "active" : null}
        >
          Html & css
        </button>
        <button
          onClick={() => {
            setcurrentActive("js");
          }}
          className={currentActive === "js" ? "active" : null}
        >
          JavaScript
        </button>
        <button
          onClick={() => {
            setcurrentActive("React");
          }}
          className={currentActive === "React" ? "active" : null}
        >
          React & MUI
        </button>
        <button
          onClick={() => {
            setcurrentActive("Node");
          }}
          className={currentActive === "Node" ? "active" : null}
        >
          Node & Express
        </button>
      </section>

      <section className="flex right-section">
        {/* number1 */}

        <article className="card">
          <img src="/img1.jpg" alt="" />
          <div className="box">
            <h1 className="title">Personal-protfolio</h1>
            {/* اسم المشروع */}

            <p className="sub-title">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
              quaerat quibusdam! Assumenda quas sapiente dignissimos.
            </p>
            <div className="flex icons">
              <div style={{ gap: "11px" }} className="flex">
                <a href="" target="_blank" rel="noopener noreferrer">
                  <div className="icon-link"></div>
                </a>
                <a
                  href="https://github.com/Mahmoud6awad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon-github"></div>
                </a>
              </div>

              <a
                className="link "
                href="https://mahmoud6awad.github.io/personal_protfolio/"
              >
                more <span className="icon-forward"></span>
              </a>
              {/* مكان لينكات المشروع */}
            </div>
          </div>
        </article>

        {/* number2 */}

        <article className=" card">
          <img src="/img2.jpeg" alt="" />
          <div className="box">
            <h1 className="title">Ramadan Series</h1>
            {/* اسم المشروع */}

            <p className="sub-title">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
              quaerat quibusdam! Assumenda quas sapiente dignissimos.
            </p>
            <div className="flex icons">
              <div style={{ gap: "11px" }} className="flex">
                <a href="" target="_blank" rel="noopener noreferrer">
                  <div className="icon-link"></div>
                </a>
                <a
                  href="https://github.com/Mahmoud6awad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon-github"></div>
                </a>
              </div>

              <a
                className="link"
                href=" https://mahmoud6awad.github.io/Ramadan-series/"
              >
                more <span className="icon-forward"></span>
              </a>
              {/* مكان لينكات المشروع */}
            </div>
          </div>
        </article>
        {/* number3 */}

        <article className=" card">
          <img src="/img3.jpg" alt="" />
          <div className="box">
            <h1 className="title">Customer reviews</h1>
            {/* اسم المشروع */}

            <p className="sub-title">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
              quaerat quibusdam! Assumenda quas sapiente dignissimos.
            </p>
            <div className="flex icons">
              <div style={{ gap: "11px" }} className="flex">
                <a href="" target="_blank" rel="noopener noreferrer">
                  <div className="icon-link"></div>
                </a>
                <a
                  href="https://github.com/Mahmoud6awad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon-github"></div>
                </a>
              </div>

              <a
                className="link"
                href="https://mahmoud6awad.github.io/customer-reviews/"
              >
                more <span className="icon-forward"></span>
              </a>
              {/* مكان لينكات المشروع */}
            </div>
          </div>
        </article>

        {/* number4 */}

        <article className="card">
          <img src="/img4.jpg" alt="" />
          <div className="box">
            <h1 className="title">Password- generator</h1>
            {/* اسم المشروع */}

            <p className="sub-title">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
              quaerat quibusdam! Assumenda quas sapiente dignissimos.
            </p>
            <div className="flex icons">
              <div style={{ gap: "11px" }} className="flex">
                <a href="" target="_blank" rel="noopener noreferrer">
                  <div className="icon-link"></div>
                </a>
                <a
                  href="https://github.com/Mahmoud6awad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon-github"></div>
                </a>
              </div>

              <a
                className="link"
                href="https://mahmoud6awad.github.io/password-generator/"
              >
                more <span className="icon-forward"></span>
              </a>
              {/* مكان لينكات المشروع */}
            </div>
          </div>
        </article>

        {/* number5 */}

        <article className=" card">
          <img src="/img3.jpg" alt="" />
          <div className="box">
            <h1 className="title">Customer reviews</h1>
            {/* اسم المشروع */}

            <p className="sub-title">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
              quaerat quibusdam! Assumenda quas sapiente dignissimos.
            </p>
            <div className="flex icons">
              <div style={{ gap: "11px" }} className="flex">
                <a href="" target="_blank" rel="noopener noreferrer">
                  <div className="icon-link"></div>
                </a>
                <a
                  href="https://github.com/Mahmoud6awad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon-github"></div>
                </a>
              </div>

              <a
                className="link"
                href="https://mahmoud6awad.github.io/customer-reviews/"
              >
                more <span className="icon-forward"></span>
              </a>
              {/* مكان لينكات المشروع */}
            </div>
          </div>
        </article>
        {/* number6 */}

        <article className=" card">
          <img src="/img5.jpeg" alt="" />
          <div className="box">
            <h1 className="title">Ramadan Series</h1>
            {/* اسم المشروع */}

            <p className="sub-title">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
              quaerat quibusdam! Assumenda quas sapiente dignissimos.
            </p>
            <div className="flex icons">
              <div style={{ gap: "11px" }} className="flex">
                <a href="" target="_blank" rel="noopener noreferrer">
                  <div className="icon-link"></div>
                </a>
                <a
                  href="https://github.com/Mahmoud6awad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon-github"></div>
                </a>
              </div>

              <a
                className="link"
                href="https://mahmoud6awad.github.io/Ramadan-series/"
              >
                more <span className="icon-forward"></span>
              </a>
              {/* مكان لينكات المشروع */}
            </div>
          </div>
        </article>
      </section>
    </main>
  );
};

export default Main;
