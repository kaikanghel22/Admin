import { useEffect, useState } from "react";

export default function Home() {
  const [devices, setDevices] = useState({});

  async function loadDevices() {
    const res = await fetch("/api/devices");
    const data = await res.json();
    setDevices(data);
  }

  async function setState(id, state) {
    await fetch(`/api/setState?id=${id}&state=${state}`);
    loadDevices();
  }

  useEffect(() => {
    loadDevices();
    const interval = setInterval(loadDevices, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Flashlight Admin Panel</h1>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}>
        <thead>
          <tr style={{ background: "#333", color: "white" }}>
            <th style={{ padding: 10, border: "1px solid #ddd" }}>Device ID</th>
            <th style={{ padding: 10, border: "1px solid #ddd" }}>Current State</th>
            <th style={{ padding: 10, border: "1px solid #ddd" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(devices).map((id) => (
            <tr key={id}>
              <td style={{ padding: 10, border: "1px solid #ddd" }}>{id}</td>
              <td style={{ padding: 10, border: "1px solid #ddd" }}>{devices[id]}</td>
              <td style={{ padding: 10, border: "1px solid #ddd" }}>
                <button
                  style={{ background: "green", color: "white", marginRight: 5 }}
                  onClick={() => setState(id, "on")}
                >
                  ON
                </button>
                <button
                  style={{ background: "red", color: "white" }}
                  onClick={() => setState(id, "off")}
                >
                  OFF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}