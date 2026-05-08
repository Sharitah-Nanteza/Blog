const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose').default || require('passport-local-mongoose');

const userSchema = new mongoose.Schema({
 firstName: {
    type: String,
    required:true
  },
   lastName: {
    type: String,
    required:true
  },
  email: {
    type: String,
    trim: true,
    required:true,
    unique: true
  },
 phonenumber: {
  type: Number,
  required:true
 },
 role: {
  type: String,
  required:true,
  enum: ['admin','user']
 },

})
userSchema.plugin(passportLocalMongoose,{
  usernameField: 'email'
});
module.exports = mongoose.model('User', userSchema);