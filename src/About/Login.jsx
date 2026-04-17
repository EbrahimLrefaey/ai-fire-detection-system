
function Login () {
    return(
        <div className="login-page">

             <div className="container-fluid">
  <div className="row">
    <div className="col-md-6"></div>

    <div className="col-md-6 d-flex flex-column justify-content-center align-items-start login-box">
      <h2 className="login-title text-white">Log in</h2>

      <input type="text" placeholder="Email" className="form-control" />
      <input type="password" placeholder="password" className="form-control"/>

      <a className="forget" href="">Forget your Password?</a>

      <button className="btn btn-signup">Sign up</button>
    </div>
  </div>
</div>

        </div>
    )
}


export default Login;
