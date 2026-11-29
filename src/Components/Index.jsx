import React, { useEffect, useState } from 'react'
import './style.scss'
import axios from 'axios'
import { use } from 'react'
import './style.scss'
import { useFetcher, useNavigate } from 'react-router-dom'

const Index = () => {

  // todo : Get API Fetched

  let [apidata , setApidata]=useState([])
  let fetchApi=async()=>{
    let response=await axios.get('http://https://micro-employement.onrender.com/jobs')
    setApidata(response.data)
  }
  useEffect(()=>{
  fetchApi()
  },[])
  
  // todo : Navigate the ViewMore 

  let navigate=useNavigate()
  let viewmore=(id)=>{
    navigate(`/viewmore/${id}`)
  }

 

  // todo : Filtering the Items According to UI (Embroidery , Cooking Ass , etc.....)

  // let handelFilter=(e)=>{
  //   console.log(e.target.innerText)
  // }
  let [filterItems , setFilterItems] = useState([])

  let handelCatItems=(e)=>{
    let btn=e.target.innerText
    if(btn==='All')
      setFilterItems(apidata)
      else{
    let res= apidata.filter((elem)=>{
      return elem.category === btn
    })
    setFilterItems(res)
    }
  }
  
  useEffect(()=>{
    setFilterItems(apidata)
  },[apidata])

  let Items=['All','Laundry','House Keeping','Cooking Assistant','Embroidery','Dishwashing','Security Guard','Electrician']

 

  return (

     <div className='jobs'>
          <div className="btns">
            {Items.map((elem , index)=>{
              return(
                <li key={index}><button onClick={handelCatItems}>{elem}</button></li>
              )
            })}
         </div>
      <div className="container">
        {filterItems.map((elem , index)=>{
        let {id ,title , image , category , salary , shift , description , location } = elem
        return(
          <div className="heading" key={index}>        
            <div onClick={()=>{viewmore(id)}} className="box">
              <div className="images"><img src={image} alt="" /></div>
              <div className="category">{category}</div>
              <div className="salary"><h2> {salary} </h2></div>
              <div className="view-more"><button onClick={()=>{viewmore(id)}}>View More</button></div>
            </div>

           </div>
        )
      })}
    
     </div>
 </div>
  )
}

export default Index


      