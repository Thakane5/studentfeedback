import React, { useState } from 'react';
import { addFeedback } from '../services/api';
import './FeedbackForm.css';

const FeedbackForm = ({ onFeedbackAdded }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    courseCode: '',
    comments: '',
    engagement: 0,
    resources: 0,
    satisfaction: 0
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (category, rating) => {
    setFormData(prev => ({
      ...prev,
      [category]: rating
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setSuccessMessage('Submitting your feedback...');
    
    try {
      // Prepare data with defaults for any missing values
      const submissionData = {
        studentName: formData.studentName?.trim() || 'Anonymous Student',
        courseCode: formData.courseCode?.trim() || 'GENERAL',
        comments: formData.comments?.trim() || 'No comments provided',
        engagement: formData.engagement || 3,
        resources: formData.resources || 3,
        satisfaction: formData.satisfaction || 3,
        rating: Math.round(((formData.engagement || 3) + (formData.resources || 3) + (formData.satisfaction || 3)) / 3)
      };

      console.log('Submitting data:', submissionData);
      
      await addFeedback(submissionData);
      
      setSuccessMessage('Feedback submitted successfully! Thank you for your feedback.');
      
      // Reset form
      setFormData({
        studentName: '',
        courseCode: '',
        comments: '',
        engagement: 0,
        resources: 0,
        satisfaction: 0
      });

      // Call parent callback to refresh lists
      if (onFeedbackAdded) {
        onFeedbackAdded();
      }

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 5000);
      
    } catch (error) {
      console.error('Form submission error:', error);
      setSuccessMessage('Error submitting feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const RatingCategory = ({ title, value, onChange }) => {
    return (
      <div className="rating-category">
        <div className="category-header">
          <label className="category-label">{title}</label>
          <div className="rating-display">
            <span className="rating-number">{value || 0}</span>
            <span className="rating-slash">/5</span>
          </div>
        </div>
        <div className="star-rating-group">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={`star-btn ${star <= (value || 0) ? 'active' : ''}`}
              onClick={() => onChange(star)}
              disabled={isSubmitting}
            >
              <span className="star-text">{star}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="feedback-form-container">
      <div className="form-header">
        <h1>Submit Course Feedback</h1>
        <p>Share your experience and help us improve</p>
      </div>

      <div className="form-card">
        {successMessage && (
          <div className={`success-message ${successMessage.includes('successfully') ? 'success' : 'error'}`}>
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="form-group">
            <label htmlFor="studentName" className="form-label">
              Student Name (Optional)
            </label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your name"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="courseCode" className="form-label">
              Course Code (Optional)
            </label>
            <input
              type="text"
              id="courseCode"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., CS101, MATH202"
              disabled={isSubmitting}
            />
          </div>

          <div className="rating-section">
            <h3 className="rating-section-title">
              Course Ratings (1-5) - Select any or none
            </h3>
            
            <RatingCategory
              title="Course Engagement"
              value={formData.engagement}
              onChange={(rating) => handleRatingChange('engagement', rating)}
            />

            <RatingCategory
              title="Learning Resources"
              value={formData.resources}
              onChange={(rating) => handleRatingChange('resources', rating)}
            />

            <RatingCategory
              title="Overall Satisfaction"
              value={formData.satisfaction}
              onChange={(rating) => handleRatingChange('satisfaction', rating)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="comments" className="form-label">
              Additional Comments (Optional)
            </label>
            <textarea
              id="comments"
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Share your thoughts about the course..."
              rows="4"
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="submit-button"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;