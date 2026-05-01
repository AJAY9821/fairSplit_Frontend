import axios from '../utils/axios'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { useState, useEffect } from 'react'

function Dashboard() {

  const {user , logout} = useAuth()

  const navigate = useNavigate();

  
  const [groups, setGroups] = useState([])
    const [groupName, setGroupName] = useState("")
    const [inviteCode, setInviteCode] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

     useEffect(() => {
        fetchGroups();
    }, []);
    

    const fetchGroups = async() =>{

      try{

        const res = await axios.get("/mygroups")
        
        setGroups(res.data.groups)

      }catch(err){
        setError("Failed to fetch group")
      }
    }

    const handleCreateGroup = async (e) => {
      e.preventDefault()

      try{

        const res = await axios.post("/create" , {name:groupName})
        setSuccess(`Group created! Invite code: ${res.data.group.inviteCode}`)
        setGroupName("")
        fetchGroups()
      }catch(err){
        setError(err.response?.data?.message || "Failed to create group")
      }

    }


    const handleJoinGroup =  async (e) =>{
      e.preventDefault();

      try{
        const res = await axios.post("/join", {inviteCode})
          setSuccess("Joined group successfully!")
          setInviteCode("")
          fetchGroups()
      }catch(err){
        setError(err.response?.data?.message)
      }
    }


    const handlelogout = () =>{
      logout();
      navigate("/login")
    }





















  return (
    <div  className="min-h-screen bg-gray-100">
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 >FairSplit</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">{user?.name}</span>

          <button 
           className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg transition"
          onClick={handlelogout}>Logout</button>

        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-4">{success}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow"> 
            <h2 className="text-lg font-bold text-gray-800 mb-4"> Create Group</h2>

            <form onSubmit ={handleCreateGroup}>

              <input
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  type = "text"
                  placeholder='Group Name'
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  
              />

              <button
               className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-lg transition"
               >
                Create Group
              </button>
            </form>

          </div>

        

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold text-gray-800 mb-4" >Join Group</h2>
            <form onSubmit={handleJoinGroup}>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
                type = "text"
                placeholder='Enter inviteCode'
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
               />

               <button
                  type='submit'
                   className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition"
               >
                Join Group

               </button>
            </form>
          </div>
        </div>

        <div  className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold text-gray-800 mb-4">MY Group</h2>
          {
            groups.length === 0 ? ( <p className="text-gray-400 text-sm">No groups yet. Create or join one!</p>): (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {groups.map((group) => (
                                <div
                                    key={group._id}
                                    onClick={() => navigate(`/group/${group._id}`)}
                                    className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md hover:border-purple-400 transition"
                                >
                                    <h3 className="font-semibold text-gray-800">{group.name}</h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {group.members.length} members
                                    </p>
                                    <p className="text-xs text-purple-400 mt-2">
                                        Invite code: {group.inviteCode}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
          
        </div>

      </div>
      
    </div>
  )
}

export default Dashboard