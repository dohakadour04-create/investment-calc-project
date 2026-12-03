import React, { useState } from 'react';
import '../App.css'

const UserInput = ({ userInput, onInputChange, currency, onCurrencyChange, errors }) => {

const currencySymbols = {
  USD: '$',
  EUR: '€',
  GBP: '£'
};

const handleChange = (inputIdentifier, newValue) => {
    const value = newValue === '' ? '' : Number(newValue);

    if (value !== '' && value < 0) {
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
          onChange={(e) => onCurrencyChange(e.target.value)}>
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
        </select>
      </div>

      <div className="input-group">
        <label htmlFor="initialInvestment">Initial Investment</label>
        <input
            id="initialInvestment"
            type="number"
            value={userInput.initialInvestment}
            onChange={(event) =>
                handleChange('initialInvestment', event.target.value)} />
      </div>

      {errors.initialInvestment && (
        <p className="error-message">{errors.initialInvestment}</p>
    )}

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

    {errors.annualInvestment && (
      <p className="error-message">{errors.annualInvestment}</p>
  )}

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

    {errors.expectedReturn && (
      <p className="error-message">{errors.expectedReturn}</p>
  )}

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

    {errors.duration && (
      <p className="error-message">{errors.duration}</p>
  )}


    </form>
  </section>
  );
}

export default UserInput