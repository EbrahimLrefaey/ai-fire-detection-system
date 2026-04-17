
function Monitor () {
    return (
        <div className="page3">

               <div className="container ">
        <div className="row g-4">

            <div className="col-md-6 ">
                <div className="card live-card"> {/*<!-- style width 50 rem-->*/}
                    <div className="card-body">
                        <h3 className="card-title">Live Camera Feed</h3>
                        <img src="img/Home/live camera feed.png" className="live-img" alt="live camera feed" />
                    </div>
                </div>
            </div>


            <div className="col mb-4">  
                 <div className="card map-card mb-4"> 
                    <div className="card-body">
                      <h5 className="card-title">Map</h5>
                      <img src="img/Home/map.png" className="card-img-top" alt="..." />
                    </div>
                 </div>


                 {/*<!-- card 3 -->*/}
                  <div className="card aid-card">
                     <div className="card-body">
                          <h5 className="card-title mb-4">First Aid Guide</h5>  
                          <div className="d-flex justify-content-between">

                          <div className="aid-box">  
                          <div className="d-flex align-items-center mb-3 gap-3">
                        <img src="img/Home/if someone catches fire.png" alt="" />
                        <h6 className="mb-0 text-warning fw-bold">If Someone <br/> Catches Fire</h6>
                    </div>

                    <ul className="ps-3 aid-list list-warning">
                        <li>stop , drop , roll</li>
                        <li>cover with blanket</li>
                    </ul>
                    </div>

                    <div className="aid-box">
                     <div className="d-flex align-items-center mb-3 gap-3 text-b"> 
                        <img src="img/Home/how to treat burn.png" alt="" />
                        <h6 className="mb-0 text-danger fw-bold">How to  <br/> treat burn</h6>
                    </div>

                    <ul className="ps-3 aid-list list-danger">
                        <li>Rinse with cool water</li>
                        <li>Avoid toothpaste</li>
                    </ul>
                    </div>



                    </div>

                   

                </div>    
              </div>

              {/*<!-- end card 3 -->*/}


           </div>


     </div>
 </div>

        </div>
    ) 
}

export default Monitor;