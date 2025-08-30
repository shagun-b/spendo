import React, { useState, useEffect } from "react";
import { Line, Pie } from "react-chartjs-2";
import axios from "axios";
import { Chart as ChartJS } from "chart.js/auto";
import { useNavigate } from "react-router-dom";

const Data = () => {
    // State to hold the pie chart and expense line chart data
    const [pieChartDatas, setPieChartDatas] = useState(null);
    const [expenseChartData, setExpenseChartData] = useState(null);
    const [dailyExpenses, setDailyExpenses] = useState(null);
    const navigate = useNavigate();

    // useEffect hook to fetch data on component mount
    useEffect(() => {
        const fetchChartData = async () => {
            try {
                const res = await axios.get("http://localhost:8000/api/v1/user/getchart", {
                    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
                });

                const { expense,dailyCategoryBreakdown } = res.data;
                console.log(dailyCategoryBreakdown)
                // --- Process Line Chart Data ---
                if (expense.length > 0) {
                    const edates = expense.map((item) => item.date);
                    const eamounts = expense.map((item) => item.amount);

                    setExpenseChartData({
                        labels: edates,
                        datasets: [
                            {
                                label: "Expense",
                                data: eamounts,
                                borderColor: "red",
                                backgroundColor: "rgba(255, 0, 0, 0.3)",
                                tension: 0.3,
                                pointRadius: 5,
                                pointHoverRadius: 8,
                            },
                        ],
                    });

                    // --- Process Pie Chart Data ---
                    const expenseByCategory = expense.reduce((acc, item) => {
                        const category = item.category || "Uncategorized";
                        acc[category] = (acc[category] || 0) + item.amount;
                        return acc;
                    }, {});

                    setPieChartDatas({
                        labels: Object.keys(expenseByCategory),
                        datasets: [
                            {
                                label: "Expenses by Category",
                                data: Object.values(expenseByCategory),
                                backgroundColor: [
                                    '#FF6384',
                                    '#36A2EB',
                                    '#FFCE56',
                                    '#4BC0C0',
                                    '#9966FF',
                                    '#FF9F40'
                                ],
                                hoverOffset: 4,
                            },
                        ],
                    });
                }
                if (dailyCategoryBreakdown.length > 0) {
                    const dailyData = dailyCategoryBreakdown.reduce((acc, item) => {
                        const date = item.date; // Use the formatted date from the breakdown array
                        if (!acc[date]) {
                            acc[date] = { total: 0, categories: {} };
                        }
                        acc[date].total += item.amount;
                        acc[date].categories[item.category] = (acc[date].categories[item.category] || 0) + item.amount;
                        return acc;
                    }, {});

                    setDailyExpenses(dailyData);
                }

            } catch (err) {
                console.log(err.message);
            }
        };
        fetchChartData();
    }, []);

    // Options for the Expense Line Chart
    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
            },
            title: {
                display: true,

            },
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Date",
                },
                ticks: {
                    // This callback function controls which labels are displayed
                    callback: function (val, index, ticks) {
                        const total = ticks.length;
                        // Only show labels for the start, end, and two middle points
                        if (
                            index === 0 || // Start date
                            index === total - 1 || // End date
                            index === Math.floor(total / 3) || // First middle point
                            index === Math.floor((2 * total) / 3) // Second middle point
                        ) {
                            return this.getLabelForValue(val);
                        }
                        // Return an empty string for all other labels
                        return "";
                    },
                },
                grid: {
                    // Removes vertical grid lines
                    drawOnChartArea: false,
                },

            },

            y: {
                title: {
                    display: true,

                },
                beginAtZero: true,
            },
        },

    };

    // Options for the Expense Pie Chart
    const pieOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                callbacks: {
                    label: function (tooltipItem) {
                        const total = tooltipItem.dataset.data.reduce((sum, value) => sum + value, 0);
                        const currentValue = tooltipItem.raw;
                        const percentage = ((currentValue / total) * 100).toFixed(2);
                        return `${tooltipItem.label}: ${currentValue} (${percentage}%)`;
                    },
                },
            },
            title: {
                display: true,
            },
        },
    };

    return (
        <div className='w-11/12 min-h-128 bg-white mx-10 md:mx-30 mt-24 mb-12 p-3 rounded-2xl'>
            <div className="flex justify-between">
                <h3 className='text-4xl font-poppins font-bold mt-3 '>Dashboard</h3>

            </div>
            {/* <h4 className="text-2xl font-poppins font-semibold">Expenses by Category</h4> */}
            <div className="flex w-full">
                <div className="flex-1">
                    {pieChartDatas && pieChartDatas.labels && pieChartDatas.labels.length > 0 ? (
                        <Pie data={pieChartDatas} options={pieOptions} className="" />
                    ) : (
                        <p className="text-gray-500 mt-5 text-center">No expense data available to create a pie chart.</p>
                    )}</div>
                <div className="flex-1 mt-10 ">
                    {expenseChartData ? (
                        <Line data={expenseChartData} options={chartOptions} className="h-96" />
                    ) : (
                        <p className="text-gray-500 mt-5 text-center">Loading expense chart...</p>
                    )}</div>
            </div>


           <div className="daily-expenses-section mt-12">
                <h4 className="text-2xl font-poppins font-bold mb-6 text-center">Daily Expense Breakdown</h4>
                <div className="space-y-6">
                    {dailyExpenses ? (
                        Object.entries(dailyExpenses).map(([date, data]) => (
                            <div key={date} className="bg-gray-50 p-6 rounded-xl shadow-sm">
                                <div className="flex justify-between items-center mb-3">
                                    <h5 className="text-xl font-semibold text-gray-800">{date}</h5>
                                    <span className="text-lg font-bold text-gray-900">{data.total.toFixed(2)}</span>
                                </div>
                                <div className="space-y-2">
                                    {Object.entries(data.categories).map(([category, amount]) => (
                                        <div key={category} className="flex justify-between items-center text-gray-700">
                                            <span className="text-base">{category}</span>
                                            <span className="text-base">{amount.toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-center">No daily expense data available.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Data;
