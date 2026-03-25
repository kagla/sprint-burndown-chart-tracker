import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function BurndownChart({ idealLine, actualLine }) {
    const labels = idealLine.map((point) => point.date);

    const actualDataMap = {};
    actualLine.forEach((point) => {
        actualDataMap[point.date] = point.remaining;
    });

    const data = {
        labels,
        datasets: [
            {
                label: 'Ideal Burndown',
                data: idealLine.map((point) => point.remaining),
                borderColor: 'rgba(59, 130, 246, 1)',
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderDash: [5, 5],
                pointRadius: 3,
                tension: 0,
            },
            {
                label: 'Actual Burndown',
                data: labels.map((date) =>
                    actualDataMap[date] !== undefined ? actualDataMap[date] : null
                ),
                borderColor: 'rgba(239, 68, 68, 1)',
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                pointRadius: 5,
                pointBackgroundColor: 'rgba(239, 68, 68, 1)',
                spanGaps: true,
                tension: 0.1,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Sprint Burndown Chart',
                font: { size: 16 },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Remaining Story Points',
                },
            },
            x: {
                title: {
                    display: true,
                    text: 'Date',
                },
            },
        },
    };

    return (
        <div className="h-80">
            <Line data={data} options={options} />
        </div>
    );
}
