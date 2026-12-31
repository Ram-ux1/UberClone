import React from 'react'
import { Link } from 'react-router-dom'
const UserSignup = () => {
  onst [email, setEmail] = useState('')
        const [password, setPassword] = useState('')
       const [firstName, setFirstName] = useState("")
       const [lastName, setLastName] = useState("")
        const submitHandller = (e)=>{
        e.preventDefault()
        setEmail('')
        setPassword('')
        setFirstName('')
        setLastName('')
        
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
      <form onSubmit={(e)=>{
            submitHandller(e)
      }}>
        <div>
          <h1 className="text-xl font-medium mb-3">What's your name </h1>

          <div className='flex gap-4'>
            <input
            type="text"
             value={firstName}
            onChange={(e)=>{
              setFirstName(e.target.value)
            }}
            placeholder="First name" required
            className="bg-gray-300 p-3 text-gray-800 font-medium w-full h-10 rounded"
          />
          <input
            type="text"
            placeholder="Last Name"
             value={lastName}
            onChange={(e)=>{
              setLastName(e.target.value)
            }}
            className="bg-gray-300 p-3 text-gray-800 font-medium w-full h-10 rounded"
          />
          </div>
        </div>
        <br />

        <div>
          <h1 className="text-xl font-medium mb-3">Enter password </h1>

          <input
            type="email" required
            placeholder="email@exampe.com"
            value={email}
            onChange={(e)=>{
              setEmail(e.target.value)
            }}
            className="bg-gray-300 p-3 text-gray-800 font-medium w-full h-10 rounded"
          />
        </div>
        <br />

         <div>
          <h1 className="text-xl font-medium mb-3">Enter password </h1>

          <input
            type="password"
            placeholder="password"
            className="bg-gray-300 p-3 text-gray-800 font-medium w-full h-10 rounded"
          />
        </div>
        <br />

        <button className="bg-black text-xl text-white  w-full font-medium rounded py-1 ">
          Login
        </button>
        <div className="mt-2 pl-1">
          <h4 className="font-medium ">
            Already have a account ?
            <Link to="/user/login">
              <span className="text-blue-500 hover:text-black font-medium">
                Login Here
              </span>
            </Link>
          </h4>
        </div>
      </form>

      <Link to="/captain/login">
        <button className="bg-[#0EB65F] mt-20 text-xl text-white active:scale-95 transition-all duration-300   w-full font-medium rounded py-1 ">
          Sign in as Captain
        </button>
      </Link>
    </div>
  )
}

export default UserSignup