import React, { useEffect, useState } from 'react'
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom"
import googleImg from "./assets/google.jpeg"

const Backend_URL = "http://localhost:4000";

function GoogleLogin() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const responceGoogle = async (authResult) => {
    setLoading(true);
    try {
      if (authResult['code']) {
        const responce = await axios.get(Backend_URL + "/auth/alpha",
          { params: { code: authResult['code'] } }
        );
        const { email, name, image } = responce.data.user;
        const token = responce.data.token;
        const obj = { email, name, image, token };
        localStorage.setItem('user-Info', JSON.stringify(obj));
        setLoading(false);
        navigate('/dashboard');
      }
    } catch (error) {
      console.error(error);
    }
  }

  const googleLogin = useGoogleLogin({
    onSuccess: responceGoogle,
    onError: responceGoogle,
    flow: 'auth-code'
  });

  useEffect(() => {
    const data = localStorage.getItem('user-Info');
    if (data) {
      navigate('/dashboard');
    }
  }, []);



  if (loading) {
    return (
      <div class="ring"></div>
    )
  }

  return (
    <div className='App '>
      <button onClick={googleLogin} className='google-button'><img className='google-img' src={googleImg} alt="" /> Login with Google</button>
    </div>
  )
}

export default GoogleLogin