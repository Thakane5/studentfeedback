// LocalStorage API - No backend needed, works permanently
const STORAGE_KEY = 'studentFeedbackData';

// Initialize storage
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    console.log('✅ LocalStorage initialized');
  }
};

// Get all feedback
export const getAllFeedback = async () => {
  try {
    initializeStorage();
    const feedbacks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    console.log(`📊 Loaded ${feedbacks.length} feedback entries`);
    return feedbacks;
  } catch (error) {
    console.error('Error loading feedback:', error);
    return [];
  }
};

// Add new feedback
export const addFeedback = async (feedbackData) => {
  try {
    initializeStorage();
    const feedbacks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    const newFeedback = {
      id: Date.now(),
      studentName: feedbackData.studentName || 'Anonymous Student',
      courseCode: feedbackData.courseCode || 'GENERAL',
      comments: feedbackData.comments || 'No comments provided',
      rating: feedbackData.rating || 3,
      engagement: feedbackData.engagement || 3,
      resources: feedbackData.resources || 3,
      satisfaction: feedbackData.satisfaction || 3,
      createdAt: new Date().toISOString()
    };
    
    feedbacks.unshift(newFeedback);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
    
    console.log('✅ Feedback saved. Total:', feedbacks.length);
    return newFeedback;
  } catch (error) {
    console.error('Error saving feedback:', error);
    throw new Error('Failed to save feedback');
  }
};

// Delete feedback
export const deleteFeedback = async (id) => {
  try {
    initializeStorage();
    let feedbacks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    feedbacks = feedbacks.filter(feedback => feedback.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
    
    console.log('✅ Feedback deleted');
    return { id, deleted: true };
  } catch (error) {
    console.error('Error deleting feedback:', error);
    throw new Error('Failed to delete feedback');
  }
};

// These are for compatibility (no backend needed)
export const healthCheck = async () => {
  return { success: true, message: "LocalStorage is working" };
};

export const checkBackendStatus = async () => {
  return { isRunning: true, message: "LocalStorage is ready" };
};

export const testConnection = async () => {
  return { success: true, message: "LocalStorage connection working" };
};