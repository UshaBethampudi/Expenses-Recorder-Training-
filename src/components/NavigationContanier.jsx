import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
export default function NavigationContainer(){
    return(
        <>
            <ul>
                <Link to={"/profile"}><li>Profile</li></Link>
                <Link to={"/expenses"}><li>Manage Expenses</li></Link>
                <Link to={"/categories"}><li>Manage Categories</li></Link>
                <li>Logout</li>
            </ul>
            <div>
                <Outlet />
            </div>
        </>
    )
}