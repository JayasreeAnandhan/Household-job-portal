
function Register() {
  return (
    <div className="register-container">
      <div className="register-box">

        <h2>Worker Registration</h2>
        <p>Create your account to find work</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Registration Successful!");
        }}>

          <input
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            required
          />

          <input
            type="text"
            placeholder="Location"
            required
          />

          <select required defaultValue="">
            <option value="" disabled>
              Select Your Work
            </option>
            <option>Cook</option>
            <option>Driver</option>
            <option>Housekeeping</option>
            <option>Home Maid</option>
            <option>Baby Caretaker</option>
            <option>Elderly Caretaker</option>
            <option>Gardener</option>
            <option>Watchman</option>
            <option>Delivery Worker</option>
            <option>Other</option>
          </select>

          <input
            type="number"
            placeholder="Years of Experience"
          />

          <input
            type="password"
            placeholder="Create Password"
            required
          />

          <button type="submit">
            Register
          </button>

        </form>
      </div>
    </div>
  );
}

export default Register;

