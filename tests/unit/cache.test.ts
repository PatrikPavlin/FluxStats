import { describe, expect, it } from 'bun:test';
import { AppError } from '@/domain/AppError';
import { failure, success, type Result } from '@/domain/Result';
import { TtlCache, cached } from '@/lib/cache';

describe('cached', () => {
  it('shares one load between simultaneous requests for the same key', async () => {
    const cache = new TtlCache<number>(1000);
    let loads = 0;
    const load = async (): Promise<Result<number, AppError>> => success(++loads);
    const [a, b] = await Promise.all([cached(cache, 'k', load), cached(cache, 'k', load)]);
    expect([a.isSuccess && a.value, b.isSuccess && b.value]).toEqual([1, 1]);
    await cached(cache, 'other', load);
    expect(loads).toBe(2);
  });

  it('retries after a failed result or a rejected load', async () => {
    const cache = new TtlCache<number>(1000);
    const bad = await cached<number, AppError>(cache, 'k', async () =>
      failure(AppError.external('down')),
    );
    expect(bad.isFailure).toBe(true);
    const thrown = cached<number, AppError>(cache, 'k', async () => {
      throw new Error('boom');
    });
    await expect(thrown).rejects.toThrow('boom');
    const ok = await cached<number, AppError>(cache, 'k', async () => success(7));
    expect(ok.isSuccess && ok.value).toBe(7);
  });
});

describe('TtlCache', () => {
  it('does not evict an unrelated key when refreshing at capacity', () => {
    const cache = new TtlCache<number>(1000, 2);
    cache.set('old', 1);
    cache.set('new', 2);
    cache.set('new', 3);
    expect(cache.get('old')).toBe(1);
    expect(cache.get('new')).toBe(3);
    cache.set('another', 4);
    expect(cache.get('old')).toBeUndefined();
    expect(cache.get('new')).toBe(3);
  });

  it('expires exactly at the TTL boundary', () => {
    const cache = new TtlCache<number>(0);
    cache.set('instant', 1);
    expect(cache.get('instant')).toBeUndefined();
  });
});
