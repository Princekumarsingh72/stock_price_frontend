import React, { useState } from "react";
import {
  LineChart,
  Line,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Brush,
} from "recharts";

const StockChart = () => {
  // Sample data (replace with real API)
  const data = [
    { date: "2020", price: 120 },
    { date: "2021", price: 600 },
    { date: "2022", price: 900 },
    { date: "2023", price: 1100 },
    { date: "2024", price: 1800 },
    { date: "2025", price: 2500 },
    { date: "2025-mid", price: 2000 },
  ];

  const [range, setRange] = useState("max");

  const filterData = () => {
    switch (range) {
      case "1y":
        return data.slice(-1);
      case "2y":
        return data.slice(-2);
      case "5y":
        return data.slice(-5);
      default:
        return data; // max
    }
  };

  return (
    <div style={{ width: "100%", height: 400 }}>
      {/* <h2>NSE Share Price Performance</h2> */}

      {/* Buttons */}
      <div style={{ marginBottom: 10 }}>
        <button onClick={() => setRange("1w")}>1W</button>
        <button onClick={() => setRange("1m")}>1M</button>
        <button onClick={() => setRange("3m")}>3M</button>
        <button onClick={() => setRange("6m")}>6M</button>
        <button onClick={() => setRange("1y")}>1Y</button>
        <button onClick={() => setRange("2y")}>2Y</button>
        <button onClick={() => setRange("5y")}>5Y</button>
        <button onClick={() => setRange("max")}>Max</button>
      </div>

      {/* Chart */}
      <ResponsiveContainer>
        <LineChart data={filterData()}>
          <CartesianGrid stroke="#eee" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#c89626" // gold-like color
            strokeWidth={3}
            dot={false}
          />

          {/* Bottom zoom slider */}
          <Brush dataKey="date" height={20} stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockChart;
