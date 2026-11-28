import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
   
  return (
    <div className='about-page'>
         
       <div className="on">
        <ul>
           <li>Micro Employment is a trusted job portal dedicated to connecting job seekers with employers through a wide range of micro, entry-level, part-time, and full-time job opportunities. Our platform offers jobs in categories such as housekeeping, security, electrical work, cooking assistance, laundry services, dishwashing, embroidery, and many more. We strive to make job searching simple, accessible, and convenient with a user-friendly interface and verified job listings.Our mission is to help individuals find meaningful employment while enabling employers to connect with reliable and skilled candidates. By providing clear job details, an easy application process, and a seamless experience, Micro Employment empowers users to explore opportunities with confidence and take the next step toward building a successful career.</li>
           <p>Our mission is to help individuals find meaningful employment while enabling employers to connect with reliable and skilled candidates. By providing clear job details, an easy application process, and a seamless experience, Micro Employment empowers users to explore opportunities with confidence and take the next step toward building a successful career.</p>
        </ul>
       </div>
        <div className="top">
         <img src="public/about-logo2.png" alt="" />
       </div>
    </div>
  )
}

export default About