
import { useState } from 'react';
// COOK PROFILES
const cooks = [
  { id: 1, name: "Priya", location: "Anna Nagar", experience: "3 Years", salary: "₹15,000/month", phone: "9876543210", about: "Experienced in South Indian cooking." },
  { id: 2, name: "Lakshmi", location: "Velachery", experience: "5 Years", salary: "₹12,000/month", phone: "9876543211", about: "Specializes in traditional cooking." },
  { id: 3, name: "Meena", location: "Tambaram", experience: "2 Years", salary: "₹10,000/month", phone: "9876543212", about: "Experienced in daily meals." },
  { id: 4, name: "Kavitha", location: "Porur", experience: "4 Years", salary: "₹14,000/month", phone: "9876543213", about: "Specializes in vegetarian meals." },
  { id: 5, name: "Divya", location: "Adyar", experience: "6 Years", salary: "₹18,000/month", phone: "9876543214", about: "Experienced in different cuisines." },
  { id: 6, name: "Revathi", location: "Mogappair", experience: "3 Years", salary: "₹13,000/month", phone: "9876543215", about: "Experienced in family cooking." }
];

// HOUSE MAID PROFILES
const housemaids = [
  { id: 1, name: "Anitha", location: "Anna Nagar", experience: "3 Years", salary: "₹10,000/month", phone: "9000000001", about: "Experienced in cleaning and household work." },
  { id: 2, name: "Selvi", location: "Velachery", experience: "5 Years", salary: "₹12,000/month", phone: "9000000002", about: "Experienced in cleaning and washing." },
  { id: 3, name: "Radha", location: "Tambaram", experience: "2 Years", salary: "₹8,000/month", phone: "9000000003", about: "Experienced in daily household work." },
  { id: 4, name: "Geetha", location: "Porur", experience: "4 Years", salary: "₹11,000/month", phone: "9000000004", about: "Experienced in kitchen cleaning." },
  { id: 5, name: "Mala", location: "Adyar", experience: "6 Years", salary: "₹13,000/month", phone: "9000000005", about: "Experienced in household maintenance." },
  { id: 6, name: "Devi", location: "Mogappair", experience: "3 Years", salary: "₹9,000/month", phone: "9000000006", about: "Experienced in cleaning and washing." }
];

// BABYSITTER PROFILES
const babysitters = [
  { id: 1, name: "Sneha", location: "Anna Nagar", experience: "3 Years", salary: "₹15,000/month", phone: "9111111111", about: "Experienced in taking care of infants." },
  { id: 2, name: "Anu", location: "Velachery", experience: "4 Years", salary: "₹16,000/month", phone: "9111111112", about: "Experienced in childcare and feeding." },
  { id: 3, name: "Divya", location: "Tambaram", experience: "2 Years", salary: "₹12,000/month", phone: "9111111113", about: "Experienced in caring for toddlers." },
  { id: 4, name: "Priya", location: "Porur", experience: "5 Years", salary: "₹18,000/month", phone: "9111111114", about: "Experienced in infant and child care." },
  { id: 5, name: "Meena", location: "Adyar", experience: "3 Years", salary: "₹14,000/month", phone: "9111111115", about: "Experienced in children's daily routines." },
  { id: 6, name: "Kavitha", location: "Mogappair", experience: "6 Years", salary: "₹20,000/month", phone: "9111111116", about: "Experienced in childcare and play activities." }
];


// HOME NURSE PROFILES
const homeNurses = [
  { id: 1, name: "Anjali", location: "Anna Nagar", experience: "4 Years", salary: "₹18,000/month", phone: "9222222221", about: "Experienced in elderly care." },
  { id: 2, name: "Mary", location: "Velachery", experience: "5 Years", salary: "₹20,000/month", phone: "9222222222", about: "Experienced in patient care." },
  { id: 3, name: "Rekha", location: "Tambaram", experience: "3 Years", salary: "₹16,000/month", phone: "9222222223", about: "Experienced in home nursing assistance." },
  { id: 4, name: "Suma", location: "Porur", experience: "6 Years", salary: "₹22,000/month", phone: "9222222224", about: "Experienced in elderly assistance." },
  { id: 5, name: "Nisha", location: "Adyar", experience: "2 Years", salary: "₹15,000/month", phone: "9222222225", about: "Experienced in basic patient support." },
  { id: 6, name: "Latha", location: "Mogappair", experience: "4 Years", salary: "₹19,000/month", phone: "9222222226", about: "Experienced in home healthcare." }
];

// DRIVER PROFILES
const drivers = [
  { id: 1, name: "Arun", location: "Anna Nagar", experience: "5 Years", salary: "₹18,000/month", phone: "9333333331", about: "Experienced family driver." },
  { id: 2, name: "Kumar", location: "Velachery", experience: "7 Years", salary: "₹20,000/month", phone: "9333333332", about: "Experienced in city driving." },
  { id: 3, name: "Ravi", location: "Tambaram", experience: "3 Years", salary: "₹15,000/month", phone: "9333333333", about: "Experienced personal driver." },
  { id: 4, name: "Suresh", location: "Porur", experience: "6 Years", salary: "₹19,000/month", phone: "9333333334", about: "Experienced in family transportation." },
  { id: 5, name: "Vijay", location: "Adyar", experience: "4 Years", salary: "₹17,000/month", phone: "9333333335", about: "Experienced in local and long-distance driving." },
  { id: 6, name: "Mani", location: "Mogappair", experience: "8 Years", salary: "₹22,000/month", phone: "9333333336", about: "Experienced professional driver." }
];

// GARDENER PROFILES
const gardeners = [
  { id: 1, name: "Ramesh", location: "Anna Nagar", experience: "3 Years", salary: "₹10,000/month", phone: "9444444441", about: "Experienced in garden maintenance." },
  { id: 2, name: "Bala", location: "Velachery", experience: "5 Years", salary: "₹12,000/month", phone: "9444444442", about: "Experienced in plant care." },
  { id: 3, name: "Mohan", location: "Tambaram", experience: "2 Years", salary: "₹8,000/month", phone: "9444444443", about: "Experienced in watering and pruning." },
  { id: 4, name: "Karthik", location: "Porur", experience: "4 Years", salary: "₹11,000/month", phone: "9444444444", about: "Experienced in gardening and landscaping." },
  { id: 5, name: "Selvam", location: "Adyar", experience: "6 Years", salary: "₹13,000/month", phone: "9444444445", about: "Experienced in garden maintenance." },
  { id: 6, name: "Gopi", location: "Mogappair", experience: "3 Years", salary: "₹9,000/month", phone: "9444444446", about: "Experienced in plant care." }
];



function ProfileCards({ profiles }) {
  const [expandedIds, setExpandedIds] = useState([]);
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');

  const filteredProfiles = profiles.filter((worker) => {
    const workerSalary = Number(worker.salary.replace(/[^\d]/g, ''));
    const workerExperience = parseInt(worker.experience);

    const salaryMatch =
      salary === '' ||
      (salary === 'below10000' && workerSalary <= 10000) ||
      (salary === '10000-15000' && workerSalary > 10000 && workerSalary <= 15000) ||
      (salary === 'above15000' && workerSalary > 15000);

    const locationMatch =
      location === '' || worker.location === location;

    const experienceMatch =
      experience === '' ||
      (experience === '1-2' && workerExperience >= 1 && workerExperience <= 2) ||
      (experience === '3-5' && workerExperience >= 3 && workerExperience <= 5) ||
      (experience === '6+' && workerExperience >= 6);

    return salaryMatch && locationMatch && experienceMatch;
  });

  const toggleDetails = (id) => {
    setExpandedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const resetFilters = () => {
    setSalary('');
    setLocation('');
    setExperience('');
  };

  return (
    <>
      <div className="worker-search">

        <select value={salary} onChange={(e) => setSalary(e.target.value)}>
          <option value="">Expected Salary</option>
          <option value="below10000">Below ₹10,000</option>
          <option value="10000-15000">₹10,001 - ₹15,000</option>
          <option value="above15000">Above ₹15,000</option>
        </select>

        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="">All Locations</option>
          <option value="Anna Nagar">Anna Nagar</option>
          <option value="Velachery">Velachery</option>
          <option value="Tambaram">Tambaram</option>
          <option value="Porur">Porur</option>
          <option value="Adyar">Adyar</option>
          <option value="Mogappair">Mogappair</option>
        </select>

        <select value={experience} onChange={(e) => setExperience(e.target.value)}>
          <option value="">All Experience</option>
          <option value="1-2">1-2 Years</option>
          <option value="3-5">3-5 Years</option>
          <option value="6+">6+ Years</option>
        </select>

        <button onClick={resetFilters}>Reset Filters</button>
      </div>

      <p>{filteredProfiles.length} Workers Found</p>

      <div className="cook-container">
        {filteredProfiles.length > 0 ? (
          filteredProfiles.map((worker) => (
            <div className="cook-card" key={worker.id}>
              <h2>{worker.name}</h2>

              <p><b>Location:</b> {worker.location}</p>
              <p><b>Experience:</b> {worker.experience}</p>
              <p><b>Expected Salary:</b> {worker.salary}</p>

              {expandedIds.includes(worker.id) && (
                <div className="cook-details">
                  <p><b>Contact:</b> {worker.phone}</p>
                  <p><b>About:</b> {worker.about}</p>
                </div>
              )}

              <button onClick={() => toggleDetails(worker.id)}>
                {expandedIds.includes(worker.id) ? 'Show Less' : 'Show More'}
              </button>
            </div>
          ))
        ) : (
          <p>No matching workers found.</p>
        )}
      </div>
    </>
  );
}


// COOK FUNCTION
function Cook() {
  return (
    <div className="cook-page">
      <h1>Available Cooks</h1>
      <p>Choose the right cook for your home</p>
      <ProfileCards profiles={cooks} />
    </div>
  );
}

// HOUSE MAID FUNCTION
function HouseMaid() {
  return (
    <div className="cook-page">
      <h1>Available House Maids</h1>
      <p>Choose the right house maid for your home</p>
      <ProfileCards profiles={housemaids} />
    </div>
  );
}

// BABYSITTER FUNCTION
function Babysitter() {
  return (
    <div className="cook-page">
      <h1>Available Babysitters</h1>
      <p>Choose the right babysitter for your home</p>
      <ProfileCards profiles={babysitters} />
    </div>
  );
}

// HOME NURSE FUNCTION
function HomeNurse() {
  return (
    <div className="cook-page">
      <h1>Available Home Nurses</h1>
      <p>Choose the right home nurse for your family</p>
      <ProfileCards profiles={homeNurses} />
    </div>
  );
}

// DRIVER FUNCTION
function Driver() {
  return (
    <div className="cook-page">
      <h1>Available Drivers</h1>
      <p>Choose the right driver for your family</p>
      <ProfileCards profiles={drivers} />
    </div>
  );
}

// GARDENER FUNCTION
function Gardener() {
  return (
    <div className="cook-page">
      <h1>Available Gardeners</h1>
      <p>Choose the right gardener for your home</p>
      <ProfileCards profiles={gardeners} />
    </div>
  );
}


export {
  cooks,
  housemaids,
  babysitters,
  homeNurses,
  drivers,
  gardeners,
  Cook,
  HouseMaid,
  Babysitter,
  HomeNurse,
  Driver,
  Gardener
};