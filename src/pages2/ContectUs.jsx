import React from 'react'
import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import styles from "./ContectUs.module.css";
const ContectUs = () => {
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
                      <h1 className="text-white fw-bold">Contact Us</h1>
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
          <h1 className="text-primary text-center fw-bold">Fill the form</h1>
          <p className="text-center my-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
          </p>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">First Name*</label>
              <input type="text" name="firstName" className="form-control" placeholder="Enter first name" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Last Name*</label>
              <input type="text" name="lastName" className="form-control" placeholder="Enter last name" />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Email*</label>
              <input type="email" name="email" className="form-control" placeholder="Enter email" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Phone Number*</label>
              <input type="text" name="phone" className="form-control" placeholder="Enter phone" />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">City</label>
              <input type="text" name="city" className="form-control" placeholder="Enter city" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">State</label>
              <input type="text" name="state" className="form-control" placeholder="Enter state" />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label">Role</label>
            <select name="role" className="form-select">
              <option value="Social Media marketing">Social Media Marketing</option>
              <option value="Web Dev">Web Development</option>
              <option value="2D/3D Animator">2D/3D Animator</option>
              <option value="Backend Developer">Backend Developer</option>
            </select>
          </div>

          <p className="mt-3 small">
            By registering on our platform, you agree to the <span className="text-primary">User Agreement</span> and acknowledge our <span className="text-primary">Privacy Policy</span>.
          </p>

          <div className="d-flex justify-content-end">
            <button type="button" className="btn btn-success px-4">CONTINUE</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>

    </>
  )
}

export default ContectUs
