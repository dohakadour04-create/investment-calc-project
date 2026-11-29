import { useState } from 'react';
import OutputData from './components/OutputData.jsx';
import Header from './components/Header.jsx'
import './App.css'
import UserInput from './components/UserInput';


function App() {

  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
});

const [currency, setCurrency] = useState('GBP');

const [frequency, setFrequency] = useState('yearly');

const handleInputChange = (inputIdentifier, newValue) => {
    setUserInput((prevUserInput) => ({
        ...prevUserInput,
        [inputIdentifier]: newValue
    }));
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
          onCurrencyChange={setCurrency} />

      <OutputData
          inputValue={userInput}
          currency={currency}
          frequency={frequency}
          onFrequencyChange={setFrequency} />
    </>
    
  )
}

export default App
