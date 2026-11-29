import React, { useEffect, useState } from 'react'

const Applied = () => {

    let [applications, setApplications] = useState([])

    let fetchApplications = async () => {

        let response = await fetch('http://https://micro-employement.onrender.com/applied-jobs')

        let data = await response.json()

        setApplications(data)
    }

    useEffect(() => {
        fetchApplications()
    }, [])

    return (
        <div className="applied-jobs">

            <h1>My Applications</h1>

            <table>

                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Education</th>
                        <th>Application Status</th>
                    </tr>
                </thead>

                <tbody>

                    {applications.map((elem) => (

                        <tr key={elem.id}>
                            <td>{elem.fName}</td>
                            <td>{elem.LName}</td>
                            <td>{elem.mail}</td>
                            <td>{elem.educa}</td>

                            <td>
                                {elem.status === "Accepted" ?
                                    <span style={{ color: "green" }}>Accepted</span> :

                                    elem.status === "Rejected" ?
                                        <span style={{ color: "red" }}>Rejected</span> :

                                        <span style={{ color: "orange" }}>Pending</span>
                                }
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    )
}

export default Applied