import React, { useState, useEffect } from "react";
import { Line, Pie } from "react-chartjs-2";
import axios from "axios";
import { Chart as ChartJS } from "chart.js/auto";
import{useNavigate} from"react-router-dom"
const Report = () => {
 
  const [combinedChartDatas, setCombinedChartDatas] = useState(null);
  
  const navigate=useNavigate()
  /**
   * Generates a list of indices to highlight on the chart.
   * This includes specific labeled dates and three random dates between intervals.
   * @param {Array<string>} labels - The array of date labels.
   * @returns {Array<number>} An array of unique indices to highlight.
   */
  const getHighlightIndices = (labels) => {
    const total = labels.length;
    if (total === 0) return [];

    // Get the indices for the four labeled points on the x-axis
    const labeledIndices = [
      0,
      Math.floor(total / 3),
      Math.floor((2 * total) / 3),
      total - 1,
    ];

    const highlightIndices = new Set(labeledIndices);

    // Function to get a specified number of random indices within a given range
    const getRandomIndicesInRange = (start, end, count) => {
      const indicesInRange = [];
      for (let i = start + 1; i < end; i++) {
        indicesInRange.push(i);
      }

      // If the range has fewer than 'count' non-specific dates, just return all of them
      if (indicesInRange.length <= count) {
        return indicesInRange;
      }

      // Randomly select 'count' indices from the non-specific ones
      const shuffled = indicesInRange.sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count);
    };

    // Add three random indices between each labeled interval
    const indicesBetweenIntervals = [
      ...getRandomIndicesInRange(labeledIndices[0], labeledIndices[1], 3),
      ...getRandomIndicesInRange(labeledIndices[1], labeledIndices[2], 3),
      ...getRandomIndicesInRange(labeledIndices[2], labeledIndices[3], 3),
    ];
    
    // Combine all the highlighted indices
    const allHighlightedIndices = [...highlightIndices, ...indicesBetweenIntervals];

    return Array.from(new Set(allHighlightedIndices));
  };

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/user/getchart", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });

        const { income, expense } = res.data;
        const edates = expense.map((item) => item.date);
        const idates = income.map((item) => item.date);
      
        const allDates = [...new Set([...edates, ...idates])].sort((a, b) => new Date(a) - new Date(b));
        const combinedExpenseData = allDates.map(date => {
          const expenseItem = expense.find(item => item.date === date);
          return expenseItem ? expenseItem.amount : 0;
        });
        const combinedIncomeData = allDates.map(date => {
          const incomeItem = income.find(item => item.date === date);
          return incomeItem ? incomeItem.amount : 0;
        });
        const combinedHighlightIndices = getHighlightIndices(allDates);

        setCombinedChartDatas({
          labels: allDates,
          datasets: [
            {
              label: "Expense",
              data: combinedExpenseData,
              borderColor: "red",
              backgroundColor: "rgba(255, 0, 0, 0.3)",
              tension: 0.3,
              pointRadius: combinedExpenseData.map((_, i) => combinedHighlightIndices.includes(i) ? 8 : 0),
            },
            {
              label: "Income",
              data: combinedIncomeData,
              borderColor: "blue",
              backgroundColor: "rgba(0, 0, 255, 0.3)",
              tension: 0.3,
              pointRadius: combinedIncomeData.map((_, i) => combinedHighlightIndices.includes(i) ? 8 : 0),
            },
          ],
        });
      }
      catch (err) {
        console.log(err.message)
      }
    }
    fetchChartData()
  }, [])

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true },
    },
    scales: {
      x: {
        ticks: {
          callback: function (val, index, ticks) {
            const total = ticks.length;
            // Only show 4 labels: start, 1/3, 2/3, end
            if (
              index === 0 ||
              index === total - 1 ||
              index === Math.floor(total / 3) ||
              index === Math.floor((2 * total) / 3)
            ) {
              return this.getLabelForValue(val);
            }
            return "";
          },
        },
        grid: {
          // Removes vertical grid lines
          drawOnChartArea: false,
        },
      },
      y: {
        beginAtZero: true,
      },
    },
  };
  
  return (
    <div className='w-full min-h-128 mx-10 md:mx-28 mt-24 mb-12  '>
    <div className="flex justify-between items-center opacity-60 bg-purple-800 text-white py-7 rounded-2xl px-5 mb-4">
      <h3 className='text-4xl font-poppins font-bold mb-1'>Dashboard</h3>
      <button className=' text-white rounded-xl hover:bg-gray-100 hover:text-black cursor-pointer h-6 px-2' onClick={() => navigate('/data')}>See Details</button>  
    </div>
    <div className=" bg-white rounded-2xl p-3 mt-8">
      {combinedChartDatas ? (
        <Line data={combinedChartDatas} options={{...chartOptions, plugins: { ...chartOptions.plugins, title: { display: true, }}}} className="mt-4" />
      ) : (
        <p className="text-gray-500 mt-5">Loading chart...</p>
      )}
    </div>
      
    </div>
  )
}

export default Report