import React from "react";

// Import Swiper styles

import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import event1img from "../assets/Rectangle 33.png";
import event2img from "../assets/Rectangle 33 (1).png";
import event3img from "../assets/Rectangle 33 (2).png";
import arro from "../assets/Frame.png";
import map from "../assets/Untitled-1-01 1.png";
import companyCard from "../assets/Frame 84.png";

import "./pages.css";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <section className="my-3">
        <div className="header">
          <div className="container">
            <div className="row d-flex align-items-center">
              {/* Social Icons vertical aligned on md and larger, horizontal on smaller screens */}
              <div className="header-image col-md-2 col-12 d-flex flex-md-column flex-row justify-content-center justify-content-md-start gap-3 mb-4 mb-md-0">
                <img src={facebook} alt="Facebook" />
                <img src={twiter} alt="Twitter" />
                <img src={linkedin} alt="LinkedIn" />
                <img src={massage} alt="Message" />
                <img src={instagram} alt="Instagram" />
                <img src={pintress} alt="Pinterest" />
                <img src={youtube} alt="YouTube" />
              </div>

              {/* Text Section */}
              <div className="col-md-4 col-12">
                <div className="header-text text-center text-md-start">
                  <h1 className="h1-head-text text-white fw-bold">
                    Welcome To
                  </h1>
                  <h1 className="h1-head-text text-white fst-italic">
                    Travel Nurse Network
                  </h1>
                  <p className="p-head-text lead text-white fs-0">
                    Travel Nurse Network is the leading resource provider for
                    the travel nurse and allied health industry.
                  </p>
                  <p className="p-head-text text-white">
                    We are a nurse created, nurse run business with over 40
                    years of combined experience to share with you. Support your
                    fellow healthcare workers
                  </p>
                  <div className="head-button gap-3">
                    <a href="" className="btn btn-light text-primary">
                      ABOUT US
                    </a>
                    <a href="" className="ms-3 btn btn-light text-primary">
                      JOIN NOW
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-head-img">
              <img src={scrollImg} style={{ width: "101px" }} />
            </div>
          </div>
        </div>
      </section>
      {/*home page event section*/}

      <section className="my-3 mt-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-4 ms-md-5 white-box-shadow my-5">
              <h1 className="event-h1 text-primary">Upcoming Events</h1>
              <ul className="unstyled-listed">
                <li>Conventions</li>
                <li>Hosting Events</li>
                <li>LIVE! Online Events</li>
                <li>MeetUps</li>
                <li>Networking Events</li>
              </ul>
            </div>
            <div className="col-md-12 col-lg-6 col-12 mt-md-5 mt-sm-5">
              <div className="event-detail d-flex  justify-content-between ms-5">
                <div className="event-img">
                  <img src={event1img} alt="" style={{ width: "80px" }} />
                </div>
                <div className="event-date">
                  <h1>Jan 20</h1>
                  <p className="lead">Fri - 8:00pm</p>
                </div>
                <div className="eventName">
                  <h1 className="fs-2">Event name</h1>
                  <p className="lead">Rose Music Hall - Columbia, MO</p>
                </div>
              </div>
              <hr />

              <div className="event-detail d-flex  justify-content-between ms-5">
                <div className="event-img">
                  <img src={event2img} alt="" style={{ width: "80px" }} />
                </div>
                <div className="event-date">
                  <h1>Jan 20</h1>
                  <p className="lead">Fri - 8:00pm</p>
                </div>
                <div className="eventName">
                  <h1 className="fs-2">Event name</h1>
                  <p className="lead">Rose Music Hall - Columbia, MO</p>
                </div>
              </div>
              <hr />
              <div className="event-detail d-flex  justify-content-between ms-5">
                <div className="event-img">
                  <img src={event3img} alt="" style={{ width: "80px" }} />
                </div>
                <div className="event-date">
                  <h1>Jan 20</h1>
                  <p className="lead">Fri - 8:00pm</p>
                </div>
                <div className="eventName">
                  <h1 className="fs-2">Event name</h1>
                  <p className="lead">Rose Music Hall - Columbia, MO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* destani section map section */}
      <section className="my-3">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="arro-img d-flex justify-content-center my-4">
                <img src={arro} style={{ width: "200px" }} />
              </div>
              <div className="map-text text-primary text-center">
                <h1>Choose your destination below </h1>
                <h1>&</h1>
                <h1 className="text-primay styles-font">
                  let the Adventure begin
                </h1>
                <p className="lead text-dark">
                  Click a state in a map below to find information about
                  licensing, housing, traveling, accommodation and much more
                </p>
              </div>
              <div className="map-img d-flex justify-content-center">
                <img
                  src={map}
                  alt=""
                  className=" img-fluid"
                  style={{ width: "900px" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="my-3">
        <div className="company-section">
          <div className="container">
            <div className="row ">
              <div className="col-md-4 ">
                <h1 className="text-white mt-5 styles-font ms-5">
                  Which Company is right for you?{" "}
                </h1>
              </div>
              <div className="col-md-4 offset-md-2 my-5">
                <p className="text-white fw-bold">
                  Browse through hundreds of healthcare staffing companies to
                  find the one that is right for you
                </p>
                <p className="text-white fw-bold">
                  Make sure to reach out to our Placement Consulting and
                  Referral Services for additional information
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* feature section */}
      <section className="my-3 bg-light">
  <div className="featured-company">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h1
            className="text-primary text-center styles-font mb-5"
            style={{ fontSize: "68px" }}
          >
            Featured Companies
          </h1>
        </div>

        {/* Card Grid */}
        {[1, 2, 3, 4].map((item, index) => (
          <div key={index} className="col-6 col-sm-4 col-md-3 mb-4">
            <div className="card h-90">
              <img
  src={companyCard}
  className="card-img-top img-fluid"
  alt="Company"
  style={{ objectFit: "contain", height: "120px", padding: "20px" }}
/>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

    </>
  );
};

export default Home;
