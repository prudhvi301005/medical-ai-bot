import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", (req, res) => {

  try {

    const userMessage = req.body.message || "";

    const lowerMessage =
      userMessage.toLowerCase();

    let aiReply = "";

    // Emergency Detection
    if (
      lowerMessage.includes("chest pain") ||
      lowerMessage.includes("breathing")
    ) {

      aiReply = `
🚨 EMERGENCY WARNING

Please seek immediate medical attention.

🚑 Ambulance Recommended

🏥 Nearby Hospitals:
https://www.google.com/maps/search/nearby+hospitals
      `;

    }

    // Telugu Detection
    else if (
      /[\u0C00-\u0C7F]/.test(userMessage)
    ) {

      aiReply =
        "మీకు విశ్రాంతి అవసరం. ఎక్కువ నీరు తాగండి మరియు లక్షణాలు ఎక్కువైతే డాక్టర్‌ను సంప్రదించండి.";

    }

    // Fever
    else if (
      lowerMessage.includes("fever")
    ) {

      aiReply =
        "You may have viral fever. Drink water, take rest, and consult a doctor if symptoms worsen.";

    }

    // Headache
    else if (
      lowerMessage.includes("headache")
    ) {

      aiReply =
        "Headaches can occur due to stress, dehydration, or fever. Rest properly and stay hydrated.";

    }

    // Stomach
    else if (
      lowerMessage.includes("stomach")
    ) {

      aiReply =
        "Stomach pain may happen due to indigestion or acidity. Avoid oily foods and drink water.";

    }

    // Default
    else {

      aiReply =
        "Please consult a healthcare professional for medical advice.";
    }

    res.json({
      reply: aiReply,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      reply: "Backend Error",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});