import React from 'react';
import style from './Footer.module.css';

import instagram from '../assets/Frame 74.png';
import pintress from '../assets/Frame 75.png';
import youtube from '../assets/Frame 76.png';
import massageSend from '../assets/Frame 82.png';
import footerLogo from "../assets/FooterLogo.png";

const Footer = () => {
  return (
    <section >
      <div className={`${style.footer} py-5`}>
        <div className="container-fluid px-3 px-md-5">
          <div className="row gy-4">
            {/* Column 1 */}
            <div className="col-12 col-md-4 text-white">
              <h5 className="mb-3">Home</h5>
              <ul className="list-unstyled small">
                <li>Resource Directory</li>
                <li>Join the Network!</li>
                <li>Apps and Features</li>
                <li>Blogs and News</li>
                <li>Checklist Central</li>
                <li>Company Search</li>
                <li>Discounts</li>
                <li>Education</li>
              </ul>
            </div>

            {/* Column 2 */}
            <div className="col-12 col-md-4 text-white">
              <h5 className="mb-3">Services</h5>
              <ul className="list-unstyled small">
                <li>Financial Advising</li>
                <li>Housing</li>
                <li>Insurance</li>
                <li>Taxes/CPA Services</li>
                <li>Market Place</li>
                <li>Podcast</li>
              </ul>
              <h6 className="mt-4">Contact Us</h6>
              <p className="small">Send Message</p>
            </div>

            {/* Column 3 */}
            <div className="col-12 col-md-4 text-white">
              <h5>About Us</h5>
              <p className="small">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>

              {/* Social + Newsletter */}
              <div className="mt-4">
                <div className="mb-3">
                  <h6>Follow Us</h6>
                  <div className="d-flex gap-3 mt-2 flex-wrap">
                    <img src={youtube} alt="YouTube" className="img-fluid" height="24" />
                    <img src={instagram} alt="Instagram" className="img-fluid" height="24" />
                    <img src={pintress} alt="Pinterest" className="img-fluid" height="24" />
                  </div>
                </div>

                <div className="mt-3">
                  <h6>Subscribe to our Newsletter</h6>
                  <div className="d-flex flex-column flex-sm-row align-items-stretch gap-2 mt-2 flex-wrap">
                    <input
                      type="text"
                      className={`rounded-3 bg-primary border-0 text-white ${style.whiteplaceholder}`}
                      placeholder="Email address"
                    />
                    <button className="btn bg-primary border-0">
                      <img src={massageSend} alt="Send" className="img-fluid" height="24" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <hr className="text-white mt-5" />
          <div className="row">
            <div className="col-12">
              <img src={footerLogo} alt="" srcset="" style={{width:"201px"}}/>
              <div className={`text-white ${style.lastText}`}>

              <h5 className='text-white fw-3 fs-6'>Copyright © 2023 The Travel Nurse. All Rights Reserved. </h5>
              <h5>All Rights Reserved  <a href="#">Privacy Policy </a>&<a href="#">Terms of Service</a></h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
