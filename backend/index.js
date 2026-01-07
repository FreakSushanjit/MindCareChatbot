const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const dialogflow = require("@google-cloud/dialogflow");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔑 Your Google project ID
const projectId = "analog-vault-483604-k8";

// Check if service account file exists
const serviceAccountPath = "./service-account.json";
if (!fs.existsSync(serviceAccountPath)) {
  console.error(`❌ Service account file not found at ${serviceAccountPath}`);
  process.exit(1); // Stop server if missing
}

// Initialize Dialogflow client
const sessionClient = new dialogflow.SessionsClient({
  keyFilename: serviceAccountPath
});

// API endpoint
app.post("/chat", async (req, res) => {
  const message = req.body.message;
  console.log("➡️ Incoming message:", message);

  if (!message || !message.trim()) {
    console.warn("⚠️ Received empty message");
    return res.status(400).json({ reply: "No message sent", intent: "error" });
  }

  const sessionId = uuidv4();
  const sessionPath = sessionClient.projectAgentSessionPath(projectId, sessionId);

  const request = {
    session: sessionPath,
    queryInput: {
      text: {
        text: message,
        languageCode: "en"
      }
    }
  };

  try {
    const responses = await sessionClient.detectIntent(request);
    const result = responses[0].queryResult;

    console.log("✅ Dialogflow response:", result);

    res.json({
      reply: result.fulfillmentText || "I hear you 🤍",
      intent: result.intent ? result.intent.displayName : "none"
    });
  } catch (error) {
    console.error("❌ Dialogflow ERROR:", error);

    if (error.response) {
      console.error("Error details:", error.response.data);
    }

    res.status(500).json({
      reply: "Sorry, I'm having trouble responding right now 🤍",
      intent: "error"
    });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
