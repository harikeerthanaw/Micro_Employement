import React from 'react'
import { useNavigate } from 'react-router-dom'
import  './style.scss'

const Header = () => {

  // todo Home Navigate
let navigate = useNavigate()

  let homeClk=()=>{
    navigate('/index')
  }

  // todo About Navigate

  let clkAbout=()=>{
    navigate('/about')
      }
  
  // todo CartedJobs Navigation

    let carted=()=>{
      navigate('/cartedjobs')
    }
      
  // todo Applyed jobs Navigation

  let apply=()=>{
    navigate('/applied')
  }

  // todo Navigate login

  let login=()=>{
    navigate('/')
  }

  // todo Navigate Applied jobs

  let appliedJobs=()=>{
    navigate('/applied')
  }

  return (
    <div className='header-part'>
      <img src="public/logo.png"   onClick={homeClk}/>
      <div className="header-points">
        <button className='home' onClick={homeClk}>Home</button>
        <button className='about' onClick={clkAbout} >About</button>
        <button className='jobs' onClick={carted} >Saved Jobs</button>
        <button className='applied' onClick={apply} >Applied Jobs</button>
        <button className='logouts' onClick={login} >Logout</button >
      </div>
    </div>
      
  )
}

export default Header