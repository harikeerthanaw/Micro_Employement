import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const SeeJobs = () => {
    
    let params=useParams()
    let jobId=params.id

    let [apiData,setApiData] = useState({})
    let fetchApi=async()=>{
    let response=await axios.get(`http://https://micro-employement.onrender.com/cartedjobs/${jobId}`)
    setApiData(response.data)
    }

    useEffect(()=>{
        fetchApi()
    },[])

   let navigate=useNavigate()
   let close=()=>{
    navigate('/cartedjobs')
   }

   let applyNav=useNavigate()
   let apply=()=>{
    applyNav('/apply')
   }

   let {id,title,salary,image,category,description,shift,location} = apiData

  return (
  <div className='view-box'>
      <div className="left">
        <img src={image} height={100}/>
      </div>
     <div className="right">
      <div className="close">
        <button onClick={close}><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="catgeory">{category} : {title}</div>
      <div className="location">Location : {location}</div>
      <div className="salary"> {salary}</div>
      <div className="shift"> {shift} shift</div>
      <div className="des">Description : {description}</div>
        <div className="btn">
             <button className='save' onClick={apply}>Apply</button> 
          </div>
         
      
     </div>  
    </div>
  )
}

export default SeeJobs