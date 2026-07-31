const mongoose = require('mongoose');

const telemetrySchema = new mongoose.Schema(
  {
    missionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mission',
      required: true,
    },
    droneId: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    location: {
      latitude: Number,
      longitude: Number,
      altitude: Number,
    },
    speed: Number,
    heading: Number,
    battery: {
      percentage: Number,
      voltage: Number,
    },
    signalStrength: Number,
    temperature: Number,
    pressure: Number,
    satellites: Number,
    errorCode: String,
    status: {
      type: String,
      enum: ['flying', 'hovering', 'landed', 'error'],
      default: 'flying',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Telemetry', telemetrySchema);
