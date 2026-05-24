import {
    useEffect,
    useState
} from "react";

import API from "../services/api";

import {
    useNavigate
} from "react-router-dom";

function Onboarding() {

    const [movies, setMovies] =
        useState([]);

    const [selected, setSelected] =
        useState([]);

    const navigate =
        useNavigate();

    const username =
        localStorage.getItem(
            "username"
        );

    useEffect(() => {

        API.get(
            "/movies?limit=20"
        )

            .then((res) => {

                setMovies(
                    res.data.movies
                );

            });

    }, []);


    const selectMovie = (title) => {

        // jika sudah dipilih → unselect
        if (
            selected.includes(title)
        ) {

            setSelected(

                selected.filter(
                    item =>
                        item !== title
                )

            );

            return;
        }

        // maksimal 3
        if (
            selected.length < 3
        ) {

            setSelected([
                ...selected,
                title
            ]);

        }

    };


    const submit = () => {

        const payload = {

            username,

            ratings:

                selected.map(
                    title => ({

                        title,
                        rating: 10

                    })
                )

        };


        API.post(
            "/recommendations/onboarding",
            payload
        )

            .then(() => {

                navigate(
                    "/recommendation"
                );

            });

    };


    return (

        <div className="container mt-5">

            <h2 className="text-center">

                Choose 3 Favorite Movies

            </h2>

            <p className="text-center">

                Selected:
                {" "}
                {selected.length}/3

            </p>


            <div className="row">

                {

                    movies.map(
                        movie => (

                            <div
                                className="col-md-4 mb-3"
                                key={movie.index}
                            >

                                <div

                                    onClick={() =>
                                        selectMovie(
                                            movie.title
                                        )
                                    }

                                    className={`card p-3 shadow-sm
          
          ${selected.includes(
                                        movie.title
                                    )

                                            ?

                                            "border border-primary opacity-50"

                                            :

                                            ""

                                        }

          `}

                                    style={{
                                        cursor: "pointer",
                                        transition: "0.3s"
                                    }}

                                >

                                    <h6>

                                        {movie.title}

                                    </h6>


                                    {

                                        selected.includes(
                                            movie.title
                                        )

                                        &&



                                        <p>

                                            ✅ Selected

                                        </p>

                                    }

                                </div>
                                <h6>
                                    {movie.score}
                                </h6>
                            </div>

                        ))

                }

            </div>


            <div className="text-center">

                <button

                    className="btn btn-success"

                    disabled={
                        selected.length < 3
                    }

                    onClick={submit}

                >

                    Continue

                </button>

            </div>

        </div>

    );

}

export default Onboarding;