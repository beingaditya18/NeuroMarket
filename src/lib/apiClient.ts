export async function authFetch(input: RequestInfo, init?: RequestInit) {
  const headers = new Headers(init?.headers || {});
  try {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('nm_token');
      if (token) headers.set('Authorization', `Bearer ${token}`);
    }
  } catch (e) {
    // ignore (e.g., server-side)
  }

  const opts: RequestInit = { ...(init || {}), headers };
  return fetch(input, opts);
}

export default authFetch;
