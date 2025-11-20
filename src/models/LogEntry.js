const mongoose = require('mongoose');

const FindingSchema = new mongoose.Schema(
  {
    detector: { type: String, required: true }, // regex | presidio
    entityType: { type: String, required: true },
    start: Number,
    end: Number,
    text: String,
    score: Number,
  },
  { _id: false }
);

const LogEntrySchema = new mongoose.Schema(
  {
    fileName: { type: String },
    originalContent: { type: String, required: true },
    maskedContent: { type: String, required: true },
    regexFindings: { type: [FindingSchema], default: [] },
    presidioFindings: { type: [FindingSchema], default: [] },
    combinedFindings: { type: [FindingSchema], default: [] },
    metadata: {
      size: Number,
      mimetype: String,
      maskingSummary: {
        totalFindings: Number,
        uniqueEntities: [String],
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('LogEntry', LogEntrySchema);


