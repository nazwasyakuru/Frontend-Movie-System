function MovieCard({movie}){

return(

<div className="col-md-4 mb-4">

<div className="card h-100 shadow">

<div className="card-body">

<h5>{movie.title}</h5>

<p>Movie ID : {movie.index}</p>

<p>Score : {movie.itemBias}</p>

</div>

</div>

</div>

)

}

export default MovieCard