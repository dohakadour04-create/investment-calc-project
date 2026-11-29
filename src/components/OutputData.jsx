import { calculateInvestmentResults, formatter } from '../util/investments.js';
import InvestmentChart from './InvestmentChart.jsx';

function OutputData({ inputValue, currency, frequency, onFrequencyChange }) {
    
    const resultData = calculateInvestmentResults({
        initialInvestment: +inputValue.initialInvestment,
        annualInvestment: +inputValue.annualInvestment,
        expectedReturn: +inputValue.expectedReturn,
        duration: +inputValue.duration,
        frequency: frequency
    });

    const isInputValid =
    inputValue.initialInvestment > 0 &&
    inputValue.annualInvestment >= 0 &&
    inputValue.expectedReturn >= 0 &&
    inputValue.duration > 0;

    if (!isInputValid) {
    return <p>Please enter valid investment values.</p>;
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

        <table>
            <thead>
                <tr>
                    <th>Year</th>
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
                        <td>{yearData.year}</td>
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