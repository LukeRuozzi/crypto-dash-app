import React, {useEffect, useState} from 'react';

import {
    CategoryScale,
    Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, TimeScale, Tooltip
} from 'chart.js';

import 'chartjs-adapter-date-fns';
import {Line} from "react-chartjs-2";

const API_URL = import.meta.env.VITE_COIN_API_URL;

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    TimeScale
);

const CoinChart = ({coinId}) => {

    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPrices = async () => {
            try {
                const resp = await fetch(`${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`);
                const data = await resp.json();

                const prices = data.prices.map(price => ({
                    x: price[0],
                    y: price[1],
                }));

                console.log(prices)

                setChartData({
                    datasets: [{
                        label: 'Price (USD)',
                        data: prices,
                        fill: true,
                        borderColor: '#007bff',
                        backgroundColor: 'rgba(0,123,255,0.1)',
                        pointRadius: 0,
                        tension: 0.3
                    }]
                })
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false);
            }
        }

        fetchPrices();
    }, [coinId]);

    if (loading) {
        return (
            <p>loading chart...</p>
        )
    }

    return (
        <div style={{marginTop: '30px'}}>
            <Line
                data={chartData}
                options={{
                    responsive: true,
                    plugins: {
                        legend: {display: false},
                        tooltip: {mode: 'index', intersect: false}
                    },
                    scales: {
                        x: {
                            type: 'time',
                            time: {
                                unit: 'day'
                            },
                            ticks: {
                                autoSkip: true,
                                maxTicksLimit: 7
                            }
                        },
                        y: {
                            ticks: {
                                callback: (value) => `$${value.toLocaleString()}`
                            }
                        }
                    }
                }}
            />
        </div>
    );
};

export default CoinChart;