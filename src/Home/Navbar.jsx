import { Link } from "react-router";

function Navbar() {
    return(
        <div>
            
            
  {/* <!-- Start Navbar --> */}
   <div className="container">
    <div className="row">
      <div className="col-md-12">
                     <nav className="navbar navbar-expand-lg navbar-light">
  <Link className="navbar-brand" to="#">
    <img src="img/Home/Black Red Modern Flame Logo Design (2) 1.svg " alt="" /> {/*<!-- logo svg  -->*/}
  </Link>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>
  <div className="collapse navbar-collapse" id="navbarNav"> 
    <ul className="navbar-nav ms-auto gap-4"> {/* <!-- ms-auto --> */}
      <li className="nav-item active">
        <Link className="nav-link text-white" to="#">Home <span className="sr-only">(current)</span></Link>
      </li>
      <li className="nav-item mx=4">
        <Link className="nav-link text-white" to="/monitor">Monitoring</Link>
      </li>
      <li className="nav-item mx=4">
        <Link className="nav-link text-white" to="#">Buy</Link>
      </li>
      <li className="nav-item mx=4">
        <Link className="nav-link text-white" to="#">Contacte us</Link>
      </li>
      <li className="nav-item mx=4">
        <Link className="nav-link text-white" to="/about">Log in</Link>
      </li>
      <li className="nav-item mx=4">
        <Link type="button" className="nav-link text-white btn btn-outline-light border-1" to="/signup">Sign Up</Link>
      </li>
    </ul>
  </div>
</nav>

      </div>
    </div>
   </div>  

        </div>
    )
}

export default Navbar;