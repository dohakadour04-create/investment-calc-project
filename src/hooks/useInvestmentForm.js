import { useState } from 'react';

function useInvestmentForm() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
  });

  const [error, setError] = useState('');

  const handleInputChange = (inputIdentifier, value) => {
  const numericValue = +value;

  if (numericValue < 0) {
    setError('Negative values are not allowed.');
    return;
  }

  setError('');

  setUserInput((prevInput) => ({
    ...prevInput,
    [inputIdentifier]: numericValue
  }));
};

return {
  userInput,
  error,
  handleInputChange
};

}

export default useInvestmentForm;