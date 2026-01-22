// Hook to check if user is authenticated
export const useAuth = () => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  return {
    isAuthenticated: !!token,
    token,
    user
  };
};

// Function to check if user is logged in
export const isLoggedIn = () => {
  return !!localStorage.getItem('token');
};
