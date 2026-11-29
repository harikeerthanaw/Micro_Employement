import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const SavedJobs = () => {
  
  // todo : Get Carted Items Through API Fetching

 let [apidata , setApiData]= useState([])
 
  let fetchApi=async()=>{
   let response=await axios.get(`http://https://micro-employement.onrender.com/cartedjobs`)
   setApiData(response.data)
  }
  useEffect(()=>{
    fetchApi()
  },[])
 
  // todo : To Navigate View button to (Seejobs Page)

  let navigate=useNavigate()
  let seeJob=(id)=>{
    navigate(`/seejobs/${id}`)
  }
  
  // todo : Delete the Saved Jobs   

  let handelDelete=(id)=>{
    let del=window.confirm(`Do you Want to deleted Item from Saved`)
    if(del){
      axios.delete(`http://https://micro-employement.onrender.com/cartedjobs/${id}`)
      toast.success('Job is removed from Saved' ,{autoClose:1500}) 
    }
    else{
      toast.error('Job is not Deleted from Saved',{autoClose:1500})
    }
  }

  return (
    <div className='saved-jobs'>
      <h1>Job Wishlist</h1>
    <table>
      <thead>
        <tr>
          <th>id</th>
        <th>Tittle</th>
        <th>Category</th>
        <th>Salary</th>
        <th>Action</th></tr>
      </thead>
      <tbody>
        {apidata.map((elem , index)=>{
          let {id,title,category,salary,image} =elem
         return(
          <tr key={index}>
        <td>{id}</td>
        <td>{title}</td>
        <td>{category}</td>
        <td>{salary}</td>
        <td><div className="btn">
             <button onClick={()=>{seeJob(id)}}>View</button> 
            <button onClick={()=>{handelDelete(elem.id)}}>Delete</button>  

          </div></td>
          </tr>
         )
        })}
        
      </tbody>
      </table>     
    </div>
  )
}

export default SavedJobs