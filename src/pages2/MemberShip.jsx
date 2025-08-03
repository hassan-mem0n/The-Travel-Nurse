import React from "react";
import tickpic from "../assets/Group 11.png";
import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import styles from "./Membership.module.css";
const MemberShip = () => {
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
                  <h1 className="text-white fw-bold">Why Join Us?</h1>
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
            <div className="row">
              <p>Travel Nurse Network, the most all-inclusive resource connecting thousands of traveling healthcare workers and agents across the country.</p>
                <p className="mt-3">Become a member today and create a portfolio that travels with you! Eliminate multiple Apps with our features to help track, maintain, and share your personal and professional documents. Connect with others and enjoy exclusive events and meetups. Our members-only benefits network with hundreds of businesses, helping healthcare agents and contractors stay organized, informed and connected by hosting services all in one place.</p>
               <div className="container">
  <div className="row">
    <div className="col-lg-4 col-md-6 mb-4">
      <div className={`card ${styles.whiteBoxShadow} h-100`}>
        <div className="heading p-3">
          <h1 className="text-primary">Basic Profile</h1>
          <p className="text-primary">(Individual)</p>
        </div>
        <div className="px-3">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        </div>
        <div className="last d-flex justify-content-between align-items-center px-3 pb-3 mt-auto">
          <button className="btn btn-primary m-2">Choose Plan</button>
          <div className="last-text text-end">
            <h4 className="fw-bold mb-0">$6.65/</h4>
            <h5 className="mb-0">Per Monthly</h5>
          </div>
        </div>
      </div>
    </div>

    {/* Repeat this block for each card */}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className={`card ${styles.whiteBoxShadow} h-100`}>
        <div className="heading p-3">
          <h1 className="text-primary">Basic Profile</h1>
          <p className="text-primary">(Individual)</p>
        </div>
        <div className="px-3">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        </div>
        <div className="last d-flex justify-content-between align-items-center px-3 pb-3 mt-auto">
          <button className="btn btn-primary m-2">Choose Plan</button>
          <div className="last-text text-end">
            <h4 className="fw-bold mb-0">$6.65/</h4>
            <h5 className="mb-0">Per Monthly</h5>
          </div>
        </div>
      </div>
    </div>

    {/* Third card */}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className={`card ${styles.whiteBoxShadow} h-100`}>
        <div className="heading p-3">
          <h1 className="text-primary">Basic Profile</h1>
          <p className="text-primary">(Individual)</p>
        </div>
        <div className="px-3">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        </div>
        <div className="last d-flex justify-content-between align-items-center px-3 pb-3 mt-auto">
          <button className="btn btn-primary m-2">Choose Plan</button>
          <div className="last-text text-end">
            <h4 className="fw-bold mb-0">$6.65/</h4>
            <h5 className="mb-0">Per Monthly</h5>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>



            </div>
          
              
           
  <div className="row">
    <div className="col-lg-4 col-md-6 mb-4">
      <div className={`card ${styles.whiteBoxShadow} h-100`}>
        <div className="heading p-3">
          <h1 className="text-primary">Basissc Profile</h1>
          <p className="text-primary">(Individual)</p>
        </div>
        <div className="px-3">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        </div>
        <div className="last d-flex justify-content-between align-items-center px-3 pb-3 mt-auto">
          <button className="btn btn-primary m-2">Choose Plan</button>
          <div className="last-text text-end">
            <h4 className="fw-bold mb-0">$6.65/</h4>
            <h5 className="mb-0">Per Monthly</h5>
          </div>
        </div>
      </div>
    </div>

    {/* Repeat this block for each card */}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className={`card ${styles.whiteBoxShadow} h-100`}>
        <div className="heading p-3">
          <h1 className="text-primary">Basic Profile</h1>
          <p className="text-primary">(Individual)</p>
        </div>
        <div className="px-3">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        </div>
        <div className="last d-flex justify-content-between align-items-center px-3 pb-3 mt-auto">
          <button className="btn btn-primary m-2">Choose Plan</button>
          <div className="last-text text-end">
            <h4 className="fw-bold mb-0">$6.65/</h4>
            <h5 className="mb-0">Per Monthly</h5>
          </div>
        </div>
      </div>
    </div>

    {/* Third card */}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className={`card ${styles.whiteBoxShadow} h-100`}>
        <div className="heading p-3">
          <h1 className="text-primary">Basic Profile</h1>
          <p className="text-primary">(Individual)</p>
        </div>
        <div className="px-3">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        </div>
        <div className="last d-flex justify-content-between align-items-center px-3 pb-3 mt-auto">
          <button className="btn btn-primary m-2">Choose Plan</button>
          <div className="last-text text-end">
            <h4 className="fw-bold mb-0">$6.65/</h4>
            <h5 className="mb-0">Per Monthly</h5>
          </div>
        </div>
    
    </div>
  </div>
</div>



            
        </div>
    </section>

      <section className="bg-primary text-white ">
        <div className="container ">
          <div className="row ">
            <div className="col-12 my-5">
              <h1 className="text-white">Why Join Us?</h1>
              <ul className="list-unstyled my-3 p-3">
                <li>
                  <img
                    src={tickpic}
                    className="me-2"
                    alt="tick icon"
                    style={{ width: "20px" }}
                  />
                  Connect with Other Healthcare Travelers
                </li>
                <li>
                  <img
                    src={tickpic}
                    className="me-2"
                    alt="tick icon"
                    style={{ width: "20px" }}
                  />
                  Manage and Track Credentials, Licensures, and even Personal
                  documents
                </li>
                <li>
                  <img
                    src={tickpic}
                    className="me-2"
                    alt="tick icon"
                    style={{ width: "20px" }}
                  />
                  Plan and Plot Upcoming Trips, Contracts, and Adventures with
                  our Interactive Maps
                </li>
                <li>
                  <img
                    src={tickpic}
                    className="me-2"
                    alt="tick icon"
                    style={{ width: "20px" }}
                  />
                  Utilize our Resume, Content, and Checklist Generators
                </li>
                <li>
                  <img
                    src={tickpic}
                    className="me-2"
                    alt="tick icon"
                    style={{ width: "20px" }}
                  />
                  Keep Dates, Schedules, and Up Coming Events Organized on your
                  profile Calendar
                </li>
                <li>
                  <img
                    src={tickpic}
                    className="me-2"
                    alt="tick icon"
                    style={{ width: "20px" }}
                  />
                  VIP Members Receive our Monthly Newsletter, Lounge Access,
                  with Discounts, and Exclusive Invites to Pop Up Events and
                  Meet Ups
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MemberShip;
