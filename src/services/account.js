import { createClient } from '@supabase/supabase-js';

let client;
export function trackerClient() {
  const url = import.meta.env?.VITE_TRACKER_SUPABASE_URL;
  const key = import.meta.env?.VITE_TRACKER_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key?.startsWith('sb_publishable_')) return null;
  return client ??= createClient(url, key, {
    auth: { storageKey: 'tracko2-tracker-auth', flowType: 'pkce', detectSessionInUrl: false },
  });
}

export async function accountApi(path, method = 'GET', data, client = trackerClient()) {
  if (!path.startsWith('/v1/') || !client) throw new Error('Layanan akun belum tersedia. Coba lagi nanti.');
  const { data: { session }, error } = await client.auth.getSession();
  if (error || !session) throw Object.assign(new Error('Sesi tidak tersedia. Coba masuk kembali.'), {status:401});
  const headers = { Authorization: 'Bearer '+session.access_token };
  if (data) headers['Content-Type']='application/json';
  const response = await fetch(path, {
    method, credentials:'omit', cache:'no-store', signal:AbortSignal.timeout(15000),
    headers, body:data ? JSON.stringify(data) : undefined,
  });
  const body = await response.json().catch(()=>({error:'Layanan akun belum tersedia. Coba lagi nanti.'}));
  if (!response.ok) throw Object.assign(new Error(body.error ?? 'Permintaan gagal.'), { status: response.status });
  return body;
}

export function accountStore(client = trackerClient()) {
  return {
    user:null, ready:false, error:'', signingOut:false,
    init() {
      if (!client) { this.ready=true; return; }
      client.auth.onAuthStateChange((event, session) => {
        const next = session?.user ?? null;
        if (this.ready && this.user?.id !== next?.id && document.body.dataset.page === 'dashboard' && !this.signingOut) {
          location.reload();
          return;
        }
        this.user=next;
        this.ready=true;
      });
    },
    async logout() {
      this.signingOut=true;
      const {error}=await client.auth.signOut({scope:'local'});
      if (error) { this.error='Belum bisa keluar dari akun. Coba lagi.'; this.signingOut=false; return; }
      location.assign('./home.html');
    }
  };
}
