const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AccountSchema = new Schema({
    user: {
    type: Schema.Types.ObjectId,
    ref: "User",          // 🔗 reference User collection
    required: true
  },
  balance: {
    type: Number,
    required: true,
    default: 0
  }
});

module.exports = mongoose.model('Account', AccountSchema);