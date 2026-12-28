import { articles } from '../content/articles.js';
import publications from '../science/scientific-references.json' with {type:'json'};
import { matchesItem } from './library.js';

import { topicFor } from '../content/publication-topic.js';

const destinations = [
  ['activity','tool','karbon','#kalkulator-edukasi','CarbsCulator · Emisi per aktivitas','CarbsCulator · Emissions by activity','CarbsCulator · 按活动计算排放'],
  ['energy','tool','energi','./kalkulator.html#energi-ai','CarbsCulator V2 · Energi AI','CarbsCulator V2 · AI energy','CarbsCulator V2 · AI 能耗'],
  ['lab','experiment','energi','./inside-data-center.html','Jelajahi pusat data','Explore a data center','探索数据中心'],
  ['grid','experiment','karbon','./case-emisi-listrik.html','Bandingkan emisi listrik','Compare electricity emissions','比较用电排放'],
  ['tasks','experiment','energi','#eksperimen-energi','Bandingkan energi dua tugas AI','Compare energy across two AI tasks','比较两项 AI 任务的能耗'],
  ['impact','experiment','karbon air','#eksperimen-karbon-air','Intensitas karbon dan jejak air','Carbon intensity and water footprint','碳强度和水足迹'],
  ['games','game','energi air kebiasaan','./game.html','Mainkan tantangan energi, alat dan air','Play energy, tool choice and water games','能耗、工具选择与用水游戏'],
].map(([id,category,topic,url,...titles])=>({id,category,topic,url,titles}));

const items = [
  ...destinations,
  ...articles.map(item=>({...item,category:'article'})),
  ...publications.map((item,i)=>({...item,id:'paper-'+i,category:'research',topic:topicFor(item),
    summary:item.relevance,paragraphs:[item.type,String(item.year ?? '')]})),
];
const labels = {
  all:['Semua','All','全部'], article:['Artikel','Articles','文章'], research:['Riset','Research','研究'],
  tool:['Kalkulator','Calculators','计算器'], experiment:['Eksperimen','Experiments','实验'], game:['Permainan','Games','游戏'],
  search:['Cari judul, penulis, atau alat','Search titles, authors or tools','搜索标题、作者或工具'],
  results:['hasil','results','项结果'], reset:['Atur ulang','Reset','重置'],
  semua:['Semua topik','All topics','全部主题'], energi:['Energi','Energy','能源'], karbon:['Karbon','Carbon','碳'],
  air:['Air','Water','水'], kebiasaan:['Kebiasaan','Habits','习惯'], metode:['Metode','Methods','方法'],
};
export const resourceLibrary = () => ({
  query:'', category:'all', topic:'semua', destinations,
  categories:['all','article','research','tool','experiment','game'],
  topics:['semua','energi','karbon','air','kebiasaan','metode'],
  get locale(){return this.$store.i18n.locale;},
  label(key){return (Array.isArray(key)?key:labels[key])[['id','en','zh-CN'].indexOf(this.locale)];},
  href(url){return url.startsWith('#') ? url : url.replace('.html','.html?lang='+this.locale);},
  accepts(item){
      if(this.category!=='all' && item.category!==this.category)return false;
      const topics=item.topic.split(' ');
      if(this.topic!=='semua' && !topics.includes(this.topic))return false;
      if(!this.query.trim())return true;
      return matchesItem({...item,title:item.titles?this.label(item.titles):item.title,
        topic:[this.label(item.category),...topics.map(t=>this.label(t))].join(' ')},this.query,'semua',this.locale);
  },
  get results(){return items.filter(item=>this.accepts(item));},
  matches(id){return items.some(item=>item.id===id && this.accepts(item));},
  count(category){return this.results.filter(item=>item.category===category).length;},
  get visibleCount(){return this.results.length;},
  get resultText(){
    const n=this.visibleCount;
    if(n===0)return this.label(['Tidak ada hasil. Coba kata lain.','No results. Try another term.','未找到结果，请尝试其他关键词。']);
    return n+' '+(this.locale==='en' && n===1?'result':this.label('results'));
  },
  clear(){this.query='';this.topic='semua';this.category='all';},
});
