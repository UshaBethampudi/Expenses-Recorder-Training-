import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
export default function BeforeLogin(){
    return(
        <>
            <ol>
                <Link to={"/Login"}><li>Log In</li></Link>
                <Link to={"/Signup"}><li>Sign Up</li></Link>
                {/* <li>Logout</li> */}
            </ol>
            <div>
                <Outlet />
            </div>
        </>
    )
}