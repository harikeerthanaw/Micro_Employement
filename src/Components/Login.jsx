import React, { use, useState } from 'react'
import './style.scss'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  let [role, setRole] = useState('User')
  let [username, setUsername] = useState('')
  let [password, setPassword] = useState('')

  let navi=useNavigate()

  let handelLogin = (e) => {
    e.preventDefault()

    if(role === 'User'){
      navi('/index')
  }
  else if(role === 'Admin')
  {
    navi('/adminlanding')
  }}

  let navigate = useNavigate()
  let nav = () => {
    navigate('/index')
  }

  return (
    <div className="logout">
      <div className="box">

        <h1>Login</h1>

        <form onSubmit={handelLogin}>

          <label>Select Role</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" onClick={() => { nav('/index') }}>Login</button>

        </form>

      </div>

    </div>
  )
}

export default Login