export function getAuthErrorMessage(error: any): string {
  switch (error?.code) {
    case 'auth/invalid-email':
      return 'Invalid email address.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/network-request-failed':
      return 'Please check your internet connection.';
    default:
      return 'Something went wrong. Please try again.';
  }
}