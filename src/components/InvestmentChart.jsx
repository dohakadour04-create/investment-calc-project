import { Line } from 'react-chartjs-2';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { color } from 'chart.js/helpers';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

function InvestmentChart({ resultData }) {

    const chartData = {
    labels: resultData.map((periodData) => periodData.period),
    datasets: [
        {
            label: 'Investment Value',
            data: resultData.map((yearData) => yearData.investmentValue),
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.3
        }
    ]
};

    return (
        <div>
            <h2>Investment Growth Over Time</h2>
            <Line data={chartData} />
        </div>
    );
}

export default InvestmentChart;