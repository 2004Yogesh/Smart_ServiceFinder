const calcDistance = require('../utils/calcDistance');

/**
 * AI Recommendation Engine
 * Scores workers based on weighted criteria to find the best matches.
 *
 * Weights:
 *   - Rating:       35%
 *   - Distance:     30%
 *   - Experience:   15%
 *   - Price:        10%
 *   - Availability: 10%
 */
class RecommendationEngine {
  constructor(workers, userLat, userLng) {
    this.workers = workers;
    this.userLat = userLat;
    this.userLng = userLng;
    this.weights = {
      rating: 0.35,
      distance: 0.30,
      experience: 0.15,
      price: 0.10,
      availability: 0.10,
    };
  }

  /**
   * Calculate composite score for each worker and return sorted list
   * @param {number} limit - Maximum results to return
   * @returns {Array} Sorted workers with scores
   */
  getRecommendations(limit = 10) {
    if (!this.workers.length) return [];

    // Calculate max values for normalization
    const maxExperience = Math.max(...this.workers.map((w) => w.experience || 1), 1);
    const maxPrice = Math.max(...this.workers.map((w) => w.pricing?.hourly || 1), 1);

    const scored = this.workers.map((worker) => {
      const distance = calcDistance(
        this.userLat,
        this.userLng,
        worker.location?.coordinates?.[1] || 0,
        worker.location?.coordinates?.[0] || 0
      );

      // Rating score (0-1): higher is better
      const ratingScore = (worker.rating || 0) / 5;

      // Distance score (0-1): closer is better, max 50km radius
      const maxDistance = 50;
      const distanceScore = Math.max(0, 1 - distance / maxDistance);

      // Experience score (0-1): more experience is better
      const experienceScore = (worker.experience || 0) / maxExperience;

      // Price score (0-1): lower price is better (inverted)
      const priceScore = 1 - (worker.pricing?.hourly || 0) / maxPrice;

      // Availability bonus
      const availabilityScore = worker.availability?.isAvailable ? 1 : 0;

      // Composite weighted score
      const totalScore =
        ratingScore * this.weights.rating +
        distanceScore * this.weights.distance +
        experienceScore * this.weights.experience +
        priceScore * this.weights.price +
        availabilityScore * this.weights.availability;

      return {
        worker: worker.toObject ? worker.toObject() : worker,
        score: Math.round(totalScore * 100) / 100,
        distance,
        breakdown: {
          rating: Math.round(ratingScore * 100),
          distance: Math.round(distanceScore * 100),
          experience: Math.round(experienceScore * 100),
          price: Math.round(priceScore * 100),
          availability: Math.round(availabilityScore * 100),
        },
      };
    });

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, limit);
  }
}

module.exports = RecommendationEngine;
