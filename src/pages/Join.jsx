import React, { useEffect, useRef, useState } from "react";
import style from "./Join.module.css";
import joinTopImg from "../assets/image2.png";
import "./fadeText.css"; // We'll create this next

import tickpic from "../assets/Group 11.png";
import { useNavigate } from "react-router-dom";

const Join = () => {
  const [words] = useState(["Join Now!", "Membership"]);
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  let navigate=useNavigate()

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // Trigger fade-out
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length); // Change word
        setFade(true); // Trigger fade-in
      }, 300); // Time between fade-out and word change
    }, 4000); // Duration for each word

    return () => clearInterval(interval);
  }, [words.length]);

  // checkbox labal
  const [checkedStates, setCheckedStates] = useState({});

  const handleToggle = (index) => {
    setCheckedStates((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  const data = [
    {
      label: "Basic Profile (Individual)",
      description1: "Personalized Profiles",
      description2: "Hospitals & Agencies Access",
      description3: "Network & Messaging",
    },
    {
      label: "VIP Profile (Individual)",
      description1: "Personalized Profiles",
      description2: "Hospitals & Agencies Access",
      description3: "Network & Messaging",
    },
    {
      label: "Basic Profile (Business)",
      p: "Healthcare Staffing",
      description1: "Personalized Profiles",
      description2: "Hospitals & Agencies Access",
      description3: "Network & Messaging",
    },
    {
      label: "VIP Profile (Business)",
      p: "Healthcare Staffing",
      description1: "Personalized Profiles",
      description2: "Hospitals & Agencies Access",
      description3: "Network & Messaging",
    },
    {
      label: "Basic Profile (Business)",
      p: "Non Healthcare",
      description1: "Personalized Profiles",
      description2: "Hospitals & Agencies Access",
      description3: "Network & Messaging",
    },
    {
      label: "VIP Profile (Business)",
      p: "Non Healthcare",
      description1: "Personalized Profiles",
      description2: "Hospitals & Agencies Access",
      description3: "Network & Messaging",
    },
  ];

  return (
    <section className="my-3">
      <div className="container">
        <div className={`row ${style.JoinRow}`}>
          <div className="col-md-4">
            <img
              src={joinTopImg}
              className={`mb-5 ${style.joinImg}`}
              alt="Join"
            />
            <p className={style.joinP}>
              <span className="text-primary">Travel Nurse Network,</span> is the
              most all-inclusive resource connecting thousands of traveling
              healthcare workers and agents across the country.
            </p>
            <p className={style.joinP}>
              Become a member today and create a portfolio that travels with
              you! Eliminate multiple apps with our features to help track,
              maintain, and share your personal and professional documents.
            </p>
          </div>
          <div className="col-md-4 offset-md-2">
            <div className="replace-me">
              <span
                className={
                  fade ? "fade-in text-primary" : "fade-out text-primary"
                }
              >
                {words[index]}
              </span>
              <p className="lead">Please select your plan option</p>
            </div>
            <div className="mb-3">
              <div className="container mt-4">
                {data.map((item, index) => (
                  <div key={index} className="mb-3">
                    <div className="d-flex align-items-center justify-content-between border rounded-2 p-3 bg-light custom-shadow">
                      <label className="form-label mb-0">
                        {item.label} <br /> {item.p}
                      </label>
                      <input
                        type="checkbox"
                        className="form-check-input ms-2"
                        checked={checkedStates[index] || false}
                        onChange={() => handleToggle(index)}
                      />
                    </div>

                    {checkedStates[index] && (
                      <div className="mt-3 border rounded p-3 bg-light custom-shadow">
                        <ul className="mb-0">
                          <li>{item.description1}</li>
                          <li>{item.description2}</li>
                          <li>{item.description3}</li>
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
                <button className="form-control btn btn-primary" onClick={()=>navigate("/faq")}>
                  CONTINUE
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* 2nd row */}

        <div className="row">
          <div className="col-12">
            <h1 className="text-primary">Why Join Us?</h1>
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
                Plan and Plot Upcoming Trips, Contracts, and Adventures with our
                Interactive Maps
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
                VIP Members Receive our Monthly Newsletter, Lounge Access, with
                Discounts, and Exclusive Invites to Pop Up Events and Meet Ups
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Join;
