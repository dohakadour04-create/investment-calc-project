import React, { useState } from 'react';
import '../App.css'

const UserInput = ({ userInput, onInputChange }) => {


const [currency, setCurrency] = useState('USD');

const currencySymbols = {
  USD: '$',
  EUR: '€',
  GBP: '£'
};

const handleChange = (inputIdentifier, newValue) => {
    const value = Number(newValue);

    if (value < 1 || newValue === '') {
        return;
    }

    onInputChange(inputIdentifier, value);
};


  return (
  <section id="user-input">
    <form>

      <div className="input-group">
        <label htmlFor="currency">Currency</label>
        <select
          id="currency"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)} >
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
        </select>
      </div>

      <div className="input-group">
        <label htmlFor="initialInvestment">
          Initial Investment ({currencySymbols[currency]})
        </label>
        <input
          type="number"
          id="initialInvestment"
          min="1"
          required
          value={userInput.initialInvestment}
          onChange={(e) => handleChange('initialInvestment', e.target.value)}  />
      </div>

      <div className="input-group">
        <label htmlFor="annualInvestment">
          Annual Investment ({currencySymbols[currency]})
        </label>
        <input
          type="number"
          id="annualInvestment"
          min="1"
          required
          value={userInput.annualInvestment}
          onChange={(e) => handleChange('annualInvestment', e.target.value)} />
    </div>

      <div className="input-group">
        <label htmlFor="expectedReturn">Expected Return (%)</label>
        <input
          type="number"
          id="expectedReturn"
          min="1"
          required
          value={userInput.expectedReturn}
          onChange={(e) => handleChange('expectedReturn', e.target.value)} />
    </div>

      <div className="input-group">
        <label htmlFor="duration">Duration (years)</label>
        <input
          type="number"
          id="duration"
          min="1"
          required
          value={userInput.duration}
          onChange={(e) => handleChange('duration', e.target.value)} />
    </div>


    </form>
  </section>
  );
}

export default UserInput