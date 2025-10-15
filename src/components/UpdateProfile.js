import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './UpdateProfile.css';

function UpdateProfile() {
  const [ageGroup, setAgeGroup] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [dietaryPreference, setDietaryPreference] = useState('');
  const navigate = useNavigate(); // Initialize the navigate function

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // No axios call here, just navigate to AgeCardsPage
    navigate('/agecards'); // Redirect to AgeCardsPage after form submission
  };

  return (
    <div className="update-profile">
      <h2>Update Profile</h2>
      <form onSubmit={handleSubmit}>
        <label>Age Group:</label>
        <select value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)} required>
          <option value="">Select Age Group</option>
          <option value="0-2 Years (Infants)">0-2 Years (Infants)</option>
          <option value="3-5 Years (Toddlers)">3-5 Years (Toddlers)</option>
          <option value="6-12 Years (Children)">6-12 Years (Children)</option>
          <option value="13-18 Years (Adolescents)">13-18 Years (Adolescents)</option>
          <option value="19-30 Years (Young Adults)">19-30 Years (Young Adults)</option>
          <option value="31-50 Years (Adults)">31-50 Years (Adults)</option>
        </select>

        <label>Gender:</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <label>Height (cm):</label>
        <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} required />

        <label>Weight (kg):</label>
        <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} required />

        <label>Dietary Preference:</label>
        <select value={dietaryPreference} onChange={(e) => setDietaryPreference(e.target.value)} required>
          <option value="">Select Dietary Preference</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Non-Vegetarian">Non-Vegetarian</option>
          <option value="Vegan">Vegan</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UpdateProfile;
