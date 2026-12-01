export class TimelineAbortedError extends Error {
  constructor() {
    super('Timeline aborted');
    this.name = 'TimelineAbortedError';
  }
}

/**
 * Abortable async/await cutscene & timer manager.
 * Automatically cancels pending waits and sequences when a level resets or unmounts.
 */
export class Timeline {
  constructor() {
    this._controller = new AbortController();
    this._timers = new Set();
    this._activeRuns = 0;
  }

  get isBusy() {
    return this._timers.size > 0 || this._activeRuns > 0;
  }

  get signal() {
    return this._controller.signal;
  }

  get aborted() {
    return this._controller.signal.aborted;
  }

  /**
   * Wait for `ms` milliseconds. Rejects with TimelineAbortedError if aborted.
   */
  wait(ms) {
    if (this.aborted) return Promise.reject(new TimelineAbortedError());

    return new Promise((resolve, reject) => {
      const onAbort = () => {
        clearTimeout(id);
        this._timers.delete(id);
        reject(new TimelineAbortedError());
      };

      const id = setTimeout(() => {
        this._timers.delete(id);
        this.signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);

      this._timers.add(id);
      this.signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  /**
   * Run an async cutscene function and silently swallow TimelineAbortedError
   * if the player restarts mid-cutscene.
   */
  run(asyncFn) {
    this._activeRuns++;
    return Promise.resolve()
      .then(() => asyncFn())
      .catch(err => {
        if (err instanceof TimelineAbortedError) return;
        console.error('[TrollKit Timeline Error]', err);
      })
      .finally(() => {
        this._activeRuns = Math.max(0, this._activeRuns - 1);
      });
  }

  abort() {
    this._timers.forEach(id => clearTimeout(id));
    this._timers.clear();
    if (!this._controller.signal.aborted) {
      this._controller.abort();
    }
  }
}
