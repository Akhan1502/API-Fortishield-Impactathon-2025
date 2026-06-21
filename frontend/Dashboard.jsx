import React, { useEffect, useState } from "react";
import { Chart } from "react-chartjs-2";

import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from "chart.js";
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

useEffect(() => {
  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "ayan", password: "mypassword" }),
  })
    .then((res) => res.json())
    .then((data) => console.log("Login Response:", data))
    .catch((err) => console.error("Login Error:", err));
}, []);

export default function Dashboard() {
  const [apiLogs, setApiLogs] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "API_TRAFFIC") {
        setApiLogs((prev) => [data.log, ...prev]);
      }
    };

    return () => ws.close();
  }, []);

  return (
    <div>
      <h1>API FortiShield Dashboard</h1>

      {/* API Traffic Graph */}
      <h2>API Traffic</h2>
      <Chart
        type="line"
        data={{
          labels: apiLogs.map((log) => log.timestamp),
          datasets: [
            {
              label: "API Requests",
              data: apiLogs.map(() => 1),
              backgroundColor: "blue",
            },
          ],
        }}
      />
    </div>
  );
}