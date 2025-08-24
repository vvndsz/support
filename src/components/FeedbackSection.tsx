import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Star, MessageCircle, Send, CheckCircle } from 'lucide-react';

interface FeedbackSectionProps {
  contentId: string;
}

export default function FeedbackSection({ contentId }: FeedbackSectionProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the feedback to your backend
    console.log({
      contentId,
      rating,
      helpful,
      comment,
      timestamp: new Date().toISOString()
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank you for your feedback!</h3>
          <p className="text-gray-600">Your input helps us improve our content and better serve our community.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
      <div className="max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-semibold text-gray-900">Is this page helpful?</h3>
          <div className="flex gap-3">
            <button
              onClick={() => setHelpful(true)}
              className={`flex items-center px-4 py-2 rounded-lg border transition-all ${
                helpful === true
                  ? 'bg-green-50 border-green-300 text-green-700 shadow-sm'
                  : 'border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ThumbsUp size={18} className="mr-2" />
              Yes
            </button>
            <button
              onClick={() => setHelpful(false)}
              className={`flex items-center px-4 py-2 rounded-lg border transition-all ${
                helpful === false
                  ? 'bg-red-50 border-red-300 text-red-700 shadow-sm'
                  : 'border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ThumbsDown size={18} className="mr-2" />
              No
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Star Rating */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">Rate this content</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="p-1 transition-all hover:scale-110"
                >
                  <Star
                    size={28}
                    className={
                      star <= (hoveredRating || rating)
                        ? 'text-yellow-500 fill-current'
                        : 'text-gray-300 hover:text-yellow-300'
                    }
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-sm text-gray-600 mt-2">
                {rating === 1 && "Poor - This content needs significant improvement"}
                {rating === 2 && "Fair - This content could be better"}
                {rating === 3 && "Good - This content is helpful"}
                {rating === 4 && "Very Good - This content is quite helpful"}
                {rating === 5 && "Excellent - This content is extremely helpful"}
              </p>
            )}
          </div>

          {/* Comment Section */}
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-3">
              <MessageCircle size={16} className="inline mr-2" />
              Additional feedback (optional)
            </label>
            <textarea
              id="comment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts, suggestions, or what could be improved..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
            />
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-between">
            <button
              type="submit"
              disabled={!helpful && rating === 0}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
            >
              <Send size={16} className="mr-2" />
              Submit Feedback
            </button>
            <p className="text-xs text-gray-500">
              Your feedback helps us improve our documentation
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}