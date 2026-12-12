
import { useEffect, useState } from "react";
import "./Countdown.css";

const weddingDate = new Date("2027-01-29T18:00:00+05:30").getTime();

function Countdown({ language = "en" }) {
  const calculateTime = () => {
    const difference = weddingDate - Date.now();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const labels = {
    en: {
      heading: "COUNTING EVERY MOMENT",
      title: "Until We Celebrate",
      days: "DAYS",
      hours: "HOURS",
      minutes: "MINUTES",
      seconds: "SECONDS",
    },
    si: {
      heading: "සතුටු මොහොත එනතුරු",
      title: "අපේ උත්සවයට ඉතිරි කාලය",
      days: "දින",
      hours: "පැය",
      minutes: "මිනිත්තු",
      seconds: "තත්පර",
    },
  };

  const content = labels[language] || labels.en;

  const items = [
    { label: content.days, value: time.days },
    { label: content.hours, value: time.hours },
    { label: content.minutes, value: time.minutes },
    { label: content.seconds, value: time.seconds },
  ];

  return (
    <div className="countdown-section">
      <p className="countdown-heading">{content.heading}</p>

      <h2>{content.title}</h2>

      <div className="countdown-grid">
        {items.map((item) => (
          <div className="countdown-item" key={item.label}>
            <div className="countdown-number">
              {String(item.value).padStart(2, "0")}
            </div>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Countdown;
