export function getUserScope(user) {
  const id=user?.id ? String(user.id) : 'guest';
  return id.replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,120) || 'guest';
}

export function scopedStorageKey(baseKey,userOrScope) {
  const scope=typeof userOrScope==='string'
    ? userOrScope
    : getUserScope(userOrScope);
  return baseKey+'.user.'+scope;
}

export function readScopedStorage(storage,baseKey,user,fallback=[]) {
  try {
    const raw=storage.getItem(scopedStorageKey(baseKey,user));
    if(raw===null) return fallback;
    const parsed=JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeScopedStorage(storage,baseKey,user,value) {
  try {
    storage.setItem(scopedStorageKey(baseKey,user),JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
