import React, { useState } from 'react';

function Settings() {
  const [cpuThreshold, setCpuThreshold] = useState(75);
  const [memoryThreshold, setMemoryThreshold] = useState(80);

  const handleSave = () => {
    alert(`Saved CPU: ${cpuThreshold}%, Memory: ${memoryThreshold}%`);
    // You can store this in localStorage or send to backend
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Alert Threshold Settings</h2>
      <div>
        <label>CPU Threshold (%)</label>
        <input type="number" value={cpuThreshold} onChange={(e) => setCpuThreshold(e.target.value)} />
      </div>
      <div>
        <label>Memory Threshold (%)</label>
        <input type="number" value={memoryThreshold} onChange={(e) => setMemoryThreshold(e.target.value)} />
      </div>
      <button onClick={handleSave}>Save Settings</button>
    </div>
  );
}

export default Settings;
