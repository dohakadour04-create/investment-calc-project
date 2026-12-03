import { useState } from 'react';
import useInvestmentForm from '../hooks/useInvestmentForm.js';

function InvestmentCalculatorDebug() {
  const {
    userInput,
    error,
    handleInputChange
  } = useInvestmentForm();

  const [results, setResults] = useState([]);

  const calculateInvestment = () => {
    let investmentValue = userInput.initialInvestment;
    const annualInvestment = userInput.annualInvestment;
    const expectedReturn = userInput.expectedReturn;
    const duration = userInput.duration;

    const annualData = [];

    for (let i = 0; i < duration; i++) {
      const interest = investmentValue * (expectedReturn / 100);

      investmentValue += annualInvestment + interest;

      annualData.push({
        year: i + 1,
        investmentValue: investmentValue,
        interest: interest
      });
    }

    setResults(annualData);
  };

  return (
    <section>
      <h2>Investment Calculator Debugging</h2>

      {error && (
        <p style={{ color: 'red', fontWeight: 'bold' }}>
            {error}
        </p>
        )}

      <div>
        <label>Initial Investment</label>
        <input
          type="number"
          value={userInput.initialInvestment}
          onChange={(e) =>
            handleInputChange('initialInvestment', e.target.value)
          } />
      </div>

      <div>
        <label>Annual Investment</label>
        <input
          type="number"
          value={userInput.annualInvestment}
          onChange={(e) =>
            handleInputChange('annualInvestment', e.target.value)
          } />
      </div>

      <div>
        <label>Expected Return (%)</label>
        <input
          type="number"
          value={userInput.expectedReturn}
          onChange={(e) =>
            handleInputChange('expectedReturn', e.target.value)
          } />
      </div>

      <div>
        <label>Duration (years)</label>
        <input
          type="number"
          value={userInput.duration}
          onChange={(e) =>
            handleInputChange('duration', e.target.value)
          } />
      </div>

      <button type="button" onClick={calculateInvestment}>
        Calculate
      </button>

      {results.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Interest</th>
              <th>Investment Value</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.year}>
                <td>{result.year}</td>
                <td>{result.interest}</td>
                <td>{result.investmentValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default InvestmentCalculatorDebug;