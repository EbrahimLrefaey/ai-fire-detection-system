
function Signup() {
    return (
        <div className="signup-page">

            <div class="container">
        <div class="row">
            <div class="col-md-6 d-flex flex-column justify-content-center align-items-start signup-box">
                <h2 class="signup-title text-white">Sign up</h2>

                <input type="text" placeholder="Email" class="form-control" />
                <input type="number" placeholder="phone Number" class="form-control"/>
                <input type="text" placeholder="Num of Camera" class="form-control"/>
                <input type="password" placeholder="password" class="form-control"/>

                <button class="btn btn-login">Log in</button>
            </div>
        </div>
    </div>

        </div>
    )
}

export default Signup;