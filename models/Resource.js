const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const ResourceSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  type: { type: String, enum: ['Book', 'Article', 'Video'], required: true },
  summary: { type: String, required: true },
  url: { type: String } // Link to the resource if applicable
});

module.exports = mongoose.model('Resource', ResourceSchema);