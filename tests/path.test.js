import test from 'node:test';
import assert from 'node:assert/strict';
import {learningPath} from '../src/content/courses.js';
import {statusOf} from '../src/features/path.js';
test('certificate requires every chapter and the campaign, independently of Essentials',()=>{
 const records=new Map();
 const read=k=>records.get(k);
 for(const c of learningPath) records.set('tracko2:'+c.id+':v1',JSON.stringify({completed:c.chapters.map(x=>x.id)}));
 assert.equal(statusOf(read).certificate,false);
 records.set('tracko2:campaign:v1','[1,0,1,0,1]');
 assert.equal(statusOf(read).certificate,true);
 records.set('tracko2:memahami-ai:v1','{}');
 assert.equal(statusOf(read).certificate,false);
 records.set('tracko2:campaign:v1','[0,0,0,0,0]');
 assert.equal(statusOf(read).campaign,false);
});
import {topics} from '../src/content/path.js';
import {passed} from '../src/features/path.js';
test('Essentials uses seven selected chapters and requires all seven answers',()=>{
 assert.deepEqual(topics.map(([c,n])=>learningPath[c-1].chapters[n-1].title[0]),['Perjalanan sebuah prompt','Dari watt ke watt-jam','Dari listrik ke emisi','Dua jalur konsumsi air','Kalkulator, pencarian, atau AI?','Rakit prompt','Pilih target yang terukur']);
 assert.ok(passed('essentials',[0,1,1,0,1,0,0]));
 assert.ok(!passed('essentials',[0,1,1,0,1,0]));
});

