import { Route, Routes, useLocation } from "react-router-dom"
import Index from "./Components/Index"
import Header from './Components/Header'
import View from "./Components/View"
import About from "./Components/About"
import SavedJobs from "./Components/CartedJobs"
import { ToastContainer } from "react-toastify"
import SeeJobs from "./Components/SeeJobs"
import Apply from "./Components/Apply"
import Login from "./Components/Login"
import PostJob from "./Components/PostJob"
import Application from "./Components/Application"
import Applied from "./Components/Applied"
import AdminHeader from "./Components/AdminHeader"
import AdminLanding from "./Components/AdminLanding"


function App() {

  let location = useLocation()

  return (
    <>
    {
    (location.pathname === '/adminpage' ||
    location.pathname === '/postjob'  || 
    location.pathname === '/adminlanding' ?
     <AdminHeader/> : location.pathname !== '/' ? <Header/> : null)}
      <ToastContainer />
      <Routes>
        <Route element={<Login />} path="/" />
        <Route element={<Index />} path="/index" />
        <Route element={<View />} path="/viewmore/:id" />
        <Route element={<About />} path="/about" />
        <Route element={<SavedJobs />} path="/cartedjobs" />
        <Route element={<SeeJobs />} path="/seejobs/:id" />
        <Route element={<Apply />} path="/apply" />
        <Route element={<Application />} path="/adminpage" />
        <Route element={<AdminHeader /> }path="/adminheader" />
        <Route element={<AdminLanding />} path="/adminlanding" />
        <Route element={<PostJob />} path="/postjob" />
        <Route element={< Applied />} path="/applied" />
      </Routes>
    </>
  )
}

export default App
