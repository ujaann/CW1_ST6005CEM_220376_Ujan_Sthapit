const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const bcrypt = require('bcrypt');
const SALT_ROUNDS = 12; // Security factor (higher is more secure but slower)

const userSchema=new Schema({
    fullName:{type:String},
    email: { type: String, unique: true, required: true },
    password:{type:String},
    createdOn:{type:Date,default:new Date().getTime()
    },
    refreshTokens: [{ type: String }], 
     role: { 
    type: String, 
    enum: ['admin', 'user'], 
    default: 'user' 
  },
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Add method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports=mongoose.model("User",userSchema);