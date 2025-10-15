import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AgeCardsPage.css';

function AgeCardsPage() {
  const navigate = useNavigate();

  // Age groups and their descriptions
  const ageGroups = [
    {
      title: '0-2 Years (Infants)',
      description: 'Infants rely on breast milk or formula for nutrition, and solid foods are gradually introduced starting at six months. Essential nutrients include vitamin D, iron, and fat.',
      diet: 'Breast milk, formula, iron-rich cereals, pureed vegetables and fruits, soft foods.',
      key: '0-2'
    },
    {
      title: '3-5 Years (Toddlers)',
      description: 'Toddlers need a balanced diet that includes protein, healthy fats, carbohydrates, vitamins, and minerals to support rapid growth and energy needs. Food preferences begin to develop.',
      diet: 'Milk, whole grains, fruits, vegetables, lean meats, eggs, and healthy fats.',
      key: '3-5'
    },
    {
      title: '6-12 Years (Children)',
      description: 'School-aged children need adequate protein, calcium, iron, and vitamins for growth. They require a diet that supports their energy expenditure, cognitive function, and physical development.',
      diet: 'Milk, lean meats, eggs, whole grains, fruits, vegetables, and healthy snacks.',
      key: '6-12'
    },
    {
      title: '13-18 Years (Adolescents)',
      description: 'Adolescents experience rapid physical and hormonal changes, requiring increased calorie intake, especially protein, calcium, and iron for bone development and menstruation in females.',
      diet: 'Lean meats, dairy, fruits, vegetables, whole grains, healthy fats, and high-protein snacks.',
      key: '13-18'
    },
    {
      title: '19-30 Years (Young Adults)',
      description: 'Young adults should focus on a balanced diet that supports an active lifestyle and physical maturity. Macronutrients like protein, carbohydrates, and fats are important for energy, and micronutrients support overall health.',
      diet: 'Whole grains, lean proteins, healthy fats, vegetables, fruits, and low-fat dairy.',
      key: '19-30'
    },
    {
      title: '31-50 Years (Adults)',
      description: 'Adults need to manage metabolism and prevent chronic diseases. A balanced diet focusing on heart health, fiber, lean proteins, and low-fat dairy is recommended to maintain health and prevent obesity.',
      diet: 'Lean proteins, vegetables, fruits, whole grains, and low-fat dairy, with emphasis on heart health.',
      key: '31-50'
    },
  ];

  return (
    <div className="age-cards-page">
      <h2>Age Groups and Their Diets</h2>
      
      {/* Back Button */}
      <button onClick={() => navigate('/user')} className="back-button">Back to User Page</button>

      <div className="age-cards">
        {ageGroups.map((ageGroup, index) => (
          <div className="age-card" key={index}>
            <h3>{ageGroup.title}</h3>
            <p>{ageGroup.description}</p>
            <h4>Diet Recommendations:</h4>
            <p>{ageGroup.diet}</p>
            <button onClick={() => navigate(`/agegroup/${ageGroup.key}`)}>Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AgeCardsPage;
