import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import './style.scss'


const Apply = () => {
  let [fName , setFname] = useState('')
  let handelFname=(e)=>{
    e.preventDefault()
    setFname(e.target.value)
    console.log(fName)
  }
   let [LName , setLname] = useState('')
  let handelLname=(e)=>{
    e.preventDefault()
    setLname(e.target.value)
    console.log(LName)
  }
   let [mail , setMailId] = useState('')
  let handelMail=(e)=>{
    e.preventDefault()
    setMailId(e.target.value)
    console.log(mail)
  }
   let [Phone, setPhoneNo] = useState('')
  let handelphoneNo=(e)=>{
    e.preventDefault()
    setPhoneNo(e.target.value)
    console.log(Phone)
  }
   let [dob, setDateob] = useState('')
  let handelDOB=(e)=>{
    e.preventDefault()
    setDateob(e.target.value)
    console.log(dob)
  }
   let [educa , setEcucation] = useState('')
  let handelEDU=(e)=>{
    e.preventDefault()
    setEcucation(e.target.value)
    console.log(educa)
  }

 // todo Submit Apply Button

  let handelSubmit = async (e) => {
  e.preventDefault()

  let bool = window.confirm('Do you want to apply for the job?')

  if (bool) {
    try {
      let apiData = {
        fName,
        LName,
        mail,
        Phone,
        dob,
        educa
      }

      await axios.post('http://https://micro-employement.onrender.com/applied-jobs', apiData)

      toast.success('Applied Successfully', {
        autoClose: 1500
      })
    }
    catch (error) {
      toast.error('Application Failed! Please try again later.', {
        autoClose: 2000
      })
    }
  }
}

  
    
   
  return (
    <div className='apply-jobs'>
      <div className="box">
        <form>
          <h1>Application</h1>
        <input type="text" placeholder='Enter First Name' onChange={handelFname}/><br />
        <input type="text" placeholder='Last Name' onChange={handelLname}/><br />
        <input type="email" placeholder='Email' onChange={handelMail} /><br />
        <input type="number" placeholder='Phone Number' onChange={handelphoneNo}/><br />
        <input type="date" placeholder='Date Of Birth' onChange={handelDOB}/><br />
        <input type="text" placeholder='Education' onChange={handelEDU}/><br />
        <button onClick={handelSubmit}>Submit</button>
      </form>
      </div>

    </div>
  )
}

export default Apply