import React, { useState, useEffect } from "react";
import axios from "axios";
import "../cssfiles/Contact.css";

function Contact() {
  const [cont_newFormData, setCont_newFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [cont_newIsSubmitting, setCont_newIsSubmitting] = useState(false);
  const [cont_newIsSuccess, setCont_newIsSuccess] = useState(false);

  const cont_newHandleSubmit = async (e) => {
    e.preventDefault();
    setCont_newIsSubmitting(true);

    try {
      await axios.post("http://localhost:5000/api/contacts", cont_newFormData);
      setCont_newIsSuccess(true);
      setCont_newFormData({ name: "", email: "", message: "" });

      setTimeout(() => {
        setCont_newIsSuccess(false);
      }, 2000);
    } catch (err) {
      console.error("Error sending message:", err);
      alert("Failed to send message");
    } finally {
      setCont_newIsSubmitting(false);
    }
  };

  useEffect(() => {
    // Add intersection observer for scroll animations
    const cont_newObserverOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const cont_newObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("cont_newVisible");
        }
      });
    }, cont_newObserverOptions);

    document.querySelectorAll(".cont_newFadeIn").forEach((el) => {
      cont_newObserver.observe(el);
    });

    // Input focus effects
    document
      .querySelectorAll(".cont_newFormInput, .cont_newFormTextarea")
      .forEach((input) => {
        input.addEventListener("focus", function () {
          this.parentElement.style.transform = "translateY(-2px)";
        });

        input.addEventListener("blur", function () {
          this.parentElement.style.transform = "translateY(0)";
        });
      });

    return () => {
      cont_newObserver.disconnect();
    };
  }, []);

  return (
    <div className="cont_newPage">
      {/* Contact Section */}
      <section className="cont_newContactSection">
        <h1 className="cont_newContactTitle cont_newFadeIn">Contact</h1>

        <div className="cont_newContactContent">
          <div className="cont_newContactForm cont_newFadeIn">
            <form onSubmit={cont_newHandleSubmit}>
              <div className="cont_newFormGroup">
                <input
                  type="text"
                  className="cont_newFormInput"
                  placeholder="NAME"
                  value={cont_newFormData.name}
                  onChange={(e) =>
                    setCont_newFormData({
                      ...cont_newFormData,
                      name: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="cont_newFormGroup">
                <input
                  type="email"
                  className="cont_newFormInput"
                  placeholder="EMAIL ADDRESS"
                  value={cont_newFormData.email}
                  onChange={(e) =>
                    setCont_newFormData({
                      ...cont_newFormData,
                      email: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="cont_newFormGroup">
                <textarea
                  className="cont_newFormTextarea"
                  placeholder="MESSAGE"
                  value={cont_newFormData.message}
                  onChange={(e) =>
                    setCont_newFormData({
                      ...cont_newFormData,
                      message: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <button
                type="submit"
                className={`cont_newSubmitBtn ${
                  cont_newIsSuccess ? "cont_newSuccess" : ""
                }`}
                disabled={cont_newIsSubmitting}
              >
                {cont_newIsSubmitting
                  ? "SENDING..."
                  : cont_newIsSuccess
                  ? "MESSAGE SENT!"
                  : "SEND"}
              </button>
            </form>
          </div>

          <div className="cont_newContactInfo cont_newFadeIn">
            <h3 className="cont_newConnectTitle">LET'S CONNECT</h3>
            <p className="cont_newInfoText">
              From handcrafted flower bouquets to personalized gift boxes, we
              deliver meaningful moments right to your door. Every item is
              designed to make gifting effortless and special.
            </p>

            <p className="cont_newInfoText">
              Enjoy custom wrapping, free 10% off on orders over Rs. 10000, and
              islandwide delivery. Whether it’s a birthday, anniversary, or just
              because — we’re here to help you celebrate.
            </p>

            <div className="cont_newContactEmail">
              <a
                href="mailto:info@yourcompany.com"
                className="cont_newEmailLink"
              >
                kavindujanitham2248@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="cont_newGallerySection">
        <div className="cont_newGalleryGrid cont_newFadeIn">
          <div className="cont_newGalleryItem">
            <img
              src="https://i.postimg.cc/KYKJbD98/Prettiest-Peony-Flower-Bouquet-in-Pink-Soft-Romantic-Elegant.jpg' viewBox='0 0 300 300'><rect fill='%23d4c4b0' width='300' height='300'/><rect fill='%23a8956f' x='50' y='50' width='200' height='200'/><circle fill='%236b5a41' cx='150' cy='150' r='60'/></svg>"
              alt="Gallery 1"
              className="cont_newGalleryImg"
            />
          </div>
          <div className="cont_newGalleryItem">
            <img
              src="https://i.postimg.cc/PrrbhMJn/download.jpg' viewBox='0 0 300 300'><rect fill='%23c9b896' width='300' height='300'/><path fill='%239d8b6f' d='M0,150 Q150,50 300,150 L300,300 L0,300 Z'/><circle fill='%235a4a37' cx='100' cy='80' r='20'/><circle fill='%235a4a37' cx='220' cy='120' r='25'/></svg>"
              alt="Gallery 2"
              className="cont_newGalleryImg"
            />
          </div>
          <div className="cont_newGalleryItem">
            <img
              src="https://i.postimg.cc/G2m399yt/8-Ways-to-Add-a-Magical-Touch-to-Your-Gift-Giving-GIVEAWAY.jpg' viewBox='0 0 300 300'><rect fill='%23b8a584' width='300' height='300'/><polygon fill='%238a7962' points='150,50 250,200 50,200'/><rect fill='%23594a3a' x='100' y='150' width='100' height='100'/></svg>"
              alt="Gallery 3"
              className="cont_newGalleryImg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
