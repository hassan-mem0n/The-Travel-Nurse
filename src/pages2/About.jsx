import React from "react";
import styles from "./About.module.css";

import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import About2 from "../assets/About2img.png";
import phare from "../assets/phare.png";
import humanArro from "../assets/humanArro.png";
import doctor1 from "../assets/doctor1.png";
import doctor2 from "../assets/doctor2.png";
import doctor3 from "../assets/doctor3.png";

const About = () => {
  const images = [
  { src: doctor1, text: "Nurse Ren" },
  { src: doctor2, text: "Nurse any" },
  { src: doctor3, text: "Nurse lusa" }
];
  return (
    <>
      <section className="my-3">
        <div className={styles.header}>
          <div className="container">
            <div className="row d-flex align-items-center">
              <div
                className={`col-md-2 col-12 d-flex flex-md-column flex-row justify-content-center justify-content-md-start gap-3 mb-4 mb-md-0 ${styles.headerImage}`}
              >
                <img src={facebook} alt="Facebook" />
                <img src={twiter} alt="Twitter" />
                <img src={linkedin} alt="LinkedIn" />
                <img src={massage} alt="Message" />
                <img src={instagram} alt="Instagram" />
                <img src={pintress} alt="Pinterest" />
                <img src={youtube} alt="YouTube" />
              </div>

              <div className="col-md-4 col-12">
                <div
                  className={`${styles.headerText} text-center text-md-start`}
                >
                  <h1 className="text-white fw-bold">Are You a </h1>
                  <h1 className="text-white fst-italic">Healthcare Worker</h1>
                  <p className="lead text-white">
                    looking to explore the wonders of contract work and
                    traveling?
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.scrollHeadImg}>
              <img src={scrollImg} style={{ width: "101px" }} alt="Scroll" />
            </div>
          </div>
        </div>
      </section>

      <section className="my-5">
        <div className="container">
          <div className={`row ${styles.introSection}`}>
            <div className={`col-md-4 offset-md-2 my-3 ${styles.imageWrap}`}>
              <img
                src={About2}
                alt="About"
                width="100%"
                className="img-fluid"
              />
            </div>

            <div className={`col-md-6 ${styles.overlayBox}`}>
              <h1 className="text-primary">Introduction to Travel Nurse</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut l ...
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="section my-5">
  <div className="container">
    {/* Heading */}
    <div className="row mb-4">
      <div className="col-12 text-center">
        <h1 className="text-primary">Lorem ipsum dolor sit amet</h1>
        <h1 className="text-primary fw-bold">
          Consectetur Adipiscing Elit
        </h1>
      </div>
    </div>

    {/* Mission & Vision Cards */}
    <div className="row g-4">
      <div className="col-12 col-md-6">
        <div className={`p-4 text-white ${styles.colo} h-100`}>
          <div className="text-end mb-2">
            <img src={phare} alt="Mission Icon" width={70} />
          </div>
          <h1 className="text-start">Mission</h1>
          <p className="lead">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt...
          </p>
        </div>
      </div>

      <div className="col-12 col-md-6">
        <div className="p-4 bg-primary text-white h-100">
          <div className="text-end mb-2">
            <img src={humanArro} alt="Vision Icon" width={70} />
          </div>
          <h1 className="text-start">Vision</h1>
          <p className="lead">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt...
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="container ">
  <h1 className="text-primary text-center my-5">Our Team</h1>
      <div className="row justify-content-center">
        {images.map((img, index) => (
          <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className={styles.imageHoverBox}>
              <img src={img.src} alt={`Image ${index + 1}`} className={styles.image} />
              <div className={styles.overlay}>
                <div className={styles.overlayText}>{img.text}</div>
              <button className="btn btn-primary text-dark">learn more</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    </>
  );
};

export default About;
