import './movie.css'
import { useMovieContext } from '../contexts/MovieContext'

function MovieCard({movie}){
    const { addToFavorites, isFavorite } =useMovieContext();
    const favorite = isFavorite(movie.id)
    

    
    return(
        <div className="card m-3 shadow p-3 mb-5 bg-body-tertiary rounded bordered-none card-hover-effect"  id='movie-card'>
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="card-img-top" />
                <div className="card-title">
            </div>
            <div className="card-body">
                <strong className="card-title">{movie.title}</strong><br />
                <span className="card-text">{movie.release_date}</span>
                <button className="btn btn-light ms-3" onClick={()=>addToFavorites(movie)} disabled={favorite}>{favorite ? "❤️":"🤍"}</button>

            </div>
        </div>
    
    )



}

export default MovieCard