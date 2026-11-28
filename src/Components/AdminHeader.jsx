import React from 'react'
import './style.scss'
import { useNavigate } from 'react-router-dom'

const AdminHeader = () => {
   

  // todo Navigate login

  let navigate=useNavigate()

  let Login=()=>{
    navigate('/')
  }

  // todo Navigate Applied jobs

  let apply=()=>{
    navigate('/adminpage')
  }

  // todo Navigate Home page

  let homePage=()=>{
    navigate('/adminlanding')
  }

  // todo Navigate Post jobs

  let postJob=()=>{
    navigate('/postjob')
  }

  // todo Navigate logo

  let navi=()=>{
    navigate('/adminlanding')
  }


  return (
     <div className='header-part'>
      <img src="public/logo.png"  onClick={navi}/>
      <div className="header-points">
        <button className='home' onClick={()=>{homePage()}} >Home</button>
        <button className='about' onClick={()=>{apply()}}>Applications</button>
        <button className='jobs' onClick={()=>{postJob()}} >Post a Job</button>
        <button className='logouts' onClick={()=>{Login('/')}}>Logout</button >
      </div>
    </div>
  )

}
export default AdminHeader