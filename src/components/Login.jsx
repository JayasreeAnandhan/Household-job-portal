
function Login() {
  return (
    <div className="login-container">
      <div className="login-box">

        <h2>User Login</h2>
        <p>Login to find trusted household workers</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Login Successful!");
        }}>

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">Login</button>

        </form>

        <p>Find the right help for your home!</p>

      </div>
    </div>
  );
}

export default Login;
