import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const View = () => {

  // todo : Get Id details

  let params=useParams()
  let jobsId=params.id
  // console.log(jobsId)
  

  // todo : Getting Id details in a card

  let [apiData , setApiData] = useState({})
  let navigate= useNavigate()
  let fetchApi=async()=>{
  let response=await axios.get(`http://https://micro-employement.onrender.com/jobs/${jobsId}`)
  setApiData(response.data)
  }

  useEffect(()=>{
    fetchApi() 
  },[])

  // todo : Close Page

  let closePage=useNavigate()
  let close=()=>{
    closePage('/index')
  }
   
  let {id,title,salary,image,category,description,shift,location} = apiData

  // todo : Navigate Add - Items
 
  let handelCart=async()=>{
    let bool =window.confirm(`Do you want to Save the job`)
    if(bool){
      await axios.post(`http://https://micro-employement.onrender.com/cartedjobs`,apiData)
      toast.success(`Saved Succesfully`,{autoClose:1500})
    }
    else{
      toast.error(`Job didn't Saved` , {autoClose:2000})
    }
  }
  

  // todo : Navigate Apply Jobs

  let applyNavi=useNavigate()
  let Apply=()=>{
     applyNavi('/apply')
  }
 
  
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
             <button className='save' onClick={handelCart}>Save Job</button> 
             <button className='apply' onClick={Apply}>Apply</button>
          </div>
      
     </div>  
    </div>
  )
}

export default View