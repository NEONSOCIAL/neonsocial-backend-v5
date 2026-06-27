export class CircuitBreaker {
  private failures = 0;
  private readonly threshold: number;
  private readonly resetTime: number;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  private nextAttempt = 0;

  constructor(threshold = 10, resetTimeMs = 60000) {
    this.threshold = threshold;
    this.resetTime = resetTimeMs;
  }

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN' && Date.now() < this.nextAttempt) {
      throw new Error('Circuit breaker is open');
    }

    try {
      if (this.state === 'OPEN') {
        this.state = 'HALF_OPEN';
      }

      const result = await fn();
      this.onSuccess();
      return result;
    } catch (err) {
      this.onFailure();
      throw err;
    }
  }

  private onSuccess(): void {
    this.failures = 0;
    this.state = 'CLOSED';
  }

  private onFailure(): void {
    this.failures++;
    if (this.failures >= this.threshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.resetTime;
    }
  }

  getState(): string {
    return this.state;
  }
}
