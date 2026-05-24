import {useEffect,useState} from "react";
import API from "../services/api";
import MovieCard from "../components/MovieCard";

function Home(){

const [movies,setMovies]=useState([]);

useEffect(()=>{

API.get("/movies")
.then((res)=>{

setMovies(res.data.movies)

})
.catch((err)=>{
console.log(err)
})

},[])

return(

<div className="container mt-4">

<h1 className="text-center mb-4">

Smart Movie Recommendation System

</h1>

<div className="row">

{movies.map((movie)=>(

<MovieCard
key={movie.index}
movie={movie}
/>

))}

</div>

</div>

)

}

export default Home