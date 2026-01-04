import React, { useContext } from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import { contactInfo } from "../../portfolio";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import ProfilePic from "../../assets/images/me.jpeg"; // ✅ FIXED

export default function Contact() {
  const { isDark } = useContext(StyleContext);

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">

          {/* LEFT SIDE */}
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>

            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>

            <div
              className={
                isDark ? "dark-mode contact-text-div" : "contact-text-div"
              }
            >
              {contactInfo.number && (
                <>
                  <a className="contact-detail" href={"tel:" + contactInfo.number}>
                    {contactInfo.number}
                  </a>
                  <br />
                  <br />
                </>
              )}

              <a
                className="contact-detail-email"
                href={"mailto:" + contactInfo.email_address}
              >
                {contactInfo.email_address}
              </a>

              <br />
              <br />
              <SocialMedia />
            </div>
          </div>

          {/* RIGHT SIDE – YOUR PHOTO */}
          <div className="contact-image-div">
            <img
              src={ProfilePic}
              alt="Nishat Tamanna Kabir"
              className="contact-profile-pic"
            />
          </div>

        </div>
      </div>
    </Fade>
  );
}