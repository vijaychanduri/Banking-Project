const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema({
  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "account",
    required: [true, "ledger must be associated with an account"],
    index: true,
    immutable: true,
  },
  amount: {
    type: Number,
    required: [true, "amount is required for craeting the ledger entry"],
    immutable: true,
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "transaction",
    required: [true, "ledger must be associated with an transaction"],
    index: true,
    immutable: true,
  },
  type: {
    type: String,
    enum: {
      values: ["CREDIT", "DEBIT"],
      message: "Type can be either credit or debit",
    },
    required: [true, "Ledeger type is required"],
    immutable: true,
  },
});

function preventLedegerModification(next) {
  throw new Error(
    "Ledger entries are immutable and cannot be modified or Deleted",
  );
}
ledgerSchema.pre("findOneAndUpdate", preventLedegerModification);
ledgerSchema.pre("updateOne", preventLedegerModification);
ledgerSchema.pre("deleteOne", preventLedegerModification);
ledgerSchema.pre("remove", preventLedegerModification);
ledgerSchema.pre("deleteMany", preventLedegerModification);
ledgerSchema.pre("updateMany", preventLedegerModification);
ledgerSchema.pre("findOneAndDelete", preventLedegerModification);
ledgerSchema.pre("rfindOneAndReplace", preventLedegerModification);

const ledgerModel = mongoose.model("ledger", ledgerSchema);

module.exports = ledgerModel;
