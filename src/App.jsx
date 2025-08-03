import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Join from './pages/Join';
import Footer from './components/Footer';
import Faq from './pages/Faq';
import CompleteProfile from './pages/CompleteProfile';
import MainProfile from './pages/MainProfile';
import About from './pages2/About';
import MemberShip from './pages2/MemberShip';
import ContectUs from './pages2/ContectUs';
import Event from './pages2/Event';
import Join2 from './pages2/Join2';
import HealthCare from './pages2/HealthCare';
import Blogs from './pages2/Blogs';

const App = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    role: "Social Media marketing",
    jobTitle: "",
    company: "",
    facility: "",
    speciality: "",
    Location: "",
    startmonth: "",
    startyear: "",
    endmonth: "",
    endyear: "",
    nationalCertifications: "",
    stateDesignations: "",
    birthDate:"",
    birthMonth:"",
    birthYear:"",
    massege:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro aperiam in praesentium ipsa reiciendis, non consectetur quia accusantium omnis, delectus ab, ratione maxime animi itaque officiis architecto? Blanditiis, atque molestiae?",
    eventDay:"monday",
    eventDate:"22",
    eventyear:"2026",
    eventmonth:"2026",
    eventbase:'web dev and ai base event',
    eventdescribtion:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro aperiam in praesentium ipsa reiciendis, non consectetur quia accusantium omnis, delectus ab, ratione maxime animi itaque officiis architecto? Blanditiis, atque molestiae?"
  });
  const [login,setLogin]=useState(false)
  return (
    <>
    <BrowserRouter>
    <Navbar formData={formData} setLogin={setLogin} login={login}/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/join' element={<Join/>}/>
      <Route path='/faq' element={<Faq/>}/>
      <Route path='/profile' element={<CompleteProfile formData={formData} setFormData={setFormData} setLogin={setLogin}/>}/>
      <Route path='/mainProfile' element={<MainProfile formData={formData} setFormData={setFormData}/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/membership' element={<MemberShip/>}/>
    <Route path='/contact' element={<ContectUs/>}/>
    <Route path='/event' element={<Event/>}/>
    <Route path='/join2' element={<Join2/>}/>
    <Route path='/healthcare' element={<HealthCare/>}/>
    <Route path='/blogs' element={<Blogs/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
