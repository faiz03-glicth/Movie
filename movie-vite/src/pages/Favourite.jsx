import "../css/Favourite.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../component/MovieCard";

function Favourite(){
    const {favourites} = useMovieContext();
    if(favourites){
        return(
            <div className="favourites">
                <h2>Your Favourites</h2>
                <div className="movies-grid">
                {favourites.map((movie)=>(
                    <MovieCard movie={movie} key={movie.id} />
        ))}
        </div>
            </div>
            
        );
    }

    return (<div className="favourites-empty">
        <h2>No favourite Movies Yet</h2>
        <p>Start adding movies here</p>
    </div>
    );
}

export default Favourite;