import { Routes,Route,Navigate} from "react-router-dom"
import Dashboard from "./dashboard/Dashboard";
 import ProtectedRoutes from "./ProtectedRoutes";
 import Register from "./pages/Register";
 import Login from "./pages/Login";
function App() {


  return (
  
    <div>
      <Routes>
         <Route path="/" element = {<Navigate to={'/register'} replace />} /> 
         <Route path="/register" element = {<Register />} /> 
         <Route path="/login" element = {<Login />} />
          <Route path="/dashboard" element = {
            <ProtectedRoutes>
               <Dashboard />
            </ProtectedRoutes>
          } />
      </Routes>
    </div>
  )
}

export default App
