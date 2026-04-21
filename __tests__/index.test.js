const combineUsers = require('../index');

describe('combineUsers', () => {
  test('merges multiple arrays of usernames', () => {
    const result = combineUsers(['user1', 'user2'], ['user3'], ['user4', 'user5']);
    expect(result.users).toEqual(['user1', 'user2', 'user3', 'user4', 'user5']);
  });

  test('returns an object with users and merge_date', () => {
    const result = combineUsers(['user1']);
    expect(result).toHaveProperty('users');
    expect(result).toHaveProperty('merge_date');
    expect(typeof result.merge_date).toBe('string');
  });

  test('handles empty arrays', () => {
    const result = combineUsers([], []);
    expect(result.users).toEqual([]);
  });

  test('handles single array', () => {
    const result = combineUsers(['user1', 'user2']);
    expect(result.users).toEqual(['user1', 'user2']);
  });
});