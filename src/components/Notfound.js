import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
const Notfound = () => {
    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => {
            // navigate('/');
            navigate(-1); // redirects to prior page
        }, 1000)
    })
    return (
        <> 
        {/* <h1>Not found</h1> */}
        {/* <Navigate to='/' /> */}

        <h1>Not found</h1>
       </>
        
    )
}

export default Notfound;