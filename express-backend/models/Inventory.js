import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
  },
  {
    collection: "inventories",
  }
);

const Inventory = mongoose.model("Inventory", inventorySchema);
export default Inventory;
