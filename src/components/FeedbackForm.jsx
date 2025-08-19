import { useState } from "react";

export default function FeedbackForm() {
  const [rating, setRating] = useState(3);

  return (
    <form>
      {/* Feedback Textarea */}
      <div className="mb-3">
        <label className="form-label fw-bold">
          <span role="img" aria-label="feedback">📝</span> Your Feedback
        </label>
        <textarea
          className="form-control"
          rows={3}
          placeholder="Share your feedback..."
        />
      </div>
      {/* Rating Slider */}
      <div className="mb-3">
        <label className="form-label fw-bold">
          <span role="img" aria-label="star">⭐</span> Rate the Suggestions
        </label>
        <div className="d-flex align-items-center">
          <input
            type="range"
            className="form-range flex-grow-1"
            min="1"
            max="5"
            value={rating}
            onChange={e => setRating(Number(e.target.value))}
            style={{marginRight: "1rem"}}
          />
          <span className="badge bg-secondary">{rating}</span>
        </div>
      </div>
      {/* Submit Button */}
      <button type="submit" className="btn btn-secondary w-100 mb-3">
        <span role="img" aria-label="send">📤</span> Submit Feedback
      </button>
    </form>
  );
}
