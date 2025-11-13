import { useState } from "react";
import "./contact.css";
import Lottie from "lottie-react";
import doneAnimation from "../../../public/animation/done.json";
import contactAnimation from "../../../public/animation/contact.json";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const data = new FormData(form);

    fetch("https://formsubmit.co/ajax/mahmoud6awad3@gmail.com", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (response.ok) {
          setSubmitted(true);
          form.reset();

          // نخفي رسالة الشكر بعد 5 ثواني تلقائيًا عشان تقدر تبعت رسالة جديدة
          setTimeout(() => {
            setSubmitted(false);
          }, 5000);
        } else {
          alert("حدث خطأ أثناء الإرسال، حاول مرة أخرى.");
        }
      })
      .catch(() => {
        alert("حدث خطأ أثناء الإرسال، تحقق من اتصال الإنترنت.");
      });
  };

  return (
    <div>
      <section className="contact-us">
        <h1 className="title">
          <span className="icon-envelope"></span>
          Contact-Us
        </h1>
        <p className="sub-title">
          Contact us for more information and get notified <br /> when I publish
          something new .
        </p>
        <div style={{ justifyContent: "space-between" }} className="flex">
          <form
            onSubmit={handleSubmit}
            method="POST"
            action="https://formsubmit.co/mahmoud6awad3@gmail.com"
          >
            <div>
              <label htmlFor="email">Email Address:</label>
              <input
                required
                type="email"
                name="email"
                id="email"
                placeholder="email"
              />
            </div>
            <div className="flex" style={{ marginTop: "24px" }}>
              <label htmlFor="message">Your message:</label>
              <textarea
                required
                name="message"
                id="message"
                placeholder="message"
              />
            </div>

            <button className="submit">Submit</button>

            {/* رسالة الشكر والأنيميشن تظهر بعد الإرسال */}
            {submitted && (
              <div
                className="thank-you-message"
                style={{
                  marginTop: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Lottie
                  loop={false}
                  style={{ height: 37 }}
                  animationData={doneAnimation}
                />
                <p>Thanks for your message!</p>
              </div>
            )}
          </form>
          <div className="animatoin">
            <Lottie className="contact-animation" style={{ height: 355 }} animationData={contactAnimation} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
