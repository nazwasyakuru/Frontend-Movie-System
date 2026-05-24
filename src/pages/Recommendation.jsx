import { useEffect, useState } from "react";
import API from "../services/api";
import MovieCard from "../components/MovieCard";

function Recommendation() {

  const [movies, setMovies] = useState([]);

  const username =
    localStorage.getItem("username");

  useEffect(() => {

    if (!username) return;

    API.get(
      `/recommendations/user/${username}?top=10`
    )
      .then((res) => {

        console.log(
          "Recommendation:"
        );

        console.log(
          res.data
        );

        setMovies(
          res.data.recommendations
        );

      })

      .catch((err) => {

        console.log(err);

        alert(
          "Gagal mengambil rekomendasi"
        );

      });

  }, [username]);


  return (

    <div className="container mt-5">

      <h2 className="text-center mb-3">

        Movie Recommendation

      </h2>

      <p className="text-center">

        Recommendation for:

        <strong>
          {" "}
          {username}
        </strong>

      </p>

      <div className="row">

        {movies.length > 0 ? (

          movies.map((movie) => (

            <MovieCard
              key={movie.title}
              movie={movie}
            />

          ))

        ) : (

          <h5 className="text-center">

            Loading recommendation...

          </h5>

        )}

      </div>

    </div>

  );

}

export default Recommendation;