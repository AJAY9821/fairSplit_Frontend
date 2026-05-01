import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import axios from '../utils/axios'

function Login() {
  
  const [form ,setForm] = useState({
    email: "",
    password:""
  })

  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(event){
    setForm({...form, [event.target.name]:event.target.value})
  }

   async function handleSubmit(e){
      e.preventDefault();
    try{
      const res =  await axios.post("/login",form)

      login(res.data)
      navigate("/dashboard")
      
    }catch(err){
       setError(err.response?.data?.message || "Registration failed");

    }
  }

    
  return (
   <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <div  className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
      <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Welcome back</h1>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      
       <form onSubmit={handleSubmit}>

      <input 
       className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
       type='email'
       placeholder='Email'
       name='email'
       onChange={handleChange}
      />
      <input 
      className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
       type='password'
       placeholder='password'
       name='password'
       onChange={handleChange}
      />



      <button 
       className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-lg transition duration-200"
      >
        Login
      </button>


       </form>

       <p className="text-center text-sm text-gray-500 mt-4">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-purple-500 hover:underline">Register</Link>
                </p>

       

    </div>
      
   </div>

  )
}

export default Login