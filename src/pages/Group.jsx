import React, { useEffect,useState } from 'react'
import { useAuth } from '../context/authContext'
import {  useParams } from 'react-router-dom'
import axios from "../Utils/axios"
import {  useNavigate } from 'react-router-dom'
import { io } from 'socket.io-client'




const socket = io("http://localhost:5000", { withCredentials: true })
function Group() {

    const{user} = useAuth()
    const {groupId} = useParams()
    const navigate = useNavigate()


    const [form , setForm]= useState({
        description: "",
        amount: "",
        category: "Food"
    })
    const [group, setGroup] = useState(null)
    const [expenses, setExpenses] = useState([])
    const [balance, setBalance] = useState({})
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")



    useEffect(() => {
        fetchGroup()
        fetchExpenses()
        fetchBalance()

    socket.emit("joinGroup",groupId)

    socket.on("expense:added" ,(data) =>{
        setExpenses((prev)=> [...prev,data.expense])
        fetchBalance();
    })

    socket.on("expense:deleted",(data) =>{
        setExpenses((prev) => prev.filter((e) => e._id !== data.expenseId))
        fetchBalance();


    })

    return () =>{
        socket.emit("leaveGroup",groupId)
        socket.off("expense:added")
        socket.off("expense:deleted")
    }

     },[groupId]) 


     const fetchGroup  =  async () => {
        try{
            const res = await axios.get(`/onegrp/${groupId}`)
            setGroup(res.data.group)

        }catch(err){
            setError("failed to fetch Group")
        }

     }

     const fetchExpenses = async () => {
        try{
            const res  = await axios.get(`/group/${groupId}`)

            setExpenses(res.data.expenses)
        }catch(err){
            setError("failed to fetch expense")
        }
     }

     const fetchBalance = async () => {
        try{
            const res  = await axios.get(`/balance/${groupId}`)
             setBalance(res.data.balance)
        }catch(err){
            setError("failed to balance ")
        }
     }

     const handleAddExpense = async(e) => {
        e.preventDefault()
        try{
                await axios.post("/add", {
                groupId,
                description: form.description,
                amount: Number(form.amount),
                category: form.category
            })
            setForm({category:"food" , amount:"", description:""})
             setSuccess("Expense added!")
            setTimeout(() => setSuccess(""), 3000)
        }catch(err){
             setError(err.response?.data?.message || "Failed to add expense")
        }
     }



    const handleDeleteExpense = async (expenseId) => {

        try{
            await axios.delete(`/delete/${expenseId}`)
        }catch(err){
            setError("Failed to delete expense")
        }

    }








 



  return (
    

    <div className="min-h-screen bg-gray-100">
        <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
            <button onClick={() => navigate("/dashboard")} 
                className="text-purple-500 text-sm font-medium hover:underline"
            >
                Back to Dashboard
            </button>

            <h1 className='text-xl font-bold text-purple-600'>{group?.name || "loading"}</h1>

            <span  className="text-sm text-gray-500">{group?.members?.length}members</span>
            
        </div>

        <div className="max-w-4xl mx-auto p-6" >


              {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
              {success && <p className="text-green-500 text-sm mb-4">{success}</p>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Add Expense</h2>

                <form onSubmit={handleAddExpense}>

                <input 
                   className='w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-400'
                   type='text'
                   placeholder='Description e.g. Dinner '
                   value={form.description}
                   onChange={(e)=> setForm ({...form ,  description:e.target.value})}
                />

                    <input 
                   className='w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-400'
                   type='number'
                   placeholder='Amount'
                   value={form.amount}
                   onChange={(e)=> setForm ({...form ,  amount:e.target.value})}
                />

                <select
                 className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
                 value={form.category}
                 onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                    
                    <option>Food</option>
                    <option>Travel</option>
                    <option>Utilities</option>
                    <option>Shopping</option>
                    <option>Other</option>

                 </select>

                <button
                    type="submit"
                    className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-lg transition"
                >
                 Add Expense
               </button>

                </form>

                
              </div>


              <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Balance</h2>

                {
                    group?.members?.map((member)=>{
                        const amount= balance[member._id] || 0;

                        return(
                        <div key={member._id} className="flex justify-between items-center py-2 border-b border-gray-100">

                            <span  className="text-sm text-gray-700">{member.name}</span>
                            <span className={`text-sm font-semibold ${amount>0 ?'text-green-500':'text-red-500' }`}>
                                {amount >= 0 ? `+₹${amount.toFixed(2)}` : `-₹${Math.abs(amount).toFixed(2)}`}
                            </span>

                        </div>
                        )

                    })}

                    <p className="text-xs text-gray-400 mt-3">
                            Green = owed money | Red = owes money
                    </p>

                

              </div>
              </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow"> 
            <h2 className="text-lg font-bold text-gray-800 mb-4">Expense</h2>

            {
                expenses.length === 0 ? ( <p className="text-gray-400 text-sm">No expenses yet. Add one!</p>):(
                    
                        <div className="space-y-3">
                            {expenses.map((expense)=>(
                                <div key={expense._id} className="flex justify-between items-center border border-gray-100 rounded-lg p-4">
                                    <div>
                                         <p className="font-semibold text-gray-800">{expense.description}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Paid by {expense.paidBy?.name} • {expense.category}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-purple-600">₹{expense.amount}</span>
                                        {expense.paidBy?._id === user?._id && (
                                            <button
                                                onClick={() => handleDeleteExpense(expense._id)}
                                                className="text-red-400 hover:text-red-600 text-xs"
                                            >
                                                Delete
                                            </button>
                                        )}

                                     </div>
                                </div>

                            ))}

                        
                        </div>

                    )}
                
            
        </div>
    </div>
  )
}

export default Group