const mongoose = require('mongoose');

const missionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['planning', 'active', 'completed', 'cancelled'],
      default: 'planning',
    },
    waypoints: [
      {
        latitude: Number,
        longitude: Number,
        altitude: Number,
        order: Number,
      },
    ],
    startPoint: {
      latitude: Number,
      longitude: Number,
    },
    endPoint: {
      latitude: Number,
      longitude: Number,
    },
    drone: {
      id: String,
      model: String,
      battery: Number,
    },
    startTime: Date,
    endTime: Date,
    totalDistance: Number,
    totalDuration: Number,
    weather: {
      temperature: Number,
      windSpeed: Number,
      condition: String,
    },
    noFlyZones: [
      {
        latitude: Number,
        longitude: Number,
        radius: Number,
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Mission', missionSchema);
