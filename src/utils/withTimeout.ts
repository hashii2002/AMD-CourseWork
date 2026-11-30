export const TIMEOUT_CODE = 'timeout';

export function isTimeoutError(error: unknown): boolean {
  return (error as { code?: string } | null)?.code === TIMEOUT_CODE;
}

export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timerId = setTimeout(() => {
      reject(Object.assign(new Error('Request timed out'), { code: TIMEOUT_CODE }));
    }, ms);

    promise.then(
      (value) => {
        clearTimeout(timerId);
        resolve(value);
      },
      (error) => {
        clearTimeout(timerId);
        reject(error);
      }
    );
  });
}