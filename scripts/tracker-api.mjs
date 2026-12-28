import { createClient } from '@supabase/supabase-js';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';

const backend = resolve(process.env.TRACKO2_BACKEND_DIR ?? '../Iostc undip 2026/TrackO2Android/backend');
const {createApp} = await import(pathToFileURL(resolve(backend,'server.mjs')));
const directory = resolve(process.env.TRACKO2_DATA_DIR ?? resolve(backend,'data'));
mkdirSync(directory,{recursive:true});
const {VITE_TRACKER_SUPABASE_URL:url,VITE_TRACKER_SUPABASE_PUBLISHABLE_KEY:key}=process.env;
if (!key?.startsWith('sb_publishable_')) throw new Error('Missing Tracker publishable key');
const {auth}=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
const app=createApp(resolve(directory,'tracko2.db'),{
  async verifyUser(token) {
    const {data,error}=await auth.getUser(token);
    if (error && (!error.status || error.status >= 500 || error.status === 429)) throw error;
    return data.user?.email_confirmed_at ? data.user.id : null;
  },
});
app.server.listen(8787,'127.0.0.1',()=>console.log('Tracker API with Supabase Auth on 127.0.0.1:8787'));
