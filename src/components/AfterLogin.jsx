import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {  useEffect} from "react";
export default function AfterLogin(){
    const token=localStorage.getItem("token")
    const navigate = useNavigate()
    useEffect(()=>{
        const token = localStorage.getItem('token')
    if (!token) {
      navigate('/')
    }
  }, []);
    const logout=()=>{
        localStorage.removeItem("token");
        navigate("/Login")
    }
    return(
        <>
            <ul>
                <Link to={"/al/profile"}><li>Profile</li></Link>
                <Link to={"/al/expenses"}><li>Manage Expenses</li></Link>
                <Link to={"/al/categories"}><li>Manage Categories</li></Link>
                {/* <li><button onClick={logout} className="btn btn-link">Logout</button></li> */}
            </ul>
            <div>
                <Outlet />
            </div>
        </>
    )
}