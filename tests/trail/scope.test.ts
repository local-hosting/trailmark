import { describe, expect, it } from 'vitest';
import { boundsForScope } from '../../src/trail.js';

describe('named map scopes', () => {
  it('returns Lower 48 bounds for us.lower48', () => {
    expect(boundsForScope('us.lower48')).toEqual([-125, 24.2, -66.5, 49.6]);
  });

  it('returns United States bounds for us', () => {
    const bounds = boundsForScope('us');
    expect(bounds).not.toBeNull();
    expect(bounds![0]).toBeLessThan(-125);
    expect(bounds![1]).toBeLessThan(24.2);
    expect(bounds![2]).toBeGreaterThanOrEqual(-66.5);
    expect(bounds![3]).toBeGreaterThan(49.6);
  });

  it('returns null for an unknown scope', () => {
    expect(boundsForScope('mars')).toBeNull();
  });
});
