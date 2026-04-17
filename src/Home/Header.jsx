function Header () {
    return (

        <div className="home-page"> 
            <div className="container">
      
      <div className="row">
        <div className="col-md-6">
          <div className="topic">
            <h2> LIVE <span> FIRE DETECTION</span>  <br/> POWERED BY <span> AI </span>  </h2>
           <p>Because Seconds Save Lives <br/>Let AI Detect The Fire For you   </p>
          <a type="button"  className="btn btn-warning fs-5  py-3 border-1" href="https://oracleapex.com/ords/r/youtube_com/fighters/home?session=13272471318289">Start Monitoring</a>
          </div>
        </div>
      </div>
    </div>



    <div className="container mt-5 pt-5 pb-5" style={{ marginTop: '120px' }}>
      <div className="row text-center justify-content-center">
        <div className="col-md-3">
          <div className="feature-box">
            <i className="bi bi-camera-video"></i>
            <span>Real-time Camera Streaming</span> 
          </div> 
       </div>


       <div className="col-md-3">
         <div className="feature-box">
           <i className="bi bi-map"></i>
           <span>Location mapping  system</span>
         </div>
       </div>


       <div className="col-md-3">
         <div className="feature-box">
           <i className="bi bi-exclamation-triangle"></i>
           <span>First Aid Guide Emergancy</span>
         </div>
       </div>

      </div>
    </div>

        </div>

    )

}


export default Header;