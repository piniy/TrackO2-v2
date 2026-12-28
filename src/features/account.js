import { accountApi, trackerClient } from '../services/account.js';

export function loginForm(client = trackerClient(), url = new URL(location.href), go = path => location.replace(path)) {
  const auth = client?.auth;
  const redirectTo = new URL('./login.html', url).href;
  let recoveryUser;
  return {
    mode: url.searchParams.get('mode') === 'register' ? 'register' : 'login',
    email:'', password:'', confirmPassword:'', showPassword:false, busy:false, error:'', message:'',
    async init() {
      if (!auth) { this.error='Layanan akun belum tersedia. Coba lagi nanti.'; return; }
      const code = url.searchParams.get('code');
      const failed = url.searchParams.has('error') || url.hash.includes('error=');
      if (!code && !failed) return;
      globalThis.history?.replaceState(null,'',url.pathname);
      this.busy=true;
      try {
        if (!code || failed) throw new Error();
        const {data,error}=await auth.exchangeCodeForSession(code);
        if (error || !data.session) throw new Error();
        if (data.redirectType !== 'recovery') return go('./dashboard.html');
        recoveryUser=data.session.user.id;
        this.setMode('reset');
      } catch {
        this.setMode('forgot');
        this.error='Tautan tidak berlaku. Minta tautan baru di browser ini.';
      } finally { this.busy=false; }
    },
    setMode(mode) {
      this.mode=mode;
      this.showPassword=false;
      this.message=this.error=this.password=this.confirmPassword='';
    },
    async backToLogin() {
      if (this.mode === 'reset' && recoveryUser) {
        const { error } = await auth.signOut({scope:'local'});
        if (error) { this.error='Belum bisa keluar dari akun. Coba lagi.'; return; }
        recoveryUser=null;
      }
      this.setMode('login');
    },
    async submit() {
      if (!auth || this.busy) return;
      this.error=this.message='';
      if (['register','reset'].includes(this.mode) && this.password !== this.confirmPassword) {
        this.error='Kata sandi belum sama.'; return;
      }
      this.busy=true;
      const email=this.email.trim();
      const password=this.password;
      try {
        if (this.mode==='forgot') {
          const {error}=await auth.resetPasswordForEmail(email,{redirectTo});
          if (error) throw error;
          this.message='Jika akun tersedia, buka tautan di email pada browser ini.';
          return;
        }
        if (this.mode==='reset') {
          if (!recoveryUser || (await auth.getSession()).data.session?.user.id !== recoveryUser) {
            this.setMode('forgot');
            this.error='Tautan tidak berlaku. Minta tautan baru di browser ini.';
            return;
          }
          const {error}=await auth.updateUser({password});
          if (error) throw error;
          recoveryUser=null;
          this.setMode('login');
          const result=await auth.signOut();
          this.message='Kata sandi diperbarui. Silakan masuk.';
          if (result.error) this.error='Belum bisa keluar dari akun. Coba lagi.';
          return;
        }
        const {data,error}=this.mode==='register'
          ? await auth.signUp({email,password,options:{emailRedirectTo:redirectTo}})
          : await auth.signInWithPassword({email,password});
        if (error) throw error;
        if (data.session) return go('./dashboard.html');
        this.setMode('login');
        this.message='Periksa email dan buka tautan konfirmasi di browser ini.';
      } catch (error) {
        this.error=error.status===429 ? 'Terlalu banyak permintaan. Coba lagi nanti.'
          : error.code==='invalid_credentials' ? 'Email atau kata sandi salah.'
          : error.code==='email_not_confirmed' ? 'Periksa email dan buka tautan konfirmasi di browser ini.'
          : error.code==='same_password' ? 'Gunakan kata sandi yang berbeda.'
          : error.code==='weak_password' ? 'Pilih kata sandi yang lebih kuat.'
          : 'Permintaan gagal. Coba lagi nanti.';
      } finally { this.busy=false; }
    }
  };
}

export function activityDashboard(request = accountApi) {
  let timer, running = false, disposed = false, delay = 5000;
  return {
    data: null, loading: true, error: '', connection: 'loading', checkedAt: null, offset: 0,
    get hasNextPage() { return this.offset + (this.data?.events.length ?? 0) < (this.data?.total_events ?? 0); },
    get serverEndpoint() { return this.data?.server_endpoint ?? location.origin; },
    code: '', codeExpires: null, pairing: false, pairError: '', revoking: '',
    t(text) { return this.$store.i18n.t(text); },
    get connectedText() {
      return this.t(this.connection === 'online' ? 'Pembaruan otomatis aktif'
        : this.connection === 'offline' ? 'Menghubungkan kembali… menampilkan data terakhir'
          : 'Menghubungkan…');
    },
    init() {
      this.$watch('$store.account.ready', () => this.checkSession());
      this.$watch('$store.account.user', () => this.checkSession());
      this.wake = () => { if (!document.hidden) { delay = 5000; this.refresh(); } else clearTimeout(timer); };
      document.addEventListener('visibilitychange', this.wake);
      window.addEventListener('online', this.wake);
      this.checkSession();
    },
    checkSession() {
      if (this.$store.account.signingOut) return;
      if (!this.$store.account.ready) return;
      if (!this.$store.account.user) {
        if (this.$store.account.error) { this.error = this.$store.account.error; this.loading = false; }
        else location.replace('./login.html');
        return;
      }
      this.refresh();
    },
    async refresh() {
      clearTimeout(timer);
      if (disposed || running || !this.$store.account.user || document.hidden) return;
      running = true;
      try {
        const data = await request(`/v1/dashboard?offset=${this.offset}&limit=200`);
        if (disposed) return;
        this.data = data; this.error = ''; this.connection = 'online'; this.checkedAt = Date.now(); delay = 5000;
      } catch (error) {
        if (disposed) return;
        if (error.status === 401) { this.data = null; this.$store.account.user = null; location.replace('./login.html'); return; }
        this.connection = 'offline'; this.error = error.message; delay = Math.min(delay * 2, 60000);
      } finally {
        running = false; this.loading = false;
        if (!disposed && !document.hidden && this.$store.account.user) timer = setTimeout(() => this.refresh(), delay);
      }
    },
    async page(direction) {
      if (running) return;
      this.offset = Math.max(0, this.offset + direction * 200);
      await this.refresh();
    },
    async downloadHistory() {
      try {
        const events=await request('/v1/export');
        const link=document.createElement('a');
        link.href=URL.createObjectURL(new Blob([JSON.stringify(events)],{type:'application/json'}));
        link.download='tracko2.json';
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),1000);
      } catch (error) { this.error=error.message; }
    },
    async pair() {
      if (this.pairing) return;
      this.pairing = true; this.pairError = '';
      try { const result = await request('/v1/pairing', 'POST'); this.code = result.code; this.codeExpires = Date.now() + result.expires_in * 1000; }
      catch (error) { this.pairError = error.message; }
      finally { this.pairing = false; }
    },
    async revoke(device) {
      if (!confirm(this.t('Putuskan ponsel ini dan hapus aktivitas yang telah diunggah?'))) return;
      this.revoking = device.id;
      try { await request(`/v1/devices/${device.id}`, 'DELETE'); await this.refresh(); }
      catch (error) { this.error = error.message; }
      finally { this.revoking = ''; }
    },
    category(key) {
      const names = { chat: 'Chat singkat', summary: 'Ringkasan', longText: 'Tulisan panjang', image: 'Pembuatan gambar', unclassified: 'Belum dikategorikan' };
      return this.t(names[key] ?? key);
    },
    formatDate(value) { return new Date(value).toLocaleString(this.$store.i18n.locale === 'zh-CN' ? 'zh-CN' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }); },
    destroy() { disposed = true; clearTimeout(timer); document.removeEventListener('visibilitychange', this.wake); window.removeEventListener('online', this.wake); }
  };
}
