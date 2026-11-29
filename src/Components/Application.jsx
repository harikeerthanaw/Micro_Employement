import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './style.scss'



const Application = () => {

    // todo : Get API Fetch

    let [apidata, setApidata] = useState([])
    let fetchApi = async () => {
        let response = await axios.get('http://https://micro-employement.onrender.com/applied-jobs')
        setApidata(response.data)
    }
    useEffect(() => {
        fetchApi()
    }, [])

    // todo Accept application


    let acceptApplication = async (id) => {

        await fetch(`http://https://micro-employement.onrender.com/applied-jobs/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: "Accepted"
            })
        })

        fetchApi()
    }

    // todo Reject application

    let rejectApplication = async (id) => {

        await fetch(`http://https://micro-employement.onrender.com/applied-jobs/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: "Rejected"
            })
        })

        fetchApi()
    }


    return (
        <div className="application">
             <h1>Applications</h1>
            
           <div className="container">
           
             <table border >
                <thead>
                    <tr>
                        <th>id</th>
                        <th> Name</th>
                        <th>EMail</th>
                        <th>Contact</th>
                        <th>DOB</th>
                        <th>Education</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {apidata.map((elem, index) => {
                        let { id,  LName, mail, Phone, dob, educa, status } = elem

                        return (
                            <tr key={index}>
                                <td>{id}</td>
                                <td>{LName}</td>
                                <td>{mail}</td>
                                <td>{Phone}</td>
                                <td>{dob}</td>
                                <td>{educa}</td>

                                <td>{status || "Pending"}</td>
                                <td>
                                    <button className='accept'
                                        onClick={() => acceptApplication(id)}
                                    >
                                        Accept
                                    </button>
                                    

                                    <button className='reject'
                                        onClick={() => rejectApplication(id)}
                                    >
                                        Reject
                                    </button>
                                </td>

                            </tr>
                        )
                    })}
                </tbody>

            </table>
</div>        
</div>
    )
}

export default Application