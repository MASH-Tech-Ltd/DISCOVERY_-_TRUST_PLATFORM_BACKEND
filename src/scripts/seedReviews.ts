import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), 'backend', '.env') });

import { config } from '../config';
import { User } from '../modules/auth/auth.model';
import { Product } from '../modules/product/product.model';
import { Review } from '../modules/review/review.model';

const MONGO_URI = process.env.MONGODB_URI || config.db.uri;

const REVIEW_COMMENTS = [
  {
    rating: 5,
    title: 'অরিজিনাল প্রোডাক্ট, ডেলিভারি খুব দ্রুত পেয়েছি',
    comment: 'প্রোডাক্টের কোয়ালিটি খুবই ভালো। সরাসরি হোয়াটসঅ্যাপে মার্চেন্টের সাথে কথা বলেছিলাম, উনি খুব আন্তরিক। পণ্য হাতে পেয়ে চেক করে পেমেন্ট করেছি। রিকমেন্ডেড!',
  },
  {
    rating: 5,
    title: 'Outstanding quality and authentic brand item',
    comment: 'Package arrived intact in Bogura within 48 hours. Genuine materials as advertised, matching the description accurately. Very satisfied with this merchant!',
  },
  {
    rating: 4,
    title: 'দাম অনুযায়ী সেরা ডিল',
    comment: 'মার্কেট প্রাইস থেকে কিছুটা কম দামে পেয়েছি। ফিনিশিং ও বিল্ড কোয়ালিটি দারুণ। ঢাকার বাইরে ডেলিভারিতে একদিন একটু বেশি সময় লেগেছে তবে ওভারঅল ভালো অভিজ্ঞতা।',
  },
  {
    rating: 5,
    title: 'Verified merchant, trusted service',
    comment: 'Direct phone contact worked seamlessly. Confirmed the warranty policy before ordering. The seller answered all questions patiently on WhatsApp.',
  },
  {
    rating: 5,
    title: 'খাঁটি জিনিস, ছবির সাথে হুবহু মিল আছে',
    comment: 'ছবিতে যেমন দেখেছি বাস্তবেও ঠিক তেমনই পেয়েছি। প্যাকেজিং মজবুত ছিল। বন্ধুদেরকেও এই শপ থেকে কেনার জন্য বলেছি।',
  },
  {
    rating: 4,
    title: 'Good value for money',
    comment: 'Everything works as expected. Authentic serial number and BSTI compliance seal verified. Will definitely purchase again.',
  },
];

async function seedReviews() {
  try {
    console.log('Connecting to MongoDB for review & vote seeding...');
    await mongoose.connect(MONGO_URI);

    const users = await User.find({ role: 'customer' }).limit(50);
    const superAdmin = await User.findOne({ role: 'super_admin' });
    const authorUser = users.length > 0 ? users[0] : superAdmin;

    if (!authorUser) {
      console.log('No user available for reviews.');
      process.exit(1);
    }

    const products = await Product.find({}).limit(400);
    console.log(`Seeding reviews and community votes for ${products.length} products...`);

    const reviewsToInsert: any[] = [];

    for (let i = 0; i < products.length; i++) {
      const p = products[i];
      const upvotes = 5 + (i % 28);
      const downvotes = i % 10 === 0 ? 1 + (i % 3) : 0;

      // Update product votes
      await Product.updateOne(
        { _id: p._id },
        {
          $set: {
            upvotes,
            downvotes,
          },
        }
      );

      // Add 1-2 reviews per product
      const reviewCount = (i % 3) + 1;
      for (let r = 0; r < reviewCount; r++) {
        const template = REVIEW_COMMENTS[(i + r) % REVIEW_COMMENTS.length];
        reviewsToInsert.push({
          merchantId: p.merchantId,
          productId: p._id,
          authorId: authorUser._id,
          authorName: ['Tanvir Ahmed', 'Farhana Yasmin', 'Sabbir Hossain', 'Nusrat Jahan', 'Arifur Rahman'][(i + r) % 5],
          rating: template.rating,
          title: template.title,
          comment: template.comment,
          isVerifiedInquiry: (i + r) % 2 === 0,
          status: 'approved',
          createdAt: new Date(Date.now() - (i % 30) * 86400000 - r * 3600000),
        });
      }
    }

    if (reviewsToInsert.length > 0) {
      await Review.insertMany(reviewsToInsert);
      console.log(`Successfully seeded ${reviewsToInsert.length} product reviews!`);
    }

    console.log('Done!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding reviews:', err);
    process.exit(1);
  }
}

seedReviews();
