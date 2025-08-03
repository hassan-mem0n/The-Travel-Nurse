import React from 'react'
import event1img from "../assets/Rectangle 33.png";
import event2img from "../assets/Rectangle 33 (1).png";
import event3img from "../assets/Rectangle 33 (2).png";
import calender from "../assets/Calender.png";
import facebook from "../assets/vector.png";
import twiter from "../assets/vector (1).png";
import linkedin from "../assets/Frame 72.png";
import massage from "../assets/Frame 73.png";
import instagram from "../assets/Frame 74.png";
import pintress from "../assets/Frame 75.png";
import youtube from "../assets/Frame 76.png";
import scrollImg from "../assets/Scroll.png";
import styles from "./Event.module.css"
const Event = () => {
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
                      <h1 className="text-white fw-bold">Events</h1>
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

     <section className="my-3 mt-5">
  <div className="container">
    <div className="row justify-content-center">
      {/* Calendar Image */}
      <div className="col-12 col-md-6 my-4 d-flex justify-content-center">
        <img src={calender} className="img-fluid" alt="calendar" />
      </div>

      {/* Events List */}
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

    </>
  )
}

export default Event
