import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = props => {
  const {movieDetails} = props
  const {id, title, posterPath, voteAverage} = movieDetails

  return (
    <li className="movie-card-container col-12 col-sm-6 col-lg-2 mb-3 d-flex flex-column">
      <img
        className="movie-card-image"
        alt={title}
        src={`https://image.tmdb.org/t/p/w500${posterPath}`}
      />
      <div className="d-flex flex-column align-items-center mt-2">
        <p className="movie-title m-0">{title}</p>
        <p className="movie-rating mb-0 ms-1">{voteAverage}</p>
      </div>

      <Link to={`/movie/${id}`} className="mt-auto align-self-center">
        <button type="button">View Details</button>
      </Link>
    </li>
  )
}

export default MovieCard



git remote add origin https://github.com/lenkaraviteja-commits/Enhancement-of-Movie-Database-App.git