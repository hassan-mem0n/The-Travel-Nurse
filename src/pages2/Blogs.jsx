import React from "react";
import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import styles from "./Blogs.module.css";
import blogs from "../assets/blog1(1).png";
import blogs1 from "../assets/blog1.png";
import blogs2 from "../assets/blog2.png";
import blogs3 from "../assets/blog3.png";
import blogs4 from "../assets/blog4.png";
import blogs5 from "../assets/blog5.png";
import blogs6 from "../assets/blog6.png";
const Blogs = () => {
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
                  <h1 className="text-white fw-bold">Blogs</h1>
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
          <div className="row align-items-center">
            {/* Image Column */}
            <div className="col-12 col-md-6 mb-4">
              <img
                src={blogs}
                alt="Blog"
                className="img-fluid w-100 rounded shadow"
              />
            </div>

            {/* Text Content */}
            <div className="col-12 col-md-6">
              <div className="bg-white p-4 rounded shadow text-start h-100 d-flex flex-column justify-content-center">
                <h1 className="text-primary fs-4 fs-md-3">
                  Building Your Own Self-Care Habit
                </h1>
                <p className="fs-6">
                  When it comes to self-care habits, it can be hard to build one
                  that sticks. However, there are a few tricks you can do to
                  create a long-lasting habit for your well-being.
                </p>
                <button className="btn btn-primary mt-2 align-self-start">
                  READ MORE
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>



      <section className="my-3">
        <div className="container">
          <div className="row justify-content-center">
            {/* Card 1 */}
            <div className="col-12 col-sm-6 col-md-4 mb-4 d-flex justify-content-center">
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={blogs1}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title text-primary fw-5">Building Your Own Self-Care Habit</h5>
                  <p className="card-text">
                  When it comes to self-care habits, it can be hard to build one that sticks. However, there are a few tricks you can do to....
                  </p>
                  <a href="#" className="btn btn-primary">
                   READ MORE
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-md-4 mb-4 d-flex justify-content-center">
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={blogs2}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title text-primary fw-5">Building Your Own Self-Care Habit</h5>
                  <p className="card-text">
                   When it comes to self-care habits, it can be hard to build one that sticks. However, there are a few tricks you can do to....
                  </p>
                  <a href="#" className="btn btn-primary">
                   READ MORE
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-md-4 mb-4 d-flex justify-content-center">
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={blogs3}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title text-primary fw-5">Building Your Own Self-Care Habit</h5>
                  <p className="card-text">
                 When it comes to self-care habits, it can be hard to build one that sticks. However, there are a few tricks you can do to....
                  </p>
                  <a href="#" className="btn btn-primary">
                  READ MORE
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-md-4 mb-4 d-flex justify-content-center">
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={blogs4}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title text-primary fw-5">Building Your Own Self-Care Habit</h5>
                  <p className="card-text">
                  When it comes to self-care habits, it can be hard to build one that sticks. However, there are a few tricks you can do to....
                  </p>
                  <a href="#" className="btn btn-primary">
                   READ MORE
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-12 col-sm-6 col-md-4 mb-4 d-flex justify-content-center">
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={blogs5}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title text-primary fw-5">Building Your Own Self-Care Habit</h5>
                  <p className="card-text">
                   When it comes to self-care habits, it can be hard to build one that sticks. However, there are a few tricks you can do to....
                  </p>
                  <a href="#" className="btn btn-primary">
                    READ MORE
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-12 col-sm-6 col-md-4 mb-4 d-flex justify-content-center">
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={blogs6}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title text-primary fw-5">Building Your Own Self-Care Habit</h5>
                  <p className="card-text">
                  When it comes to self-care habits, it can be hard to build one that sticks. However, there are a few tricks you can do to....
                  </p>
                  <a href="#" className="btn btn-primary">
                  READ MORE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blogs;
