const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Feedback = require('./models/Feedback');

dotenv.config(); // Load .env values

const app = express();

app.use(cors());
app.use(express.json()); // To parse JSON request body

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.log("❌ MongoDB error:", err));

// POST route to handle form submission
app.post('/submit-feedback', async (req, res) => {
  try {
    const formData = new Feedback(req.body);
    await formData.save();
    res.status(200).send("✅ Feedback saved to MongoDB");
  } catch (error) {
    res.status(500).send("❌ Error saving feedback: " + error.message);
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
