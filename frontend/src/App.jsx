import React from 'react'
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import GoogleLogin from "./GoogleLogin";
import DashBoard from './DashBoard';
import PageNotFound from "./PageNotFound";
import {GoogleOAuthProvider} from "@react-oauth/google";


function App() {

  const GoogleAuthWrapper = () =>{
    return (
      <GoogleOAuthProvider clientId='392001206424-9mj8vvg6ugr4t2ibveggh4rsnq09etlk.apps.googleusercontent.com'>
        <GoogleLogin />
      </GoogleOAuthProvider>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<GoogleAuthWrapper />} />
        <Route path="/" element={<Navigate to="/login"/>} />
        <Route path='/dashboard' element={<DashBoard />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App