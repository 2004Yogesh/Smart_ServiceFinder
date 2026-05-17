const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    worker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Worker',
      required: true,
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      maxlength: [500, 'Review cannot exceed 500 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

reviewSchema.index({ worker: 1, createdAt: -1 });
reviewSchema.index({ user: 1, worker: 1 }, { unique: true });

// Static method to calculate average rating
reviewSchema.statics.calcAverageRating = async function (workerId) {
  const stats = await this.aggregate([
    { $match: { worker: workerId } },
    {
      $group: {
        _id: '$worker',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    await mongoose.model('Worker').findByIdAndUpdate(workerId, {
      rating: Math.round(stats[0].avgRating * 10) / 10,
      reviewCount: stats[0].count,
    });
  } else {
    await mongoose.model('Worker').findByIdAndUpdate(workerId, {
      rating: 0,
      reviewCount: 0,
    });
  }
};

// Recalculate rating after save
reviewSchema.post('save', function () {
  this.constructor.calcAverageRating(this.worker);
});

module.exports = mongoose.model('Review', reviewSchema);
