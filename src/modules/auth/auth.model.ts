import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser, UserModel } from './auth.interface';
import config from '../../config';

const userSchema = new Schema<IUser, UserModel>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, select: false },
    phone: { type: String, trim: true },
    role: {
      type: String,
      enum: ['customer', 'merchant', 'moderator', 'super_admin'],
      default: 'customer',
    },
    accountStatus: {
      type: String,
      enum: ['active', 'suspended', 'banned', 'pending'],
      default: 'active',
    },
    avatar: {
      public_id: { type: String },
      secure_url: { type: String },
    },
    emailVerifiedAt: { type: Date },
    phoneVerifiedAt: { type: Date },
    passwordResetToken: { type: String },
    passwordResetExpires: { type: Date },
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant' },
  },
  {
    timestamps: true,
  }
);

// Pre-save middleware to hash password automatically
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, config.security.bcryptSaltRounds);
  next();
});

// Pre-findOneAndUpdate middleware to hash password if updated
userSchema.pre('findOneAndUpdate', async function (next) {
  const update = this.getUpdate() as any;
  if (update?.password) {
    update.password = await bcrypt.hash(update.password, config.security.bcryptSaltRounds);
  }
  next();
});

// Instance method to compare password
userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

// Static method to compare password
userSchema.statics.isPasswordMatched = async function (
  givenPassword: string,
  savedPassword: string
): Promise<boolean> {
  return await bcrypt.compare(givenPassword, savedPassword);
};

userSchema.index({ phone: 1 }, { sparse: true });
userSchema.index({ role: 1 });

export const User = model<IUser, UserModel>('User', userSchema);

