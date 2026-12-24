import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import User from '../models/User.js';
import Shop from '../models/Shop.js';
import { signToken } from '../utils/jwt.js';
import { sendMail, welcomeEmail } from '../services/mail.service.js';

export const register = asyncHandler(async (req, res) => {
  const {
    name, email, password, phone, accountType = 'customer',
    shopName, shopPhone, shopProvince, shopDistrict, shopMunicipality,
    shopStreet, shopLat, shopLng, shopDescription,
  } = req.body;

  const existing = await User.findOne({ $or: [{ email }, phone ? { phone } : null].filter(Boolean) });
  if (existing) throw new ApiError(409, 'Email or phone already registered');

  const isOwnerSignup = accountType === 'owner';

  const user = await User.create({
    name, email, password, phone,
    isOwner: isOwnerSignup,
    ownerVerified: false, 
  });

  let shop = null;
  if (isOwnerSignup) {
shop = await Shop.create({
  owner: user._id,
  name: shopName,
  description: shopDescription,
  phone: shopPhone,
  email,
  address: {
    province: shopProvince,
    district: shopDistrict,
    municipality: shopMunicipality,
    street: shopStreet,
  },
  mapsLink: shopMapsLink,
  coordinates: {
    lat: shopLat ? Number(shopLat) : undefined,
    lng: shopLng ? Number(shopLng) : undefined,
  },
  verificationStatus: 'pending',
});
  }

  const token = signToken({ sub: user._id.toString(), role: user.role });

  sendMail({ to: user.email, ...welcomeEmail(user.name) }).catch((e) =>
    console.error('[mail] welcome failed:', e.message),
  );

  res.status(201).json(new ApiResponse(201, { user: user.toSafeJSON(), shop, token }, 'Registered'));
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid credentials');
  }
  user.lastLoginAt = new Date();
  await user.save();

  const token = signToken({ sub: user._id.toString(), role: user.role });
  res.json(new ApiResponse(200, { user: user.toSafeJSON(), token }, 'Logged in'));
});

export const me = asyncHandler(async (req, res) => {
  const shop = req.user.isOwner ? await Shop.findOne({ owner: req.user._id }) : null;
  res.json(new ApiResponse(200, { user: req.user.toSafeJSON(), shop }));
});