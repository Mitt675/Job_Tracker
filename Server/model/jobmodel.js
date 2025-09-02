const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  position: {
    type: String,
    unique: true,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Interview', 'Declined'],
    default: 'Pending'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  }
}, { timestamps: true })

module.exports = mongoose.model('job', jobSchema)