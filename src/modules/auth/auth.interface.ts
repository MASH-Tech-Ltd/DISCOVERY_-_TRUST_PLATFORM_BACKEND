import { Document, Model, Types } from 'mongoose';

export type UserRole = 'customer' | 'merchant' | 'moderator' | 'super_admin';
export type AccountStatus = 'active' | 'suspended' | 'banned' | 'pending';

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  role: UserRole;
  accountStatus: AccountStatus;
  avatar?: {
    public_id?: string;
    secure_url?: string;
  };
  emailVerifiedAt?: Date;
  phoneVerifiedAt?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  merchantId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface UserModel extends Model<IUser> {
  isPasswordMatched(givenPassword: string, savedPassword: string): Promise<boolean>;
}

