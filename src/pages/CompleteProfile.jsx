import React, { useState } from "react";
import style from "../pages/Profile.module.css";
import facepic from "../assets/uplodimg.png";
import cv from "../assets/cv.png";
import { useNavigate } from "react-router-dom";

const CompleteProfile = ({formData, setFormData,setLogin}) => {
let navigate = useNavigate()
  const [step, setStep] = useState(1);

  const nextStep = () => step < 4 && setStep(step + 1);
  const prevStep = () => step > 1 && setStep(step - 1);

  const isActive = (current) => `${style.step} ${step >= current ? style.active : ""}`;

  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContinue = () => {
    console.log("Step 1 data:", formData);
    nextStep();
  };

  const handle3Step = (e) => {
    e.preventDefault();
    console.log("Step 3 data:", formData);
    nextStep();
  };

  const handlestep4 = (e) => {
    e.preventDefault();
    console.log("Final submitted data:", formData);
    setLogin(true)
    navigate("/mainProfile")
    
    // Submit to API or final action
  };

  return (
    <section className={`my-5 ${style.profile}`}>
      <div className="container">
        {/* Stepper */}
        <div className={`steps d-flex align-items-center justify-content-between mb-5 ${style.marjin}`}>
          {[1, 2, 3, 4].map((num) => (
            <React.Fragment key={num}>
              <div className={isActive(num)}>{`0${num}`}</div>
              {num < 4 && <hr className={style.hrline} />}
            </React.Fragment>
          ))}
        </div>
        {/* Step 1 */}

        {step === 1 && (
          <>
            <h1 className="text-primary">Complete Profile</h1>
            <p>Please complete the detail to build platform resume</p>

            <div className="img-container d-flex align-items-center mb-5">
              <img src={facepic} alt="Profile" width={80} height={80} className="rounded" />
              <button className="btn btn-primary text-dark ms-3 border-white">UPLOAD IMAGE</button>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">First Name*</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter first name" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Last Name*</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter last name" />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email*</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter email" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Phone Number*</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter phone" />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">City</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter city" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">State</label>
                  <input type="text" name="state" value={formData.state} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter state" />
                </div>
              </div>

              <select name="role" value={formData.role} onChange={handleChange} className={`form-select mt-3 ${style.customInput}`}>
                <option value="Social Media marketing">Social Media marketing</option>
                <option value="Web Dev">Web Dev</option>
                <option value="2D/3D Animator">2D/3D Animator</option>
                <option value="Backend Developer">Backend Developer</option>
              </select>

              <p className="mt-4">
                By registering on our platform, you agree to the <span className="text-primary">User Agreement</span> and acknowledge our <span className="text-primary">Privacy Policy</span>.
              </p>

              <div className="d-flex justify-content-end">
                <button type="button" className="btn btn-success" onClick={handleContinue}>CONTINUE</button>
              </div>
            </form>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="text-center">
            <img src={cv} alt="Upload CV" width={100} />
            <p className="mt-3">Upload your resume</p>
            <button className="btn btn-light border me-2">UPLOAD RESUME</button>
            <div className="d-flex justify-content-end mt-4">
              <button className="btn btn-secondary me-2" onClick={prevStep}>Back</button>
              <button className="btn btn-success" onClick={nextStep}>Continue</button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <>
            <h1 className="text-primary">Employment Record</h1>
            <form onSubmit={handle3Step}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Job Title*</label>
                  <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter job title" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Company*</label>
                  <input type="text" name="company" value={formData.company} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter company" />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Facility*</label>
                  <input type="text" name="facility" value={formData.facility} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter facility" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Specialty*</label>
                  <input type="text" name="speciality" value={formData.speciality} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter specialty" />
                </div>
              </div>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">birth Date*</label>
                  <input type="text" name="birthDate" value={formData.birthDate} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter birth date" />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Birth Month*</label>
                  <input type="text" name="birthMonth" value={formData.birthMonth} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter birth Month" />
                </div>
                 <div className="col-md-4 mb-3">
                  <label className="form-label">Birth Year*</label>
                  <input type="text" name="birthYear" value={formData.birthYear} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter birth year" />
                </div>
              </div>

              <div className="row">
                <div className="col-12 mb-3">
                  <label className="form-label">Location*</label>
                  <input type="text" name="Location" value={formData.Location} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter Location" />
                </div>
              </div>

              <div className="row">
                <div className="col-md-3 mb-3">
                  <label className="form-label">Start Month</label>
                  <input type="text" name="startmonth" value={formData.startmonth} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Month" />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label">Start Year</label>
                  <input type="text" name="startyear" value={formData.startyear} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Year" />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label">End Month</label>
                  <input type="text" name="endmonth" value={formData.endmonth} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Month" />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label">End Year</label>
                  <input type="text" name="endyear" value={formData.endyear} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Year" />
                </div>
              </div>
             


              <div className="d-flex justify-content-end">
                <button className="btn btn-secondary me-2" onClick={prevStep}>Back</button>
                <button className="btn btn-success" type="submit">Continue</button>
              </div>
            </form>
          </>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <>
            <h1 className="text-primary">Add New Document</h1>
            <form onSubmit={handlestep4}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">National Certifications*</label>
                  <input type="text" name="nationalCertifications" value={formData.nationalCertifications} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter certifications" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">State Designations*</label>
                  <input type="text" name="stateDesignations" value={formData.stateDesignations} onChange={handleChange} className={`form-control ${style.customInput}`} placeholder="Enter designations" />
                </div>
              </div>

              <div className="d-flex justify-content-end">
                <button type="button" className="btn btn-secondary me-2" onClick={prevStep}>Back</button>
                <button type="submit" className="btn btn-success">Submit</button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
};

export default CompleteProfile;
