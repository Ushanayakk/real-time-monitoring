// import React, { useEffect, useState } from 'react';
// import io from 'socket.io-client';
// import { Line } from 'react-chartjs-2';
// import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// const socket = io('http://localhost:5000');

// function Dashboard() {
//   const [cpu, setCpu] = useState(0);
//   const [memory, setMemory] = useState(0);
//   const [metrics, setMetrics] = useState([]);

//   useEffect(() => {
//     socket.on('systemMetrics', (data) => {
//       setCpu(data.cpu);
//       setMemory(data.memory);
//       setMetrics((prev) => [data, ...prev.slice(0, 4)]); // Keep the last 5 entries
//     });

//     return () => socket.off('systemMetrics');
//   }, []);

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Real-time System Metrics</h2>
//       <div style={{ display: 'flex', gap: '40px' }}>
//       <div style={{ display: 'flex', gap: '40px' }}>
//       <div style={{ display: 'flex', gap: '40px' }}>

//         <button style={{ backgroundColor: 'hotpink', padding: '10px' }}>
//           CPU Usage: {cpu}%
//         </button>
//         <button style={{ backgroundColor: 'skyblue', padding: '10px' }}>
//           Memory Usage: {memory}%<mrquee></mrquee>
//         </button><mrquee></mrquee></div></div>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <mrquee></mrquee>
//         <div style={{ padding: '20px' }}></div>
// <div style={{ display: 'flex', gap: '40px' }}>
// <div style={{ display: 'flex', gap: '40px' }}>
// <div style={{ display: 'flex', gap: '40px' }}><mrquee></mrquee>

//         <mrquee></mrquee><button style={{ backgroundColor: 'orange', padding: '10px' }}>
//           CPU Usage: {cpu}%
//         </button>
//         <button style={{ backgroundColor: 'green', padding: '10px' }}>
//           Memory Usage: {memory}%
//         </button></div></div></div>
//       </div>
//       <h3 style={{ marginTop: '30px' }}>Recent Metrics</h3>
//       <table border="1" cellPadding="10">
//         <thead>
//           <tr>
//             <th>Time</th>
//             <th>CPU</th>
//             <th>Memory</th>
//           </tr>
//         </thead>
//         <tbody>
//           {metrics.map((m, idx) => (
//             <tr key={idx}>
//               <td>{m.time}</td>
//               <td>{m.cpu}%</td>
//               <td>{m.memory}%</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Line chart for real-time data */}
//       <h3 style={{ marginTop: '30px' }}>Real-Time Usage Graph</h3>
//       <Line
//         data={{
//           labels: metrics.map(m => m.time).reverse(),
//           datasets: [
//             {
//               label: 'CPU Usage (%)',
//               data: metrics.map(m => m.cpu).reverse(),
//               borderColor: 'red',
//               fill: false,
//             },
//             {
//               label: 'Memory Usage (%)',
//               data: metrics.map(m => m.memory).reverse(),
//               borderColor: 'blue',
//               fill: false,
//             },
//             {
//               label: 'Memory Usage (%)',
//               data: metrics.map(m => m.memory).reverse(),
//               borderColor: 'green',
//               fill: false,
//             },
//             {
//               label: 'CPU Usage (%)',
//               data: metrics.map(m => m.memory).reverse(),
//               borderColor: 'orange',
//               fill: false,
//             },
//           ],
//         }}
//         options={{
//           responsive: true,
//           plugins: {
//             legend: { position: 'top' },
//             title: { display: true, text: 'Live System Usage' },
//           },
//         }}
//       />
//     </div>
//   );
// }

// export default Dashboard;


import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Socket connection
const socket = io("http://localhost:5000");

function Dashboard() {
  const [cpu, setCpu] = useState(0);
  const [memory, setMemory] = useState(0);
  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    socket.on("systemMetrics", (data) => {
      setCpu(data.cpu);
      setMemory(data.memory);

      // Keep only last 5 records
      setMetrics((prev) => [data, ...prev].slice(0, 5));
    });

    return () => socket.off("systemMetrics");
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Real-Time System Metrics</h2>

      {/* Current Usage */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <button style={{ backgroundColor: "hotpink", padding: "10px" }}>
          CPU Usage: {cpu}%
        </button>

        <button style={{ backgroundColor: "skyblue", padding: "10px" }}>
          Memory Usage: {memory}%
        </button>
      </div>

      {/* Recent Metrics Table */}
      <h3>Recent Metrics</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Time</th>
            <th>CPU (%)</th>
            <th>Memory (%)</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m, index) => (
            <tr key={index}>
              <td>{m.time}</td>
              <td>{m.cpu}</td>
              <td>{m.memory}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Line Chart */}
      <h3 style={{ marginTop: "30px" }}>Real-Time Usage Graph</h3>
      <Line
        data={{
          labels: metrics.map((m) => m.time).reverse(),
          datasets: [
            {
              label: "CPU Usage (%)",
              data: metrics.map((m) => m.cpu).reverse(),
              borderColor: "red",
              fill: false,
            },
            {
              label: "Memory Usage (%)",
              data: metrics.map((m) => m.memory).reverse(),
              borderColor: "blue",
              fill: false,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { position: "top" },
            title: {
              display: true,
              text: "Live System Usage",
            },
          },
        }}
      />
    </div>
  );
}

export default Dashboard;
