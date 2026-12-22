
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const goToWorkers = () => {
    document.getElementById("workers")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    
    <div className="para">

  <div className="photo">
    <img src="/home.png" alt="home" />
  </div>

  <div className="home-content">
    <h2>Need a Helping Hand at Home?</h2>

    <p>
      We help you connect with household workers across Chennai.
      Find the right person for cooking, cleaning, childcare and
      everyday household tasks.
    </p>

    <h3>Simple search. Easy connection. Better living.</h3>

    <div className="home-buttons">
      <button onClick={goToWorkers}>Find Workers</button>

      <button onClick={() => navigate("/register")}>Find Work</button>
    </div>
  </div>

</div>
  );
}

export default Home;
