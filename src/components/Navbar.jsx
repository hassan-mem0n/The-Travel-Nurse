import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/Logo.png";
import leftLogo from "../assets/Frame 45.png";
import searchLogo from "../assets/Frame 46.png";
import "./Navbar.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ formData, setLogin, login }) => {
  let navigate = useNavigate();
  let handleLogout = () => {
    setLogin(false);
    navigate("/");
  };
  useEffect(() => {
    if (login == false) {
      navigate("/");
    }
  }, []);

  const navbarRef = useRef(null);
  const [prevScrollPos, setPrevScrollPos] = useState(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;

      if (navbarRef.current) {
        if (currentScrollPos > prevScrollPos && currentScrollPos > 100) {
          navbarRef.current.classList.add("navbar-hidden");
        } else {
          navbarRef.current.classList.remove("navbar-hidden");
        }
      }

      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <>
      <nav
        ref={navbarRef}
        className="navbar navbar-expand-lg bg-white fixed-top"
      >
        <div className="container my-1">
          {/* Small Screen Logo */}
          <Link className="navbar-brand d-block d-lg-none" to="#">
            <img
              src={logo}
              alt="Logo"
              className="img-fluid"
              style={{ height: "50px" }}
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mt-3 mb-lg-0">
              {/* Home */}
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Home
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/" className="dropdown-item">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="dropdown-item">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item">
                      Services
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Resource Directory */}
              <li className="nav-item dropdown d-lg-none d-sm-block d-xl-block">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Resource Directory
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item">Directory</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item">Support</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item">Tools</Link>
                  </li>
                </ul>
              </li>

              {/* Community */}
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Community
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/join2" className="dropdown-item">
                      Join
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <Link to="/blogs" className="dropdown-item">
                      Blogs
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Rental Services */}
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Rental Services
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/healthcare" className="dropdown-item">
                      HealthCare
                    </Link>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                </ul>
              </li>

              {/* Center Logo (Large screens) */}
              <li className="nav-item ps-5 d-none d-lg-block">
               <Link className="navbar-brand" to="#">
  <img
    src={logo}
    alt="Logo"
    className="img-fluid custom-logo"
  />
</Link>
              </li>
            </ul>

            {/* Right section */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* Events */}
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Events
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/membership" className="dropdown-item">
                      Membership
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <Link to="/event" className="dropdown-item">
                      Events
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Contact Us */}
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Contact Us
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/contact" className="dropdown-item">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <Link to="/faq" className="dropdown-item">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Join / Login + Search */}
              {login ? (
                <>
                  <li className="nav-item dropdown">
                    <Link
                      className="nav-link dropdown-toggle bg-primary text-white rounded"
                      to="#"
                      role="button"
                      data-bs-toggle="dropdown"
                    >
                      hi {formData.firstName || "jone"}
                    </Link>
                    <ul className="dropdown-menu">
                      <li>
                        <Link to="/mainProfile" className="dropdown-item">
                          Profile
                        </Link>
                      </li>
                      <li>
                        <button
                          onClick={handleLogout}
                          className="dropdown-item"
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </li>
                </>
              ) : (
                <li className="nav-item dropdown d-flex align-items-center">
                  <div className="button mt-2 btn btn-primary gap-3 d-flex align-items-center px-3">
                    <img
                      src={leftLogo}
                      alt="Join Icon"
                      style={{ width: "12px", marginRight: "12px" }}
                    />
                    <Link
                      to="/join"
                      className="text-white text-decoration-none"
                    >
                      Join
                    </Link>
                    /
                    <a
                      href="#"
                      className="text-white text-decoration-none"
                      data-bs-toggle="modal"
                      data-bs-target="#loginModal"
                    >
                      Login
                    </a>
                  </div>
                  <img
                    src={searchLogo}
                    alt="Search"
                    className="img-fluid ms-3 mt-2"
                  />
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* 🔒 Login Modal */}
      <div
        className="modal fade p-6"
        id="loginModal"
        tabIndex="-1"
        aria-labelledby="loginModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h1 className="modal-title text-primary" id="loginModalLabel">
                  Login
                </h1>
                <p className="lead">Welcome back! Please enter your details</p>
              </div>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="Enter email"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    placeholder="XXXXXXXXXXXXXXXXXXX"
                  />
                </div>
                <div className="mt-3 d-flex justify-content-between align-items-center">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="rememberMe"
                    />
                    <label
                      className="form-check-label text-primary"
                      htmlFor="rememberMe"
                    >
                      Remember me
                    </label>
                  </div>
                  <Link to="/forgot-password" className="text-decoration-none">
                    Forgot Password?
                  </Link>
                </div>
                <button type="submit" className="btn btn-primary w-100 my-2">
                  Login
                </button>
                <h6 className="text-center my-4">
                  Don’t have an account?{" "}
                  <Link to="/join" className="text-primary border-0">
                    JOIN NOW
                  </Link>
                </h6>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
