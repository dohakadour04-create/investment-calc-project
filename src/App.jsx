import { useState } from 'react';
import OutputData from './components/OutputData.jsx';
import Header from './components/Header.jsx'
import './App.css'
import UserInput from './components/UserInput';
import { calculateInvestmentResults, formatter } from './util/investments.js';
import InvestmentCalculatorDebug from './components/InvestmentCalculatorDebug.jsx';


function App() {

  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
});

const [scenarios, setScenarios] = useState([]);

const handleSaveScenario = () => {
  const newScenario = {
    id: Date.now(),
    ...userInput
  };

  setScenarios((prevScenarios) => [
    ...prevScenarios,
    newScenario
  ]);
};

const getScenarioFinalValue = (scenario) => {
  const results = calculateInvestmentResults({
    ...scenario,
    frequency: frequency
  });

  return results[results.length - 1].investmentValue;
};

const handleDeleteScenario = (id) => {
  setScenarios((prevScenarios) =>
    prevScenarios.filter((scenario) => scenario.id !== id)
  );
};

const [currency, setCurrency] = useState('GBP');

const [frequency, setFrequency] = useState('yearly');

const [errors, setErrors] = useState({});

const handleInputChange = (inputIdentifier, newValue) => {

    const value = newValue === '' ? '' : Number(newValue);

    setUserInput((prevUserInput) => ({
        ...prevUserInput,
        [inputIdentifier]: value
    }));

    setErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };

        if (value === '') {
            updatedErrors[inputIdentifier] = 'This field is required.';
        } 
        else if (inputIdentifier === 'duration' && value < 1) {
            updatedErrors[inputIdentifier] = 'Duration must be at least 1 year.';
        } 
        else if (value < 0) {
            updatedErrors[inputIdentifier] = 'Negative values are not allowed.';
        } 
        else {
            delete updatedErrors[inputIdentifier];
        }

        return updatedErrors;
    });
};
  
  return (
    <>
      <Header
          title="Investment Calculator"
          subtitle="Plan your financial future" />

      <UserInput
          userInput={userInput}
          onInputChange={handleInputChange}
          currency={currency}
          onCurrencyChange={setCurrency}
          errors={errors} />

          <button type="button" onClick={handleSaveScenario}>
            Save Investment Scenario
          </button>

          <div className="scenarios">
          <h2>Saved Investment Scenarios</h2>

          {scenarios.map((scenario) => (
            <div key={scenario.id} className="scenario-card">
                <p>Initial Investment: {scenario.initialInvestment}</p>
                <p>Annual Investment: {scenario.annualInvestment}</p>
                <p>Expected Return: {scenario.expectedReturn}%</p>
                <p>
                  Final Investment Value: {
                    formatter(currency).format(getScenarioFinalValue(scenario)) }
                </p>

                <button
                  type="button"
                  onClick={() => handleDeleteScenario(scenario.id)}>
                  Delete Scenario
                </button>
              </div>
            ))}
          </div>

      <OutputData
          inputValue={userInput}
          currency={currency}
          frequency={frequency}
          onFrequencyChange={setFrequency} />

      <InvestmentCalculatorDebug />
    </>
    
  )
}

export default App
