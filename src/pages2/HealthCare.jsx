import React from "react";
import styles from "./HealthCare.module.css";

import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import bankimg from "../assets/bankimg.png";
import left from "../assets/left.png";
import right from "../assets/right.png";
const HealthCare = () => {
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
                    <h1 className="text-white fw-bold">Healthcare Agencies</h1>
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

      <section className="my-3">
        <div className="container">
          <div className="row">
            {/* Filter Sidebar */}
            <div
              className={`col-12 col-md-4 order-2 order-md-1 mb-4 rounded-4 shadow-sm p-3${styles.whiteBoxShadow}`}
            >
              <h4 className="text-white p-2 bg-primary rounded-top">Filter</h4>

              {[
                "Company provided insurance and company benefits (36)",
                "Therapy (21)",
                "Midlevel (1)",
                "Allied Health (13)",
                "Physician (9)",
                "Staffs Mid Levels (16)",
                "Allows New Grads (8)",
                "Smaller Company (10)",
                "Join Commission Certified (34)",
                "Larger Company (26)",
                "Offers other opportunities besides regular contract (23)",
                "Company is at least 5 years old (35)",
                "Travel reimbursements (34)",
                "Credential and Onboarding reimbursement (34)",
                "Nurses (29)",
                "Contracts in all 50 States (27)",
                "Education Assistance (28)",
                "Recruitment Assistance (33)",
              ].map((label, i) => (
                <div className="form-check my-2" key={i}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`filter${i}`}
                  />
                  <label className="form-check-label" htmlFor={`filter${i}`}>
                    {label}
                  </label>
                </div>
              ))}
            </div>

            {/* Results Section */}
            <div className="col-12 col-md-8 order-1 order-md-2">
              <h2 className="text-center mb-4">Therapy (21) Results Found</h2>
              <div className="row">
                {[...Array(10)].map((_, i) => (
                  <div className="col-sm-12 col-md-6 col-lg-4 mb-4" key={i}>
                    <div className="card h-100 shadow-sm">
                      <img
                        src={bankimg}
                        className="card-img-top img-fluid"
                        alt="Company"
                      />
                      <div className="card-body">
                        <h5 className="card-title text-primary">
                          ABB Staffing
                        </h5>
                        <p className="card-text">
                          RN, CNA, LVN-LPN, Respiratory Tech, Imaging Tech,
                          Med/Lab Tech, Surg Tech, Nuc Med, Mid-Level,
                          Physician, PT/OT/OC Therapy
                        </p>
                      </div>
                    </div>
                    
                  </div>
                ))}
                
              </div>
              
            </div>

          </div>
         <div className="row">
  <div className="col-12">
    <div className="d-flex align-items-center justify-content-center flex-wrap gap-2">


      {/* Text Items */}
      <div className="d-flex align-items-center justify-content-center flex-wrap gap-3 ">
        <img src={left} alt="Left" className="img-fluid" style={{ maxHeight: '40px' }} />
        <div className="p-2 rounded bg-primary text-white border border-black border-2">1</div>
        <div className="p-2 bg-light rounded  border border-black border-2">2</div>
        <div className="p-2 bg-light rounded  border border-black border-2">3</div>
        <div className="p-2 bg-light rounded  border border-black border-2">4</div>
        <img src={right} alt="Right" className="img-fluid" style={{ maxHeight: '40px' }} />
      </div>

      
    </div>
  </div>
</div>

        </div>
      </section>
    </>
  );
};

export default HealthCare;
