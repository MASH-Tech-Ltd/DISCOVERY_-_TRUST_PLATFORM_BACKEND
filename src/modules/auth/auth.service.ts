import jwt from 'jsonwebtoken';
import { User } from './auth.model';
import { Merchant } from '../merchant/merchant.model';
import { AppError } from '../../helpers/globalErrorHandler';
import config from '../../config';
import { IUser } from './auth.interface';

export interface IRegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: 'customer' | 'merchant';
  businessName?: string;
  businessDistrict?: string;
  businessDivision?: string;
}

export interface ILoginInput {
  email: string;
  password: string;
}

const generateTokens = (user: IUser, merchantId?: string) => {
  const payload = {
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
    ...(merchantId ? { merchantId } : {}),
  };

  const accessToken = jwt.sign(payload, config.jwt.accessSecret, {
    expiresIn: config.jwt.accessExpiresIn as any,
  });

  const refreshToken = jwt.sign(payload, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn as any,
  });

  return { accessToken, refreshToken };
};

const register = async (input: IRegisterInput) => {
  const existingUser = await User.findOne({ email: input.email.toLowerCase() });
  if (existingUser) {
    throw new AppError('An account with this email already exists', 409);
  }

  const role = input.role || 'customer';

  const user = new User({
    name: input.name,
    email: input.email.toLowerCase(),
    password: input.password,
    phone: input.phone,
    role,
    accountStatus: 'active',
  });

  await user.save();

  let merchantId: string | undefined = undefined;

  if (role === 'merchant') {
    const merchant = new Merchant({
      ownerUserId: user._id,
      businessName: input.businessName || `${input.name}'s Shop`,
      address: {
        district: input.businessDistrict || 'Dhaka',
        division: input.businessDivision || 'Dhaka',
      },
      publicContactMethods: {
        phone: input.phone,
      },
      verificationStatus: 'unverified',
    });

    await merchant.save();
    merchantId = merchant._id.toString();

    user.merchantId = merchant._id;
    await user.save();
  }

  const tokens = generateTokens(user, merchantId);

  return {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      merchantId,
    },
    ...tokens,
  };
};

const login = async (input: ILoginInput) => {
  const user = await User.findOne({ email: input.email.toLowerCase() }).select('+password');
  if (!user || !user.password) {
    throw new AppError('Invalid email or password', 401);
  }

  if (user.accountStatus === 'suspended' || user.accountStatus === 'banned') {
    throw new AppError('Your account has been suspended or banned. Please contact support.', 403);
  }

  const isMatch = await user.comparePassword(input.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  let merchantId: string | undefined = undefined;
  if (user.role === 'merchant') {
    const merchant = await Merchant.findOne({ ownerUserId: user._id });
    if (merchant) {
      merchantId = merchant._id.toString();
    }
  }

  const tokens = generateTokens(user, merchantId);

  return {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      merchantId,
    },
    ...tokens,
  };
};

const getMe = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  let merchant = null;
  if (user.role === 'merchant' || user.merchantId) {
    merchant = await Merchant.findOne({ ownerUserId: user._id });
  }

  return {
    user,
    merchant,
  };
};

const refreshToken = async (token: string) => {
  try {
    const decoded = jwt.verify(token, config.jwt.refreshSecret) as any;
    const user = await User.findById(decoded.userId);
    if (!user || user.accountStatus !== 'active') {
      throw new AppError('User not found or account is not active', 401);
    }

    let merchantId: string | undefined = undefined;
    if (user.role === 'merchant') {
      const merchant = await Merchant.findOne({ ownerUserId: user._id });
      if (merchant) merchantId = merchant._id.toString();
    }

    return generateTokens(user, merchantId);
  } catch (error) {
    throw new AppError('Invalid or expired refresh token', 401);
  }
};

export const AuthService = {
  register,
  login,
  getMe,
  refreshToken,
};
