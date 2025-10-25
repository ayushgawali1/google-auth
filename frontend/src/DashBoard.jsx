import React, { useEffect, useState } from 'react'
import {useNavigate} from "react-router-dom"

function DashBoard() {

  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('user-Info');
    if(data){
      const userData = JSON.parse(data);
      setUserInfo(userData);
    }
    else{
      navigate('/login')
    }
  },[]);

  const handleLogOut = () => {
    localStorage.removeItem('user-Info');
    navigate('/login')
  }

  return (
    <div>
      <h1>Welcome {userInfo?.name}</h1>
      <h3>Email : {userInfo?.email}</h3>
      <img src={userInfo?.image} className='dahboard-img' alt="userImage" />
      <div>
        <button onClick={handleLogOut}>Logout</button>
      </div>
    </div>
  )
}

export default DashBoard