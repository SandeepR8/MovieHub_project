import { Link } from "react-router-dom"
import { useMovieContext } from "../contexts/MovieContext";

function Favorite(){
    const {favorites, removeFavorites} = useMovieContext()
    

    return(
        <div className="row m-5">
            {
                favorites.length > 0?<>
                    {favorites.map(movie => (
                        <div key={movie.id} className="card m-3 shadow p-3 mb-5 bg-body-tertiary rounded bordered-none card-hover-effect"  id='movie-card'>
                        <button className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2 " onClick={()=>removeFavorites(movie.id)}>x</button>

                        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="card-img-top" />
                        <div className="card-title">
                    </div>
                    <div className="card-body">
                        <strong className="card-title">{movie.title}</strong><br />
                        <span className="card-text">{movie.release_date}</span>
        
                    </div>
                </div>
                    ))}</>


             : <div className="card text-center" style={{marginBottom:'40%'}}>
                    <div className="card-body">
                        <h1>no movies</h1>
                        <p>add <Link to='/'>Movies</Link> to favorites </p>
                    </div>
                </div>
            }
            

        </div>
    )
}

export default Favorite