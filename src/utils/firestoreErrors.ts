export function getFirestoreErrorMessage(error: unknown): string {
  const code = (error as { code?: string } | null)?.code;

  switch (code) {
    case 'timeout':
      return 'The server is taking too long to respond. Check your connection.';
    case 'permission-denied':
    case 'unauthenticated':
      return 'You do not have permission to do that. Try logging in again.';
    case 'unavailable':
      return 'Cannot reach the server. Check your internet connection.';
    case 'deadline-exceeded':
      return 'The server took too long to respond. Please try again.';
    case 'resource-exhausted':
      return 'Too many requests. Please wait a moment and try again.';
    case 'failed-precondition':
      return 'The database needs a setup step (missing index). Please contact the developer.';
    default:
      return 'Something went wrong while talking to the server. Please try again.';
  }
}