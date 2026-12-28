import test from 'node:test';
import assert from 'node:assert/strict';
import {learningPath} from '../src/content/courses.js';
import {renderCourse} from '../src/build/course-reader.js';

test('all seven course readers open without an overview or local badge counter',()=>{
  for(const course of learningPath){
    const html=renderCourse(course);
    assert.equal(html.match(/data-reader-language/g)?.length,1);
    assert.equal(html.match(/data-reader-profile/g)?.length,1);
    assert.doesNotMatch(html,/data-course-switch/);
    assert.doesNotMatch(html,/data-course-start|data-earned |class="course-heading"/);
    for(const lang of ['id','en','zh-CN']){
      assert.ok(html.includes('aria-controls="chapters-'+lang+'"'));
      assert.ok(html.includes('id="chapters-'+lang+'"'));
    }
    assert.equal(html.match(/data-course-back[^>]*><svg/g)?.length,3);
  }
});
