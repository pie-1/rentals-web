import Review from '../models/Review.js';
import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';

export const createReview = asyncHandler(async (req, res) => {
  const { bookingId, rating, comment } = req.body;

  const booking = await Booking.findById(bookingId);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (!booking.customer.equals(req.user._id)) throw new ApiError(403, 'Not your booking');
  if (booking.status !== 'completed') throw new ApiError(400, 'Only completed bookings can be reviewed');

  const exists = await Review.findOne({ booking: bookingId });
  if (exists) throw new ApiError(409, 'Review already submitted');

  const review = await Review.create({
    booking: bookingId,
    vehicle: booking.vehicle,
    customer: req.user._id,
    rating,
    comment,
  });

  const agg = await Review.aggregate([
    { $match: { vehicle: booking.vehicle } },
    { $group: { _id: '$vehicle', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  if (agg[0]) {
    await Vehicle.updateOne(
      { _id: booking.vehicle },
      { ratingAvg: Math.round(agg[0].avg * 10) / 10, ratingCount: agg[0].count },
    );
  }

  res.status(201).json(new ApiResponse(201, { review }, 'Review submitted'));
});

export const listVehicleReviews = asyncHandler(async (req, res) => {
  const items = await Review.find({ vehicle: req.params.vehicleId })
    .sort({ createdAt: -1 })
    .populate('customer', 'name avatar');
  res.json(new ApiResponse(200, { items }));
});