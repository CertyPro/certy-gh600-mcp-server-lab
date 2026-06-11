// A tiny fixed-window rate limiter. Deterministic: the caller supplies the clock,
// so tests do not depend on wall time.
export class RateLimiter {
  private hits: number[] = []

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
  ) {}

  allow(nowMs: number): boolean {
    this.hits = this.hits.filter((t) => nowMs - t < this.windowMs)
    if (this.hits.length >= this.limit) return false
    this.hits.push(nowMs)
    return true
  }
}
