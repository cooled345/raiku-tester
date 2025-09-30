import { useState, useEffect } from "react";

const SLOT_COUNT = 10;
const MAX_TX_PER_SLOT = 3;
const SLOT_INTERVAL_MS = 1000;

function App() {
  const [slots, setSlots] = useState(Array(SLOT_COUNT).fill([]));
  const [aotCount, setAotCount] = useState(0);
  const [jitCount, setJitCount] = useState(0);
  const [rejectedCount, setRejectedCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlots((prev) => {
        const shifted = prev.slice(1);
        shifted.push([]);
        return shifted;
      });
    }, SLOT_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  const sendAoT = () => {
    setSlots((prev) => {
      const target = 2; // two slots ahead
      const updated = [...prev];
      if (updated[target].length < MAX_TX_PER_SLOT) {
        updated[target] = [...updated[target], "AoT"];
        setAotCount((c) => c + 1);
      } else {
        setRejectedCount((c) => c + 1);
      }
      return updated;
    });
  };

  const sendJiT = () => {
    setSlots((prev) => {
      const target = 0; // current slot
      const updated = [...prev];
      if (updated[target].length < MAX_TX_PER_SLOT) {
        updated[target] = [...updated[target], "JiT"];
        setJitCount((c) => c + 1);
      } else {
        setRejectedCount((c) => c + 1);
      }
      return updated;
    });
  };

  return (
    <div className="container">
      <h1>Raiku Simulator</h1>
      <div className="slots">
        {slots.map((txs, i) => (
          <div key={i} className="slot">
            <div>Slot {i}</div>
            <div>{txs.join(", ") || "-"}</div>
          </div>
        ))}
      </div>
      <div className="controls">
        <button onClick={sendAoT}>Send AoT TX</button>
        <button onClick={sendJiT}>Send JiT TX</button>
      </div>
      <div className="metrics">
        <div>AoT Sent: {aotCount}</div>
        <div>JiT Sent: {jitCount}</div>
        <div>Rejected: {rejectedCount}</div>
      </div>
    </div>
  );
}

export default App;
