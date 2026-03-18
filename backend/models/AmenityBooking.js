const mongoose = require('mongoose');

const amenityBookingSchema = new mongoose.Schema({
  residentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident', required: true },
  residentName: { type: String, required: true },
  apartmentNumber: { type: String, required: true },
  amenityType: { type: String, enum: ['Gym', 'Hall', 'Parlour', 'Swimming Pool', 'Club House'], required: true },
  bookingDate: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  duration: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Completed'], default: 'Pending' },
  purpose: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('AmenityBooking', amenityBookingSchema);
