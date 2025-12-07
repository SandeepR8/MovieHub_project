import { Link } from "react-router-dom"
import '../App.css'
function NavBar(){
    return(
        <>
        <nav className="navbar navbar-expand-lg navbar-dark bg-danger mb-2">
        <div className="container-fluid">
          <Link to='/' className="navbar-brand"><span className="span">Movie</span>Hub</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <Link to='/' className="nav-link" aria-current="page">Home</Link>
              <Link to='/favorites' className="nav-link" >Favorites</Link>
              <Link to='/about' className="nav-link">About</Link>

            </div>
          </div>
        </div>
      </nav>
        </>
        
    )
}

export default NavBar