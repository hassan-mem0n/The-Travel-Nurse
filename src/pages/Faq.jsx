import React from 'react'
import style from "./faq.module.css"
import { useNavigate } from 'react-router-dom'
const Faq = () => {
 let navigate=useNavigate()
  return (
    <>
    
    <section className="my-3 faq">
        <div className="container">
            <div className={`row ${style.faqSection}`}>
                <div className="col-md-4">
                    <h1 className="text-primary fw-bold p-4">FAQ’s</h1>
                    <hr className="hr-heading" />
                    <h5 className="text-dark p-3">Are you able to set up recurring payment options?</h5>
                    <p className='lead p-2'>We have Venmo and Paypal. So, for Basic Members we can do $2.99/month only. The Individual VIP accounts (premium) 6 months ($39.99), 1-Year (59.99), and 2-Years ($99).</p>
                    <h5 className="text-dark p-3 mb-5">Can we do a coupon code too right now?</h5>
                </div>

                <div className="col-md-4 offset-md-2">
  <div className={style.profileCard}>
    <h1 className={style.heading}>Basic Profile Individual</h1>
    <p className={style.description}>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
    </p>
    <ul className={style.features}>
      <li>Personalized Profiles</li>
      <li>Hospitals & Agencies Access</li>
      <li>Network & Messaging</li>
    </ul>
    <hr className="hr-heading" />
    <div className={style.pricing}>
      <p>Pricing</p>
      <h4 className={style.priceText}>
        $2.99<span>/Monthly</span>
      </h4>
    </div>
    <button onClick={()=>navigate("/profile")} className="btn btn-primary form-control">CONTINUE</button>
  </div>
</div>

            </div>
        </div>
    </section>
    </>
  )
}

export default Faq
