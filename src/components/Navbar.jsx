import { Link } from "react-router-dom";

function Navbar(){

return(

<nav className="navbar navbar-dark bg-dark">

<div className="container">

<Link
to="/"
className="navbar-brand"
>

Movie AI System

</Link>

<div>

<Link
to="/"
className="btn btn-light me-2"
>

Home

</Link>

<Link
to="/recommendation"
className="btn btn-warning"
>

Recommendation

</Link>

</div>

</div>

</nav>

)

}

export default Navbar