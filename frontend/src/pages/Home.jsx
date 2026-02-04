import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api"; 
import "./Home.css";


function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [error, setError]= useState(null);
    const [movies, setMovies]= useState([]);
    const [loading, setLoading]= useState(true); // [state variable, function to update it
    
    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
                console.log(popularMovies);
            } catch (err) {
                console.log(err);
                setError("Failed to load popular movies. Please try again later.");
            }
            finally {
                setLoading(false);
            }
        };
        loadPopularMovies();
    },[]);
        
    // const movies= getPopularMovies();  !!!not ideal since it recalls everytime component re-renders

    /**const movies = [     (Hard coded movie data replaced by API call)
        { id: 1, title: "Inception", year: 2010, url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixid=M3w4MjcwNjd8MHwxfHNlYXJjaHwxfHxNb3ZpZXxlbnwwfHx8fDE3NjkxMzQ0ODh8MA&ixlib=rb-4.1.0&fit=max&q=80", release_date: "2010-07-16" },
        { id: 2, title: "The Matrix", year: 1999, url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixid=M3w4MjcwNjd8MHwxfHNlYXJjaHwxfHxNb3ZpZXxlbnwwfHx8fDE3NjkxMzQ0ODh8MA&ixlib=rb-4.1.0&fit=max&q=80", release_date: "1999-03-31" },
        { id: 3, title: "Interstellar", year: 2014, url: "https://m.media-amazon.com/images/I/71n58v0uJwL._AC_SY679_.jpg", release_date: "2014-11-07" },
    ]; */  


    const handleSearch = async (e) => {
        // Implement search functionality here
        e.preventDefault();
        if (!searchQuery.trim()) return
        if (loading) return; // prevent multiple requests
        setLoading(true)
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);


        } catch (err) {
            console.log(err);
            setError("Failed to search movies. Please try again later.");
        }finally {
            setLoading (false);
        }
        setSearchQuery("")
    };


    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input 
            type="text" 
            placeholder="Search movies..." 
            className="search-input"
            value = {searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">Search</button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {loading ?(
        <div className="Loading">Loading...</div>
        ) : (
        <div className="movies-grid">
            {movies.map(movie =>
                //movie.title.toLowerCase().startsWith(searchQuery.toLowerCase()) &&    **Searching functionality IDEA
                (<MovieCard movie={movie} key={movie.id} />))}
        </div>
        )}
    </div> 
}

export default Home;