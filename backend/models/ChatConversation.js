const mongoose = require("mongoose");

const ChatConversationSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true
    },

    title: {
      type: String,
      default: "New Chat"
    },

    messages: [
      {
        role: {
          type: String,
          enum: ["user", "assistant"],
          required: true
        },
        content: {
          type: String,
          required: true
        },
        createdAt: {
          type: Date,
          default: Date.now
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.models.ChatConversation ||
  mongoose.model("ChatConversation", ChatConversationSchema);