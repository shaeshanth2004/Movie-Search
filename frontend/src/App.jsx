import './App.css'
import MovieCard from './components/MovieCard'
import Favourites from './pages/Favourites';
import Home from './pages/Home';
import NavBar from './components/NavBar';
import AImode from './pages/AImode';
import { Routes ,Route } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext.jsx';

function App() { // component name always capital
  return (
    <MovieProvider>
    <NavBar />
    <main className='main-content'>
     {/* React Fragment ( only 1 div can be returned, but it may contain multiple elements) <> is a placeholder for a div */}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/favourites" element={<Favourites />} />
      {<Route path="/aimode" element={<AImode />} /> }
    </Routes> 
    </main>
    </MovieProvider>
  );
}

export default App
