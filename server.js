// server.js
import express from "express";
import cors from "cors";
import Pusher from "pusher";

const app = express();
app.use(cors());
app.use(express.json());

// Setup Pusher with your credentials
const pusher = new Pusher({
  appId: "2035248",
  key: "859e223d0682b2852bfa",
  secret: "9094f9129aa2fb3035b5",
  cluster: "ap2",
  useTLS: true
});

// Endpoint to send a hug
app.post("/send-hug", async (req, res) => {
  try {
    await pusher.trigger("virtual-hugs", "new-hug", {});
    res.json({ success: true, message: "Hug sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
