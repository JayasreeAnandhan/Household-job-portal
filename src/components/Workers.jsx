
import { Link } from 'react-router-dom';

function Workers() {
  return (
    <div className="workers-page" id="workers">
      <h1>Find Household Workers</h1>
      <p>Explore household jobs and find the right help for your home.</p>

      <div className="job-container">

           <Link to="/cook" className="job-card">
  <h3>Cook</h3>
  <p>Daily cooking and meal preparation.</p>
</Link>

<Link to="/housemaid" className="job-card">
  <h3>House Maid</h3>
  <p>Cleaning and household work.</p>
</Link>

<Link to="/babysitter" className="job-card">
  <h3>Babysitter</h3>
  <p>Childcare and baby supervision.</p>
</Link>

        <Link to="/homenurse" className="job-card">
  <h3>Home Nurse</h3>
  <p>Basic assistance and elderly care.</p>
</Link>

<Link to="/driver" className="job-card">
  <h3>Driver</h3>
  <p>Personal and family driving assistance.</p>
</Link>

<Link to="/gardener" className="job-card">
  <h3>Gardener</h3>
  <p>Garden maintenance and plant care.</p>
</Link>
      </div>
    </div>
  );
}

export default Workers;
