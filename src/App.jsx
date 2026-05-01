
import { BrowserRouter,Route,Routes ,Navigate} from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import { useAuth } from './context/authContext'
import Group from './pages/Group'

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" />;
    return children;
};



function App() {
  return (
<BrowserRouter>
    <Routes>


           <Route path = "/login" element = {<Login/>}/>
           <Route path = "/register" element = {<Register/>}/>
           <Route path = "/dashboard" element = {
                   <ProtectedRoute>

                   <Dashboard/>

                   </ProtectedRoute>

            }/>

            <Route path="/group/:groupId" element={
                    <ProtectedRoute>
                        <Group/>
                    </ProtectedRoute>
            } />

            <Route path="/" element={<Navigate to="/login" />} />



    </Routes>


</BrowserRouter>


    
    
  )
}

export default App
