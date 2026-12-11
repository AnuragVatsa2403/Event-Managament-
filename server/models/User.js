import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

const userSchema= new mongoose.Schema(
    {
        name: {
            type: String,
            maxLength: [50, 'Cannot exceed 50 characters'],
            required: true,
            trim: true,
        },
        email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, 
    },
    role: {
      type: String,
      enum: ['attendee', 'organizer', 'admin'],
      default: 'attendee',
    },
     isActive: {
      type: Boolean,
      default: true,
    },
    },
    {
        timestamps: true,
    }
);

userSchema.index({role: 1, isActive: 1});

userSchema.pre('save', async function(next) {
    if(!this.isModified('password')) return next();
    this.password= await bcrypt.hash(this.password, 12);
    next();
})

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};


const User = mongoose.model('User', userSchema);
export default User;