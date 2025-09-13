const mongoose = require('mongoose');

const GeoSchema = new mongoose.Schema({
  lat: { type: String },
  lng: { type: String }
}, { _id: false });

const AddressSchema = new mongoose.Schema({
  street: { type: String },
  city: { type: String, required: true },
  zipcode: { type: String },
  geo: { type: GeoSchema }
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  company: { type: String },
  address: { type: AddressSchema }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
