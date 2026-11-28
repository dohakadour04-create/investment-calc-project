import { calculateInvestmentResults } from '../util/investments.js';
import InvestmentChart from './InvestmentChart.jsx';

function OutputData({ inputValue }) {

    const resultData = calculateInvestmentResults({
        initialInvestment: +inputValue.initialInvestment,
        annualInvestment: +inputValue.annualInvestment,
        expectedReturn: +inputValue.expectedReturn,
        duration: +inputValue.duration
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

    return (
    <>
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
                        <td>{yearData.investmentValue.toFixed(2)}</td>
                        <td>{yearData.interest.toFixed(2)}</td>
                        <td>{yearData.totalInterest.toFixed(2)}</td>
                        <td>{yearData.investedCapital.toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>
        </table>

        <InvestmentChart resultData={resultData} />
    </>
);
}

export default OutputData;