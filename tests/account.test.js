import test from 'node:test';
import assert from 'node:assert/strict';
import { accountApi, accountStore } from '../src/services/account.js';
import { activityDashboard } from '../src/features/account.js';

test('dashboard API uses the Supabase bearer without legacy cookies', async t => {
  const client={auth:{getSession:async()=>({data:{session:{access_token:'test-token'}}})}};
  t.mock.method(globalThis,'fetch',async(path,options)=>{
    assert.equal(path,'/v1/dashboard');
    assert.equal(options.credentials,'omit');
    assert.equal(options.headers.Authorization,'Bearer test-token');
    return {ok:false,status:401,json:async()=>({error:'Expired'})};
  });
  await assert.rejects(accountApi('/v1/dashboard','GET',undefined,client),e=>e.status===401);
  await assert.rejects(accountApi('https://example.org','GET',undefined,client));
});

test('account state follows the provider session', () => {
  let emit;
  const store=accountStore({auth:{onAuthStateChange:fn=>{emit=fn}}});
  store.init();
  emit('INITIAL_SESSION',{user:{id:'u'}});
  assert.equal(store.user.id,'u');
  assert.equal(store.ready,true);
});

test('dashboard retains last received data on failure and clears it when the session expires', async t => {
  const oldDocument = globalThis.document, oldLocation = globalThis.location;
  globalThis.document = { hidden: false, removeEventListener() {} };
  const redirects = []; globalThis.location = { replace: path => redirects.push(path) };
  globalThis.window = { removeEventListener() {} };
  t.after(() => { globalThis.document = oldDocument; globalThis.location = oldLocation; delete globalThis.window; });
  let code = 503;
  t.mock.method(globalThis, 'fetch', async () => ({ok:false,status:code,json:async()=>({error:'Unavailable'})}));
  const dashboard = activityDashboard(()=>accountApi('/v1/dashboard','GET',undefined,{auth:{getSession:async()=>({data:{session:{access_token:'stub'}}})}})); dashboard.$store = { account: {user:{email:'local@example.com'}} };
  const last = { confirmed_count: 3 }; dashboard.data = last;
  await dashboard.refresh();
  assert.equal(dashboard.data, last); assert.equal(dashboard.connection, 'offline');
  code = 401; await dashboard.refresh();
  assert.equal(dashboard.data, null); assert.equal(dashboard.$store.account.user, null);
  assert.deepEqual(redirects, ['./login.html']); dashboard.destroy();
});
