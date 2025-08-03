import React, { useState } from "react";
import style from "./MainProfile.module.css";
import editProfilepic from "../assets/Frame 89.png"
import { Modal, Button , Card } from "react-bootstrap";
import Jobpic from "../assets/Frame 99.png"
import aleartpic from "../assets/nursesvgrepocom1.png"
import eventpic from "../assets/Frame 90.png"
import Massagepic from "../assets/Frame 92.png"
import favrauitepic from "../assets/Frame 100.png"
import callpic from "../assets/Frame 28.png"
import mailpic from "../assets/Frame 29.png"
import birthpic from "../assets/Frame 34.png"
import massageSend from '../assets/Frame 82.png';


function MainProfile({formData,setFormData}) {
  const [activeTab, setActiveTab] = useState("EditProfile");

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);

    // Hide offcanvas on mobile after clicking
    const sidebar = document.getElementById("sidebarMenu");
    if (sidebar?.classList.contains("show")) {
      const backdrop = document.querySelector(".offcanvas-backdrop");
      sidebar.classList.remove("show");
      document.body.classList.remove("offcanvas-backdrop");
      document.body.style.overflow = "";
      if (backdrop) backdrop.remove();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="container-fluid">
      {/* Mobile Menu Button */}
      <div className={`d-md-none text-end mt-3  ${style.leftContent}`}>
        <button
          className="btn btn-primary"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebarMenu"
        >
          ☰ Menu
        </button>
      </div>

      <div className={`row ${style.marginTop}`}>
        {/* Sidebar Menu */}
        <div
          className="offcanvas-md offcanvas-start col-md-3 border-end p-3"
          tabIndex="-1"
          id="sidebarMenu"
        >
       <ul className={`nav flex-column nav-pills mt-3 ${style.rightContent}`}>
  {[
    { tab: "EditProfile", icon: editProfilepic},
    { tab: "Jobs", icon: Jobpic},
    { tab: "Alerts", icon: aleartpic},
    { tab: "Events", icon: eventpic },
    { tab: "Messages", icon: Massagepic},
    { tab: "Favorites", icon: favrauitepic },
  ].map(({ tab, icon }) => (
    <li className="nav-item ps-3" key={tab}>
      <button
        className={`nav-link d-flex align-items-center gap-2 ${
          activeTab === tab ? "active" : ""
        }`}
        onClick={() => handleTabClick(tab)}
      >
        <img
          src={icon}
          alt={tab}
          width="20"
          height="20"
          style={{ objectFit: "contain" }}
        />
        <span >{tab}</span>
      </button>
    </li>
  ))}
</ul>

        </div>

        

          {/* Right Content */}
          <div className={`col-md-9 mt-3`}>
            {activeTab === "EditProfile" && (
  <EditProfile formData={formData} handleChange={handleChange} />
)}
            {activeTab === "Jobs" && <Jobs formData={formData} handleChange={handleChange}/>}
            {activeTab === "Alerts" && <Alerts formData={formData} handleChange={handleChange}/>}
            {activeTab === "Events" && <Events formData={formData} />}
            {activeTab === "Messages" && <Messages formData={formData}/>}
            {activeTab === "Favorites" && <Favorites />}
          </div>
        </div>
      </div>
    );
  }


function EditProfile({ formData }) {
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  return (
    <section className="">
      <div className="row">
        <div className="col-md-8 p-3 d-flex align-items-start justify-content-between">
          <div>
            <h1>
              Name: {formData.firstName || "First Name not set"}{" "}
              {formData.lastName}
            </h1>
            <p>ID: {Date.now()}</p>
          </div>
          <Button variant="primary" onClick={handleShow}>
            <img src={massageSend} alt="" width={17} className="me-2" />
            SHARE
          </Button>
        </div>
      </div>
<div className="row ms-sm-5">
        <div className={`col-md-6 offset-md-2 py-4 ${style.editProfileBorder}`}>
           <h1>Contact Information</h1>
           <p><img src={callpic} alt="" srcset="" width={20} />+92{formData.phone}</p>
           <p><img src={mailpic} alt="" srcset="" width={20} />{formData.email}</p>
           <hr className="hr-heading" />
           <h1>Basic info</h1>
           <h4><img src={birthpic} alt="" srcset="" width={20} />{formData.birthDate} {formData.birthMonth}</h4>
           <p>Birth date</p>
           <h4>{formData.birthYear}</h4>
           <p>birth Year</p>

        </div>
        </div>
      
      {/* Bootstrap Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Share Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Phone:</strong> +92{formData.phone}</p>
          {/* Add more profile info here as needed */}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Share
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  );
}







function Jobs({ formData }) {
  const [showModal, setShowModal] = useState(false);

  const handleShow = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">{formData.jobTitle || 'Job Title Not Set'}</h5>
        <p className="card-text">
          <strong>Company:</strong> {formData.company || 'Company Not Set'}
        </p>
        <p className="card-text">
          <strong>Facility:</strong> {formData.facility || 'Facility Not Set'}
        </p>
        <p className="card-text">
          <strong>Specialty:</strong> {formData.speciality || 'Specialty Not Set'}
        </p>
        <p className="card-text">
          <strong>Location:</strong> {formData.Location || 'Location Not Set'}
        </p>
        <Button variant="primary" onClick={handleShow}>
          Share
        </Button>
      </div>

      {/* Modal for detailed information */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Job Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Job Title:</strong> {formData.jobTitle}</p>
          <p><strong>Company:</strong> {formData.company}</p>
          <p><strong>Facility:</strong> {formData.facility}</p>
          <p><strong>Specialty:</strong> {formData.speciality}</p>
          <p><strong>Location:</strong> {formData.Location}</p>
          <p><strong>Start Date:</strong> {formData.startmonth} {formData.startyear}</p>
          <p><strong>End Date:</strong> {formData.endmonth} {formData.endyear}</p>
          <p><strong>Message:</strong> {formData.massege}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Share
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}





function Alerts({ formData }) {
  const calculateAge = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  const age = calculateAge(`${formData.birthYear}-${formData.birthMonth}-${formData.birthDate}`);

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title className="text-center">🎉 Happy Birthday!</Card.Title>
        <Card.Text className="text-center">
          <strong>Your Age:</strong> {age} years
        </Card.Text>
        <Button variant="primary" className="d-block mx-auto">
          Celebrate
        </Button>
      </Card.Body>
    </Card>
  );
}


function Events({ formData }) {
  const eventDate = `${formData.eventDay}, ${formData.eventDate} ${formData.eventmonth} ${formData.eventyear}`;
  const eventDescription = formData.eventdescribtion;

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title className="text-center">{formData.eventbase}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted text-center">{eventDate}</Card.Subtitle>
        <Card.Text>{eventDescription}</Card.Text>
        <Button variant="primary" className="d-block mx-auto">
          Join Event
        </Button>
      </Card.Body>
    </Card>
  );
}


function Messages({ formData }) {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title className="text-center">📩 Your Message</Card.Title>
        <Card.Text>{formData.massege || "No message provided."}</Card.Text>
        <Button variant="primary" className="d-block mx-auto">
          Send Message
        </Button>
      </Card.Body>
    </Card>
  );
}



function Favorites() { return <div><h3 className="text-center">NO Favorites Here</h3></div>; }

export default MainProfile;
