import {useState} from "react";
import {useNavigate} from "react-router-dom";

function Landing(){

const [username,setUsername]=useState("");

const navigate=useNavigate();

const handleStart=()=>{

if(!username) return;

localStorage.setItem(
"username",
username
);

navigate("/onboarding");

};

return(

<div className="container text-center mt-5">

<h1>

Smart Movie Recommendation System

</h1>

<p>

Find movie recommendations using Machine Learning

</p>

<input
className="form-control mb-3"
placeholder="Enter username"
value={username}
onChange={(e)=>
setUsername(e.target.value)
}
/>

<button
className="btn btn-primary"
onClick={handleStart}
>

New User

</button>

</div>

)

}

export default Landing;