import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from '../utils/axios'

function Register() {
      const [form ,setform] = useState({
        name:"",
        email:"",
        password:""

     })

     const [error ,setError] = useState("")
     const navigate = useNavigate();

     function handleChange(event){
        setform({...form , [event.target.name]:event.target.value}) 
     }

      const submitHandler = async  (e) =>{
         e.preventDefault();
      try{

         await axios.post("/register", form);
         navigate("/login");


      }catch(err){
         setError(err.response?.data?.message || "Registration failed");

      }
     

     }


  return (
     <div className= "min-h-screen bg-gray-100 flex items-center justify-center">
      
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
            <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Create Account</h1>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <form onSubmit={submitHandler}>

            <input 
               className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
               type='text'
               name='name'
               onChange={handleChange}
               placeholder='name'
            />

            
            <input 
               className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
               type='text'
               name='email'
               onChange={handleChange}
               placeholder='Email'
            />

            <input 
               className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400" 
               type='password'
               name='password'
               onChange={handleChange}
               placeholder='password'
            />

            <button
              type='submit'
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-lg transition duration-200"  
            >
                Register
            </button>

            </form>

             <p className="text-center text-sm text-gray-500 mt-4">
                 Already have an account?{" "}
                <Link to="/login" className="text-purple-500 hover:underline">Login</Link>
            </p>


            
        </div>
    </div>
  )
}

export default Register