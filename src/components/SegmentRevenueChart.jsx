import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const SegmentRevenueChart = () => {
  const data = {
    labels: ["Trading", "Clearing", "Others"],
    datasets: [
      {
        data: [75, 20, 5], // Your revenue values
        backgroundColor: ["#c79a2b", "#1f4f96", "#3cb371"],
        hoverBackgroundColor: ["#d1a540", "#2b5cad", "#4ecf89"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    cutout: "60%", // Creates donut hole
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div style={{ width: "350px", margin: "auto" }}>
      <h2 style={{ textAlign: "center" }}>NSE India<br />Segment Revenue</h2>
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default SegmentRevenueChart;
