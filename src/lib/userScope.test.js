import { describe, expect, it } from 'vitest';
import { getUserScope, readScopedStorage, scopedStorageKey, writeScopedStorage } from './userScope.js';

function makeStorage(){
  const values=new Map();
  return {
    getItem:key=>values.has(key)?values.get(key):null,
    setItem:(key,value)=>values.set(key,String(value))
  };
}

describe('user-scoped local storage',()=>{
  it('creates different keys for different accounts',()=>{
    expect(scopedStorageKey('baraka.favorites',{id:'user-a'}))
      .not.toBe(scopedStorageKey('baraka.favorites',{id:'user-b'}));
  });
  it('uses a guest scope without an account',()=>{
    expect(getUserScope(null)).toBe('guest');
  });
  it('keeps one account data separate from another',()=>{
    const storage=makeStorage();
    const userA={id:'a-123'};
    const userB={id:'b-456'};
    writeScopedStorage(storage,'favorites',userA,['listing-a']);
    writeScopedStorage(storage,'favorites',userB,['listing-b']);
    expect(readScopedStorage(storage,'favorites',userA,[])).toEqual(['listing-a']);
    expect(readScopedStorage(storage,'favorites',userB,[])).toEqual(['listing-b']);
  });
  it('returns fallback for corrupt stored JSON',()=>{
    const storage=makeStorage();
    storage.setItem('favorites.user.user-a','{broken');
    expect(readScopedStorage(storage,'favorites',{id:'user-a'},[])).toEqual([]);
  });
});
