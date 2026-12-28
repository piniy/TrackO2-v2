import {learningPath} from '../content/courses.js';
export const keys={campaign:[1,0,1,0,1],essentials:[0,1,1,0,1,0,0]};
export function answers(read,id){
  try{
    const values=JSON.parse(read('tracko2:'+id+':v1'));
    return Array.isArray(values)?keys[id].map((_,i)=>values[i]):[];
  }catch{return []}
}
export function passed(id,values){
  return keys[id].every((key,i)=>values[i]===key);
}
export function statusOf(read){
  const courses=learningPath.map(({id,chapters})=>{
    let completed;
    try{completed=JSON.parse(read('tracko2:'+id+':v1'))?.completed}catch{}
    return chapters.map(c=>Array.isArray(completed)&&completed.includes(c.id));
  });
  const campaign=passed('campaign',answers(read,'campaign'));
  return {courses,campaign,essentials:passed('essentials',answers(read,'essentials')),
    certificate:campaign&&courses.flat().every(Boolean)};
}
