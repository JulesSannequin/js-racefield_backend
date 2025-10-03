import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
  nom: String,
  email: String,
  typeVoiture: String,
  anneeMin: Number,
  anneeMax: Number,
  kmMin: Number,
  kmMax: Number,
  prixMin: Number,
  prixMax: Number,
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ["pending", "done"], default: "pending" },
  messages: [{
    sender: {type: String, enum: ["user", "admin"], required: true},
    text: String,
    createdAt: {type: Date, default: Date.now}
  }]
});

export default mongoose.model("ClientRequest", requestSchema);
