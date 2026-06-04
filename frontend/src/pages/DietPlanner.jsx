import React, { useState } from 'react';
import api from '../api';
import './DietPlanner.css';

const DietPlanner = () => {
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    age: '',
    gender: 'M',
    activityLevel: 'MODERATE',
    goal: 'MAINTAIN'
  });
  
  const [loading, setLoading] = useState(false);
  const [mealPlan, setMealPlan] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Endpoint to generate meal plan based on stats
      const response = await api.post('/api/diet/generate', formData);
      setMealPlan(response.data);
    } catch (error) {
      console.error("Error generating meal plan:", error);
    } finally {
      setLoading(false);
    }
  };

  if (mealPlan) {
    return (
      <div className="diet-planner-result animate-fade-in">
        <h1 className="page-title">YOUR <span className="gradient-text">CUSTOM PLAN</span></h1>
        
        <div className="macros-summary glass-panel">
          <h3>Daily Targets</h3>
          <div className="macros-grid">
            <div className="macro-item">
              <span className="macro-value">{mealPlan.targetCalories}</span>
              <span className="macro-label">Calories</span>
            </div>
            <div className="macro-item">
              <span className="macro-value">{mealPlan.targetProtein}g</span>
              <span className="macro-label">Protein</span>
            </div>
            <div className="macro-item">
              <span className="macro-value">{mealPlan.targetCarbs}g</span>
              <span className="macro-label">Carbs</span>
            </div>
            <div className="macro-item">
              <span className="macro-value">{mealPlan.targetFats}g</span>
              <span className="macro-label">Fats</span>
            </div>
          </div>
        </div>

        <div className="weekly-plan">
          {mealPlan.dailyMeals?.map((day, idx) => (
            <div key={idx} className="day-card glass-panel">
              <h3 className="day-title">{day.dayOfWeek}</h3>
              <div className="meals-list">
                <div className="meal">
                  <strong>Breakfast:</strong> <p>{day.breakfast}</p>
                </div>
                <div className="meal">
                  <strong>Lunch:</strong> <p>{day.lunch}</p>
                </div>
                <div className="meal">
                  <strong>Dinner:</strong> <p>{day.dinner}</p>
                </div>
                <div className="meal">
                  <strong>Snacks:</strong> <p>{day.snacks}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="btn btn-secondary mt-4" onClick={() => setMealPlan(null)}>Generate New Plan</button>
      </div>
    );
  }

  return (
    <div className="diet-planner-form-page animate-fade-in">
      <h1 className="page-title">DIET <span className="gradient-text">PLANNER</span></h1>
      <p className="subtitle">Enter your stats to generate a custom 7-day meal plan.</p>

      <form className="diet-form glass-panel" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Weight (kg)</label>
          <input type="number" name="weight" className="input-field" value={formData.weight} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Height (cm)</label>
          <input type="number" name="height" className="input-field" value={formData.height} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Age</label>
          <input type="number" name="age" className="input-field" value={formData.age} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select name="gender" className="input-field" value={formData.gender} onChange={handleChange}>
            <option value="M">Male</option>
            <option value="F">Female</option>
          </select>
        </div>
        <div className="form-group">
          <label>Activity Level</label>
          <select name="activityLevel" className="input-field" value={formData.activityLevel} onChange={handleChange}>
            <option value="SEDENTARY">Sedentary (office job)</option>
            <option value="LIGHT">Lightly Active (1-3 days/week)</option>
            <option value="MODERATE">Moderately Active (3-5 days/week)</option>
            <option value="ACTIVE">Very Active (6-7 days/week)</option>
            <option value="EXTRA_ACTIVE">Extra Active (physical job/training)</option>
          </select>
        </div>
        <div className="form-group">
          <label>Goal</label>
          <select name="goal" className="input-field" value={formData.goal} onChange={handleChange}>
            <option value="CUT">Cut (Lose Fat)</option>
            <option value="MAINTAIN">Maintain Weight</option>
            <option value="BULK">Bulk (Build Muscle)</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'GENERATING PLAN...' : 'GENERATE MY PLAN'}
        </button>
      </form>
    </div>
  );
};

export default DietPlanner;
