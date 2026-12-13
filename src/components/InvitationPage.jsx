
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, MessageCircle } from "lucide-react";
import "./InvitationPage.css";
import Countdown from "./Countdown";

function InvitationPage({ isOpen }) {
  const [language, setLanguage] = useState("en");

  const whatsappNumber = "94759075963";

  const mapsLink =
    "https://www.google.com/maps/search/?api=1&query=Kenrish+Hotel+Beach+Road+Pothupitiya+Waskaduwa";

  const rsvpMessage = encodeURIComponent(
    language === "en"
      ? "Hello! I would like to confirm my attendance for Goshitha & Shasikala's wedding celebration on 29 January 2027 at 6:00 PM."
      : "ආයුබෝවන්! 2027 ජනවාරි 29 වන දින සවස 6.00ට පැවැත්වෙන ගෝෂිත සහ ශෂිකලාගේ විවාහ උත්සවයට මගේ පැමිණීම තහවුරු කිරීමට කැමතියි."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${rsvpMessage}`;

  const text = {
    en: {
      label: "YOU ARE CORDIALLY INVITED",
      title: "Wedding Celebration",
      message:
        "Together with our families, we warmly invite you to join us in celebrating the second day of our wedding.",
      day: "FRIDAY",
      venueLabel: "THE CELEBRATION VENUE",
      location: "VIEW LOCATION",
      confirm: "CONFIRM ATTENDANCE",
      footer: "Your presence will make our celebration special.",
    },
    si: {
      label: "ඔබට ගෞරවයෙන් ආරාධනා කරමු",
      title: "විවාහ මංගල්‍ය උත්සවය",
      message:
        "අපගේ පවුලේ සියලු දෙනා සමඟ එක්ව අපගේ විවාහ මංගල්‍යයේ දෙවන දින උත්සවය සැමරීමට ඔබට ගෞරවයෙන් ආරාධනා කරමු.",
      day: "සිකුරාදා",
      venueLabel: "උත්සවය පැවැත්වෙන ස්ථානය",
      location: "ස්ථානය බලන්න",
      confirm: "පැමිණීම තහවුරු කරන්න",
      footer: "ඔබගේ පැමිණීම අපගේ උත්සවය තවත් සුන්දර කරනු ඇත.",
    },
  };

  const content = text[language];

  return (
    <motion.div
      className="invitation-card"
lang={language === "si" ? "si" : "en"}
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={{
        opacity: isOpen ? 1 : 0,
        scale: isOpen ? 1 : 0.8,
        y: isOpen ? 0 : 30,
      }}
      transition={{ duration: 1.5, delay: isOpen ? 0.8 : 0 }}
    >
      <div className="invitation-border">
        <span className="invitation-flower">✿</span>

        {/* Language Switcher */}
        <div className="language-switcher">
          <button
            type="button"
            className={language === "si" ? "active" : ""}
            onClick={() => setLanguage("si")}
            aria-pressed={language === "si"}
          >
            සිංහල
          </button>

          <button
            type="button"
            className={language === "en" ? "active" : ""}
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
          >
            English
          </button>
        </div>

        <p className="invitation-label">{content.label}</p>

        <h1>{content.title}</h1>

        <p className="invitation-message">{content.message}</p>

        <div className="couple-names">
          <h2>Goshitha</h2>
          <span>&</span>
          <h2>Shasikala</h2>
        </div>

        <div className="invitation-divider">
          <span>✦</span>
        </div>

        <div className="event-details">
          <h3>{content.day}</h3>
          <h2>29 January 2027</h2>
          <p>6:00 PM onwards</p>
        </div>

        <Countdown language={language} />

        <div className="venue-details">
          <h3>{content.venueLabel}</h3>
          <h2>Kenrish Hotel</h2>
          <p>Beach Road, Pothupitiya</p>
          <p>Waskaduwa, Sri Lanka</p>

          <div className="invitation-actions">
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="invitation-action map-button"
            >
              <MapPin size={18} />
              {content.location}
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="invitation-action whatsapp-button"
            >
              <MessageCircle size={18} />
              {content.confirm}
            </a>
          </div>
        </div>

        <p className="invitation-footer">{content.footer}</p>

        <span className="invitation-flower bottom-flower">✿</span>
      </div>
    </motion.div>
  );
}

export default InvitationPage;
