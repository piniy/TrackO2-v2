import test from 'node:test';
import assert from 'node:assert/strict';
import { loginForm } from '../src/features/account.js';

function formFor(auth, search = '') {
  return loginForm({ auth }, new URL('http://127.0.0.1:4192/login.html'+search), () => {});
}
test('Supabase handles login, signup and recovery with a clean redirect', async () => {
  const calls = [];
  const auth = Object.fromEntries(['signInWithPassword','signUp','resetPasswordForEmail'].map(name =>
    [name, async (...args) => { calls.push([name,...args]); return {data:{session:null},error:null}; }]));
  const form = formFor(auth);
  form.email='user@example.org';
  for (const mode of ['login','register','forgot']) {
    form.setMode(mode);
    assert.equal(form.password,'');
    assert.equal(form.showPassword,false);
    form.password=form.confirmPassword='password123';
    await form.submit();
  }
  assert.deepEqual(calls.map(c=>c[0]),['signInWithPassword','signUp','resetPasswordForEmail']);
  assert.deepEqual(calls[2].slice(1),[form.email,{redirectTo:'http://127.0.0.1:4192/login.html'}]);
});
test('only a Supabase recovery callback unlocks password changes', async () => {
  let updated=false;
  const auth={
    exchangeCodeForSession:async code=>({data:{redirectType:code,session:{user:{id:'u'}}}}),
    getSession:async()=>({data:{session:{user:{id:'u'}}}}),
    updateUser:async()=>{updated=true;return {}}, signOut:async()=>({})
  };
  const direct=formFor(auth,'?mode=reset');
  assert.equal(direct.mode,'login');
  const form=formFor(auth,'?code=recovery');
  await form.init();
  assert.equal(form.mode,'reset');
  form.password=form.confirmPassword='newpassword';
  await form.submit();
  assert.ok(updated);
  assert.equal(form.mode,'login');
});
