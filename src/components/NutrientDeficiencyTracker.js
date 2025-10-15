import React, { useState } from 'react';
import './NutrientDeficiencyTracker.css';

const NutrientDeficiencyTracker = () => {
  const nutrientDeficiencies = [
    { nutrient: 'Iron', deficiencySymptoms: 'Fatigue, weakness, pale skin', recommendedFoods: 'Red meat, beans, spinach' },
    { nutrient: 'Vitamin D', deficiencySymptoms: 'Bone pain, muscle weakness', recommendedFoods: 'Fatty fish, egg yolks, fortified dairy' },
    { nutrient: 'Calcium', deficiencySymptoms: 'Numbness, muscle cramps, weak nails', recommendedFoods: 'Dairy products, leafy greens, almonds' },
    { nutrient: 'Vitamin B12', deficiencySymptoms: 'Fatigue, memory loss, numbness', recommendedFoods: 'Meat, fish, dairy' },
    { nutrient: 'Magnesium', deficiencySymptoms: 'Muscle cramps, mental disorders', recommendedFoods: 'Nuts, whole grains, green leafy vegetables' },
    { nutrient: 'Vitamin C', deficiencySymptoms: 'Bleeding gums, slow wound healing', recommendedFoods: 'Citrus fruits, strawberries, bell peppers' },
    { nutrient: 'Potassium', deficiencySymptoms: 'Weakness, fatigue, muscle cramps', recommendedFoods: 'Bananas, oranges, potatoes' },
    { nutrient: 'Vitamin E', deficiencySymptoms: 'Nerve pain, vision problems', recommendedFoods: 'Nuts, seeds, vegetable oils' },
    { nutrient: 'Zinc', deficiencySymptoms: 'Hair loss, impaired immunity', recommendedFoods: 'Meat, shellfish, legumes' },
    { nutrient: 'Vitamin K', deficiencySymptoms: 'Excessive bleeding, easy bruising', recommendedFoods: 'Leafy greens, fish, meat, eggs' },
    { nutrient: 'Selenium', deficiencySymptoms: 'Muscle weakness, fatigue', recommendedFoods: 'Brazil nuts, seafood, eggs' },
    { nutrient: 'Folate', deficiencySymptoms: 'Fatigue, gray hair, mouth sores', recommendedFoods: 'Leafy greens, legumes, nuts' },
    { nutrient: 'Iodine', deficiencySymptoms: 'Swelling in neck, weight gain', recommendedFoods: 'Seaweed, fish, dairy' },
    { nutrient: 'Phosphorus', deficiencySymptoms: 'Bone pain, weak teeth', recommendedFoods: 'Poultry, fish, dairy, nuts' },
    { nutrient: 'Copper', deficiencySymptoms: 'Weak bones, anemia, weak immune system', recommendedFoods: 'Shellfish, nuts, whole grains' },
  ];

  const [searchTerm, setSearchTerm] = useState('');

  const filteredNutrients = nutrientDeficiencies.filter((entry) =>
    entry.nutrient.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="tracker-container">
      <header>
        <h1>Nutrient Deficiency Tracker</h1>
        <button onClick={() => window.history.back()} className="back-button">Back</button>
      </header>

      <div className="tracker-section">
        <input
          type="text"
          placeholder="Search for a nutrient..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />

        <h2>Common Nutrient Deficiencies</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Deficiency Symptoms</th>
              <th>Recommended Foods</th>
              <th>More Info</th>
            </tr>
          </thead>
          <tbody>
            {filteredNutrients.map((entry, index) => (
              <tr key={index}>
                <td>{entry.nutrient}</td>
                <td>{entry.deficiencySymptoms}</td>
                <td>{entry.recommendedFoods}</td>
                <td>
                  <a
                    href={`https://www.google.com/search?q=${entry.nutrient}+deficiency+symptoms`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Learn More
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer>
        &copy; 2024 Nutrisafe. All rights reserved.
      </footer>
    </div>
  );
};

export default NutrientDeficiencyTracker;
