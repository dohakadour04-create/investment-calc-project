import { calculateInvestmentResults, formatter } from '../util/investments.js';
import InvestmentChart from './InvestmentChart.jsx';
import { generatePDF } from '../util/generatereport.js';
import { useMemo, useState, useEffect } from 'react';

function OutputData({ inputValue, currency, frequency, onFrequencyChange }) {
    const [isLoading, setIsLoading] = useState(false);
    
    const resultData = useMemo(() => {
    return calculateInvestmentResults({
        initialInvestment: +inputValue.initialInvestment,
        annualInvestment: +inputValue.annualInvestment,
        expectedReturn: +inputValue.expectedReturn,
        duration: +inputValue.duration,
        frequency: frequency
    });
}, [
    inputValue.initialInvestment,
    inputValue.annualInvestment,
    inputValue.expectedReturn,
    inputValue.duration,
    frequency
]);

useEffect(() => {
    setIsLoading(true);

    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
}, [
    inputValue.initialInvestment,
    inputValue.annualInvestment,
    inputValue.expectedReturn,
    inputValue.duration,
    frequency
]);

    const isInputValid =
    inputValue.initialInvestment > 0 &&
    inputValue.annualInvestment >= 0 &&
    inputValue.expectedReturn >= 0 &&
    inputValue.duration >= 1;

    if (!isInputValid) {
    return <p>Please enter valid investment values.</p>;
}

if (isLoading) {
    return <p className="loading-message">Calculating investment results...</p>;
}

const highestInterest = Math.max(
    ...resultData.map((yearData) => yearData.interest)
);

const currencyFormatter = formatter(currency);

const finalYear = resultData[resultData.length - 1];

const totalInvested = finalYear.investedCapital;

const totalInterestEarned = finalYear.totalInterest;

const finalInvestmentValue = finalYear.investmentValue;

    return (
    <>

    <div className="frequency-selector">
        <label htmlFor="frequency">View results:</label>

        <select
            id="frequency"
            value={frequency}
            onChange={(e) => onFrequencyChange(e.target.value)} >
            <option value="yearly">Yearly</option>
            <option value="monthly">Monthly</option>
        </select>
    </div>

    <div className="summary">
        <h2>Investment Summary</h2>
        
        <p>Total Invested: {currencyFormatter.format(totalInvested)}</p>
        <p>Total Interest Earned: {currencyFormatter.format(totalInterestEarned)}</p>
        <p>Final Investment Value: {currencyFormatter.format(finalInvestmentValue)}</p>
    </div>

    <button
        type="button"
        onClick={() => generatePDF({
            ...inputValue,
            results: resultData
        })} >
        Download PDF Report
    </button>

        <table>
            <thead>
                <tr>
                    <th>Period</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>

            <tbody>
                {resultData.map((yearData) => (
                    <tr
                        key={yearData.year}
                        style={{
                            backgroundColor: yearData.interest === highestInterest
                                ? '#d4edda'
                                : 'transparent'
                        }}>
                        <td>{yearData.period}</td>
                        <td>{currencyFormatter.format(yearData.investmentValue)}</td>
                        <td>{currencyFormatter.format(yearData.interest)}</td>
                        <td>{currencyFormatter.format(yearData.totalInterest)}</td>
                        <td>{currencyFormatter.format(yearData.investedCapital)}</td>
                    </tr>
                ))}
            </tbody>
        </table>

        <InvestmentChart resultData={resultData} />
    </>
);
}

export default OutputData;