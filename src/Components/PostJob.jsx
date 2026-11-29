import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import './style.scss'

const PostJob = () => {

    let navigate = useNavigate()

    let [job, setJob] = useState({
        image: "",
        title: "",
        category: "",
        salary: "",
        shift: "",
        description: "",
        location: ""
    })

    let handleInput = (e) => {
        let { name, value } = e.target

        setJob({
            ...job,
            [name]: value
        })
    }

    let handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.post("http://https://micro-employement.onrender.com/jobs", job)

            toast.success("Job Posted Successfully!")

            setJob({
                image: "",
                title: "",
                category: "",
                salary: "",
                shift: "",
                description: "",
                location: ""
            })

        } catch (error) {
            toast.error("Failed to Post Job!")
            console.log(error)
        }
    }

    return (
        <div className="post-job">

            <div className="post-container">

                <h2>Post a New Job</h2>
                <p>Fill in the details to publish a new job opportunity.</p>

                <form onSubmit={handleSubmit}>

                    <label>Job Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            let file = e.target.files[0]

                            if (file) {
                                setJob({
                                    ...job,
                                    image: URL.createObjectURL(file)
                                })
                            }
                        }}
                        required
                    />

                    <label>Job Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter job title"
                        value={job.title}
                        onChange={handleInput}
                        required
                    />

                    <label>Job Category</label>
                    <select
                        name="category"
                        value={job.category}
                        onChange={handleInput}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="House Keeping">House Keeping</option>
                        <option value="Laundry">Laundry</option>
                        <option value="Electrician">Electrician</option>
                        <option value="Cooking Assistant">Cooking Assistant</option>
                        <option value="Security Guard">Security Guard</option>
                        <option value="Dishwashing">Dishwashing</option>
                        <option value="Embroidery">Embroidery</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Salary</label>
                    <input
                        type="text"
                        name="salary"
                        placeholder="Example: ₹15,000/month"
                        value={job.salary}
                        onChange={handleInput}
                        required
                    />

                    <label>Working Shift</label>
                    <select
                        name="shift"
                        value={job.shift}
                        onChange={handleInput}
                        required
                    >
                        <option value="">Select Shift</option>
                        <option value="Morning">Morning</option>
                        <option value="Evening">Evening</option>
                        <option value="Night">Night</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Part Time">Part Time</option>
                    </select>

                    <label>Job Location</label>
                    <input
                        type="text"
                        name="location"
                        placeholder="Enter job location"
                        value={job.location}
                        onChange={handleInput}
                        required
                    />

                    <label>Job Description</label>
                    <textarea
                        name="description"
                        placeholder="Enter job description"
                        value={job.description}
                        onChange={handleInput}
                        required
                    ></textarea>

                    <button type="submit">
                        Post Job
                    </button>

                </form>

            </div>

        </div>
    )
}

export default PostJob
