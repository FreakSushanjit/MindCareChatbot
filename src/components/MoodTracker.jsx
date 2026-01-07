import { useState } from "react";

const MoodTracker = () => {
  const [mood, setMood] = useState("");

  return (
    <section className="mood">
      <h2>📊 Daily Mood Check</h2>

      <div className="mood-options">
        {["😄", "🙂", "😐", "😟", "😞"].map((m) => (
          <button key={m} onClick={() => setMood(m)}>
            {m}
          </button>
        ))}
      </div>

      {mood && <p>Your mood today: {mood}</p>}
    </section>
  );
};

export default MoodTracker;
