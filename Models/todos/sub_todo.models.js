import mongoose, { mongo } from "mongoose";

const subTodosSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    isComplete: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Todo",
    },
  },
  { timestamps: true }
);

export const SubTodos = mongoose.model("SubTodo", subTodosSchema);
