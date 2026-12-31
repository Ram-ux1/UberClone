import React, { useState } from "react";
import { Link } from "react-router-dom";

const UserLogin = () => {
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const  [userData, setUserData] = useState({})
  const submitHandller = (e)=>{
    e.preventDefault()
    setUserData({
      email:email,
      password:password
    })
    
    setEmail('')
    setPassword('')
  }
  return (
    <div className="p-8 ">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
        alt="uberLogo"
        className="text-4xl  h-7 w-20 "
      />
      <br />
      <br />
      <form  onSubmit={(e)=>{
            submitHandller(e)
      }} >
        <div>
          <h1 className="text-xl font-medium mb-3">What's your email </h1>

          <input
            type="text" required
            value={email}
            onChange={(e)=>{
              setEmail(e.target.value)
            }}
            placeholder="email@example.com"
            className="bg-gray-300 p-3 text-gray-800 font-medium w-full h-10 rounded"
          />
        </div>
        <br />

        <div>
          <h1 className="text-xl font-medium mb-3">Enter password </h1>

          <input
            type="text" required
            placeholder="password"
            value={password}
            onChange={(e)=>{
              setPassword(e.target.value)
            }}
            className="bg-gray-300 p-3 text-gray-800 font-medium w-full h-10 rounded"
          />
        </div>
        <br />

        <button className="bg-black text-xl text-white  w-full font-medium rounded py-1 ">
          Login
        </button>
        <div className="mt-2 pl-1">
          <h4 className="font-medium ">
            New here ?{" "}
            <Link to="/user/signup">
              <span className="text-blue-500 hover:text-black font-medium">
                Create new Account
              </span>
            </Link>
          </h4>
        </div>
      </form>

      <Link to="/captain/login">
        <button className="bg-[#0EB65F] mt-40 text-xl text-white active:scale-95 transition-all duration-300   w-full font-medium rounded py-1 ">
          Sign in as Captain
        </button>
      </Link>
    </div>
  );
};

export default UserLogin;
