import React from "react";
import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import uploadimg from "../assets/uploadimg.png";
import styles from "./Join2.module.css";
const Join = () => {
  return (
    <>
      <section className="my-5 lh-5">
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
                  <h1 className="text-white fw-bold">Join the Network!</h1>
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
      <section>
        <div className="container my-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-11 col-sm-12">
              <form className={`p-4 p-md-5 rounded ${styles.whiteBoxShadow}`}>
                <h1 className="text-primary text-center fw-bold">Inquiry</h1>
                <p className="text-center my-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam.
                </p>
                <div className="radios d-flex gap-3 my-5">
                  <div className="radio1">
                    <input type="radio" name="Event" id="Event" /> Event
                  </div>
                  <div className="radio2">
                    <input type="radio" name="Partnerships" id="Partnerships" />{" "}
                    Partnerships
                  </div>
                  <div className="radio3">
                    <input type="radio" name="Ads" id="Ads" /> Ads
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Name of Company*</label>
                    <input
                      type="text"
                      name="firstName"
                      className="form-control"
                      placeholder="Enter first name"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Website*</label>
                    <input
                      type="text"
                      name="lastName"
                      className="form-control"
                      placeholder="Enter last name"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email Address*</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone Number*</label>
                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                      placeholder="Enter number"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="city"
                      className="form-control"
                      placeholder="Enter city"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      name="state"
                      className="form-control"
                      placeholder="Enter state"
                    />
                  </div>
                  <div class="col-md-8">
                    <label for="exampleTextarea" class="form-label">
                      Message*
                    </label>
                    <textarea
                      class="form-control"
                      id="exampleTextarea"
                      rows="6"
                      placeholder="TYPE HERE..."
                    ></textarea>
                  </div>
                </div>

                  <div className="container mt-4">
      <div className="row g-3 justify-content-center">
        <div className="col-12 col-sm-6 col-md-4">
          <div className={styles.dottedBorder}>
            <img src={uploadimg} alt="Upload" />
            <p>Upload Images</p>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-4">
          <div className={styles.dottedBorder}>
            <img src={uploadimg} alt="Upload" />
            <p>Upload Images</p>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-4">
          <div className={styles.dottedBorder}>
            <img src={uploadimg} alt="Upload" />
            <p>Upload Images</p>
          </div>
        </div>
      </div>
    </div>

                <div className="d-flex justify-content-center mt-3">
                  <button type="button" className="btn btn-primary px-4">
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Join;
