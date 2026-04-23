import HomePage from "./pages/HomePage";
import { Routes,Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import {Toaster} from 'react-hot-toast'
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
function App(){
  const {authUser} = useContext(AuthContext);
  return(
    <div className="bg-[url('/bgImage.svg')] bg-cover bg-no-repeat">
      <Toaster/>
      <Routes >
        <Route path="/" element={authUser?<HomePage/>:<Navigate to='/login'/>}></Route>
        <Route path="/login" element={!authUser?<LoginPage/>:<Navigate to='/'/>}></Route>
        <Route path="/profile" element={authUser? <ProfilePage/>: <Navigate to='/login'/>}></Route>
      </Routes>
    </div>
  )
}

export default App;