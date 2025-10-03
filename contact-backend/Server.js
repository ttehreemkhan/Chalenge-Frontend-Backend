import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://ttehreemkhan14_db_user:H4tS7jHOcD2bfe5j@mobileapp.wabjawx.mongodb.net/?retryWrites=true&w=majority&appName=MobileApp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

// Schema
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const Contact = mongoose.model("Contact", contactSchema);

// POST API for form
app.post("/api/contact", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Contact saved successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
