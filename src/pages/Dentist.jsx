import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { faqData, pageBannerData } from "../constants/Data";
import Banner from "../components/Banner";
import ScrollingInfo from "../components/ScrollingInfo";
import CustomButton from "../components/Button";
import ReviewSection from "../components/ReviewSection";
import { Figure } from "react-bootstrap";
import Therapist1 from "../assets/Images/gowthaman.jpg";
import Award1 from "../assets/Images/icon-award-1.svg";
import Award2 from "../assets/Images/icon-award-2.svg";
import Award3 from "../assets/Images/icon-award-3.svg";
import Award4 from "../assets/Images/icon-award-4.svg";
import Calender from "../assets/Images/icon-cta.svg";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";


const Dentist = () => {
  return (
    <>
          <Helmet>
            {/* Basic SEO */}
            <title>Our Dentist | Uniworld Dental Care | Gowthaman</title>

            <meta
              name="description"
              content="Uniworld Dental Care provides compassionate dental care led by Gowthaman, offering restorative, preventive and cosmetic dentistry."
            />

            <meta
              name="keywords"
              content="uniworld dental care, dentist Gowthaman, dentist near me, cosmetic dentist, dental implants, family dentistry"
            />

            <meta name="author" content="Uniworld Dental Care" />
            <meta name="robots" content="index, follow" />
            <link rel="canonical" href="https://uniworlddentalcare.com.au/" />

            {/* Open Graph */}
            <meta
              property="og:title"
              content="Uniworld Dental Care | Expert Family & Cosmetic Dentistry"
            />
            <meta
              property="og:description"
              content="Uniworld Dental Care provides compassionate dental care led by Gowthaman, offering restorative, preventive and cosmetic dentistry."
            />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://uniworlddentalcare.com/" />
            <meta property="og:site_name" content="Uniworld Dental Care" />

            {/* Social Links */}
            <meta
              property="og:see_also"
              content="https://www.instagram.com/uniworlddentalcare/"
            />
            <meta
              property="og:see_also"
              content="https://www.facebook.com/uniworlddentalcare/"
            />

            {/* Facebook  */}
            <meta property="fb:app_id" content="#" />
            <meta property="fb:admins" content="https://www.facebook.com/uniworlddentalcare/" />

            {/* Instagram */}
            <meta name="instagram:title" content="Uniworld Dental Care" />
            <meta
              name="instagram:description"
              content="Uniworld Dental Care provides compassionate dental care led by Gowthaman, offering restorative, preventive and cosmetic dentistry."
            />
            <meta name="instagram:site" content="uniworlddentalcare" />
          </Helmet>

      <div className="container-fluid p-0">
        {/* Banner Section */}
        <Banner bannerData={pageBannerData.dentist} />

        {/* Profile Section */}
        <section className="py-5">
          <div className="container rounded-5 d-flex flex-column flex-md-row">
            {/* Image Section */}
            <Figure className="image-anime reveal box position-relative d-inline-flex overflow-hidden col-12 col-md-5 white-back rounded-start-5 image-figure dentist-image">
                <img
                src={Therapist1}
                alt="Dental Practitioner"
                className="img-fluid dentist-image"
              />
            </Figure>

            {/* Content Section */}
            <div
              className="col-12 col-md-7 back-dark d-flex flex-column p-5 justify-content-center rounded-end-5"
              style={{ height: "695px" }}
            >
              <div>
                <h1 className="text-white heading mt-5">Gowthaman</h1>
                <h6 className="text-white">Founder & Principal Dentist</h6>
                <p className="text-white mt-5 fs-5">
                  With over 7 years of clinical experience, Gowthaman is
                  known for a patient-centred approach grounded in modern
                  dentistry. he has expertise in restorative, preventive and
                  cosmetic treatments — helping patients achieve healthy,
                  functional, and confident smiles.
                </p>
              </div>

              <motion.div
                className="d-flex mt-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <ul className="text-white fs-5 list-unstyled ">
                  <li>
                    <span>Position:</span>
                  </li>
                  <li className="mt-2">
                    <span>Experience:</span>
                  </li>
                  <li className="mt-2">
                    <span>Special Interests:</span>
                  </li>
                </ul>

                <ul className="text-white fs-5 list-unstyled ms-3">
                  <li>
                    <span>dentist</span>
                  </li>
                  <li className="mt-2">
                    <span>7+ Years</span>
                  </li>
                  <li className="mt-2">
                   <span>General Dentistry • Cosmetic Dentistry </span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                className="d-flex align-items-center gap-4 d-none d-md-flex mt-4 mb-5"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
                viewport={{ once: true }}
              >
                <a
                  href="https://www.facebook.com/uniworlddentalcare/"
                  className="text-white social-icon"
                  aria-label="Visit Uniworld Dental Care on Facebook"
                >
                  <i className="bi bi-facebook fs-5" aria-hidden="true"></i>
                </a>

                {/* <a
                  href="#"
                  className="text-white social-icon"
                  aria-label="Visit Maxfit Physiotherapy on Twitter"
                >
                  <i className="bi bi-twitter fs-5" aria-hidden="true"></i>
                </a> */}

                <a
                  href="https://www.instagram.com/uniworlddentalcare/"
                  className="text-white social-icon"
                  aria-label="Visit Uniworld Dental Care on Instagram"
                >
                  <i className="bi bi-instagram fs-5" aria-hidden="true"></i>
                </a>

                {/* <a
                  href="#"
                  className="text-white social-icon"
                  aria-label="Visit Maxfit Physiotherapy on YouTube"
                >
                  <i className="bi bi-youtube fs-5" aria-hidden="true"></i>
                </a> */}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Personal Info Section */}
        {/* <section className="py-5">
          <div className="container">
            <div className="row g-5">
              <motion.div
                className="col-lg-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="custom-border rounded-5 p-4">
                  <h2 className="mb-3 heading dark-text fw-bold">
                    Personal Info
                  </h2>
                  <p className="mb-3 para">
                    Gowthaman is the Founder & Principal Physiodentist at
                    MAXFIT Physiotherapy, with over 20 years of clinical
                    experience across diverse healthcare settings. She is known
                    for a holistic, client-focused approach that combines
                    clinical excellence with genuine compassion.
                  </p>
                  <p className="para">
                    Priyanka is passionate about musculoskeletal care, women’s
                    health, and aged care. Her goal is to help every client
                    reduce pain, restore movement, improve mobility, and
                    maintain long-term independence through personalised,
                    evidence-based treatment plans.
                  </p>
                </div>

                <motion.div
                  className="mt-5 custom-border rounded-5 px-4 pb-5"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className="mb-3 heading fw-bold dark-text mt-4">
                    Professional Recognition & Training
                  </h2>
                  <p className="mb-4 para">
                    Priyanka’s practice is grounded in integrity, empathy, and
                    clinical excellence. She is committed to continuous
                    professional development and advanced training in areas
                    including pelvic floor therapy, chronic pain management, and
                    musculoskeletal rehabilitation—ensuring every client
                    receives evidence-based, up-to-date care.
                  </p>

                  <div className="row">
                    <div className="col-6 border-end border-bottom d-flex justify-content-center p-3">
                      <img src={Award1} alt="Award 1" className="img-fluid" />
                    </div>
                    <div className="col-6 border-start border-bottom d-flex justify-content-center p-3">
                      <img src={Award2} alt="Award 2" className="img-fluid" />
                    </div>
                    <div className="col-6 border-end border-top d-flex justify-content-center p-3">
                      <img src={Award3} alt="Award 3" className="img-fluid" />
                    </div>
                    <div className="col-6 border-start border-top d-flex justify-content-center p-3">
                      <img src={Award4} alt="Award 4" className="img-fluid" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                className="col-lg-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="custom-border rounded-5 px-4 pb-5">
                  <h2 className="mb-4 dark-text heading fw-bold pt-4">
                    Professional Skills
                  </h2>

                  {[
                    { skill: "Clinical Assessment & Diagnosis", value: "95%" },
                    {
                      skill: "Manual Therapy & Soft Tissue Techniques",
                      value: "95%",
                    },
                    {
                      skill: "Chronic Pain Education & Management",
                      value: "92%",
                    },
                    {
                      skill: "Exercise Therapy & Rehabilitation",
                      value: "94%",
                    },
                    { skill: "Posture & Movement Retraining", value: "90%" },
                    {
                      skill: "Women’s Health & Pelvic Floor Care",
                      value: "88%",
                    },
                  ].map((item, i) => (
                    <motion.div
                      className="mb-4"
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: i * 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="d-flex justify-content-between">
                        <span className="dark-text fs-5">{item.skill}</span>
                        <span className="dark-text fs-5">{item.value}</span>
                      </div>
                      <div className="progress">
                        <div
                          className="progress-bar back-light"
                          style={{ width: item.value }}
                        ></div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="custom-border rounded-5 p-4 mt-5"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="d-flex align-items-start gap-3 p-2">
                    <div
                      className={`service-card__icon icon-bg mb-4 rounded-3 p-3 d-flex align-items-center justify-content-center `}
                    >
                      <img src={Calender} alt="{title}" className="p-2" />
                    </div>
                    <div>
                      <h3 className="heading dark-text mb-4 pb-3">
                        Ready to move better, live stronger?
                      </h3>
                      <p className="mb-4 para pb-3">
                        Book your initial consultation at MAXFIT Physiotherapy
                        and receive a personalised, evidence-based plan to
                        relieve pain, restore movement, and build long-term
                        confidence in your body.
                      </p>
                      <CustomButton
                        text="Book Appointment"
                        icon={<i className="bi bi-arrow-right"></i>}
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section> */}

       

        {/* Review */}
        <ReviewSection />

        {/* Scrolling  Section */}
        <ScrollingInfo />
      </div>
    </>
  );
};

export default Dentist;
