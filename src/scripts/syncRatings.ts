import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

import { Product } from '../modules/product/product.model';
import { Review } from '../modules/review/review.model';
import { Merchant } from '../modules/merchant/merchant.model';
import { config } from '../config';

const MONGO_URI = process.env.MONGODB_URI || config.db.uri;

async function syncAllRatings() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGO_URI);

  // 1. Group all approved reviews by productId
  const productAgg = await Review.aggregate([
    { $match: { status: 'approved', productId: { $exists: true, $ne: null } } },
    {
      $group: {
        _id: '$productId',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  console.log(`Found ${productAgg.length} products with approved reviews.`);
  for (const item of productAgg) {
    await Product.updateOne(
      { _id: item._id },
      {
        $set: {
          ratingAverage: Math.round(item.avgRating * 10) / 10,
          ratingCount: item.count,
        },
      }
    );
  }

  // 2. Group all approved reviews by merchantId
  const merchantAgg = await Review.aggregate([
    { $match: { status: 'approved', merchantId: { $exists: true, $ne: null } } },
    {
      $group: {
        _id: '$merchantId',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  console.log(`Found ${merchantAgg.length} merchants with approved reviews.`);
  for (const item of merchantAgg) {
    await Merchant.updateOne(
      { _id: item._id },
      {
        $set: {
          'stats.ratingAverage': Math.round(item.avgRating * 10) / 10,
          'stats.ratingCount': item.count,
        },
      }
    );
  }

  console.log('Rating & Review counts synced successfully!');
  await mongoose.disconnect();
}

syncAllRatings().catch((err) => {
  console.error('Sync failed:', err);
  process.exit(1);
});
