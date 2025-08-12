import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import Pusher from "pusher";

const app = express();
app.use(bodyParser.json());
app.use(cors());

// 🔹 Initialize Pusher with your credentials
const pusher = new Pusher({
  appId: process.env.2035248,
  key: process.env.859e223d0682b2852bfa,
  secret: process.env.9094f9129aa2fb3035b5,
  cluster: process.env.ap2,
  useTLS: true
});

// 🔹 Test route
app.get("/", (req, res) => {
  res.send("LoveBridge Backend is running ❤️");
});

// 🔹 Send Hug endpoint
app.post("/send-hug", async (req, res) => {
  try {
    await pusher.trigger("lovebridge-channel", "hug-event", {
      message: "💖 You got a virtual hug!"
    });
    res.status(200).send({ success: true, message: "Hug sent!" });
  } catch (error) {
    console.error("Error sending hug:", error);
    res.status(500).send({ success: false, error: "Failed to send hug" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
