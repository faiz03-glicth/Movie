import './css/App.css';
import Favourite from "./pages/Favourite";
import Home from "./pages/Home";
import Navbar from "./component/Navbar";
import {Routes, Route} from "react-router-dom";
import {MovieProvider} from "./contexts/MovieContext";

function App() {

  return(
    <MovieProvider>
        <Navbar/>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/favourites" element={<Favourite />}/>
        </Routes>
      </main>
    </MovieProvider>
  
  );
}

export default App;
