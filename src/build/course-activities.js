import { jsx, jsxs } from 'react/jsx-runtime';
import { lessonCopy, promptCases } from '../content/prompt-lesson.js';
import { promptChinese } from '../content/prompt-lesson-chinese.js';
import { gridCaseResults, gridCaseSource } from '../content/grid-case.js';
import { inferenceTasks } from '../content/education-data.js';

const media = {
  servers: ['home-energy.webp', 'Derrick Coetzee', 'Front_of_server_racks_at_NERSC.jpg'],
  cooling: ['home-water.webp', 'Derrick Coetzee', 'Marley_cooling_tower_at_NERSC_(1).jpg'],
  grid: ['articles/electricity-grid.webp', 'Novoklimov', 'Electricity_pylon_File_002.jpg'],
  students: ['students-computer.webp', 'Bright Kwame Ayisi', 'Students_using_a_computer.jpg'],
};
const energy = id => inferenceTasks.find(task => task.id === id).energy;
const comparisons = {
  tasks: {
    values: [energy('text'), energy('image')], unit: 'kWh',
    names: [['Teks', 'Text', '文本'], ['Gambar', 'Images', '图片']],
    source: ['Luccioni et al. · Table 2', 'https://arxiv.org/pdf/2311.16863#page=6'],
  },
  water: {
    values: [66, 800], approximate: [1],
    unit: ['miliar L', 'billion L', '十亿升'],
    names: [['Langsung', 'Onsite', '现场'], ['Dari penyediaan listrik', 'From electricity supply', '供电环节']],
    source: ['Berkeley Lab · 2024', 'https://escholarship.org/content/qt32d6m0d1/qt32d6m0d1.pdf#page=56'],
  },
  sector: {
    values: [485, 950], unit: 'TWh',
    names: [['Estimasi 2025', '2025 estimate', '2025 年估算'], ['Proyeksi 2030', '2030 projection', '2030 年预测']],
    source: ['IEA · CC BY 4.0', 'https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary'],
  },
};

export function courseActivities(locale, copy, suffix) {
  const column = ['id', 'en', 'zh-CN'].indexOf(locale);
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
  const charts = (names, values, unit, scale, display = value => format.format(value)) =>
    jsx('ol', {
      className: 'lesson-chart-rows',
      children: values.map((value, index) => jsxs('li', {
        children: [
          jsxs('div', { children: [jsx('span', { children: names[index] }), jsx('strong', { 'data-chart-value': '', children: display(value, index) + ' ' + unit })] }),
          jsx('div', { className: 'lesson-chart-track', 'aria-hidden': true, children: jsx('span', { 'data-chart-bar': '', style: { width: (value / scale * 100) + '%' } }) }),
        ],
      }, index)),
    });

  return {
    Playground({scenario}) {
      const data=promptCases[scenario];
      const text=pair=>column===2?promptChinese.get(pair[0]):pair[column];
      const hints=Object.fromEntries(Object.entries({...lessonCopy,...data.hints}).map(([key,pair])=>[key,text(pair)]));
      const sample=data.example?.map(text) ?? [
        ['Peminjaman dibuka Jumat pukul 14.00–16.00 di aula, bawalah kartu anggota. Batas jumlah buku belum diumumkan.',
         'Bring your membership card to the hall on Friday from 2 to 4 p.m. The borrowing limit has not been announced.',
         '请于周五 14:00 至 16:00 携会员卡到礼堂借书。借阅数量上限尚未公布。'][column]
      ];
      return jsxs('form',{className:'lesson-check','data-playground':scenario,'data-hints':JSON.stringify(hints),children:[
        jsx('blockquote',{children:text(data.source)}),
        jsxs('fieldset',{children:[
          jsx('legend',{children:text(data.task)}),
          ...Object.entries(data.choices).map(([id,pair])=>jsxs('label',{children:[
            jsx('input',{type:'checkbox',value:id}),jsx('span',{children:text(pair)})
          ]},id))
        ]}),
        jsx('output',{'aria-label':text(lessonCopy.preview)}),
        jsx('button',{type:'submit',className:'ui-action',children:copy.check}),
        jsx('p',{'data-lesson-feedback':'',role:'status'}),
        jsxs('div',{hidden:true,'data-sample':'',children:[
          jsx('strong',{children:text(lessonCopy.example)}),
          ...sample.map((line,i)=>jsx('p',{children:line},i))
        ]})
      ]});
    },
    Decision({id,steps,success}) {
      if(!steps.length || steps.some(s=>s.options.length!==s.feedback.length || !s.feedback.includes(''))) {
        throw new Error('Invalid decision: '+id);
      }
      return jsxs('form',{className:'lesson-check decision', 'data-decision':id,children:[
        ...steps.map(({prompt,options,feedback},i)=>jsxs('label',{children:[
          prompt, jsxs('select',{name:'choice-'+i,required:true,children:[
            jsx('option',{value:'',children:'—'}),
            ...options.map((text,j)=>jsx('option',{value:String(j),'data-hint':feedback[j],children:text},j))
          ]})
        ]},i)),
        jsx('button',{type:'submit',className:'ui-action',children:copy.check}),
        jsx('p',{'data-lesson-feedback':'','data-success':success,role:'status'}),
      ]});
    },
    Picture({ name, alt, caption }) {
      const [file, credit, source] = media[name];
      return jsxs('figure', { className: 'lesson-photo', children: [
        jsx('img', { src: '/assets/images/education/' + file, alt, loading: 'lazy' }),
        jsxs('figcaption', { children: [caption + ' ', jsx('a', { href: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(source), children: credit + ' · CC0 1.0' })] }),
      ] });
    },
    Compare({ name, caption }) {
      const { names, values, unit, source, approximate = [] } = comparisons[name];
      return jsxs('figure', { className: 'lesson-chart', children: [
        charts(names.map(names => names[column]), values, Array.isArray(unit) ? unit[column] : unit, Math.max(...values),
          (value, index) => (approximate.includes(index) ? '≈ ' : '') + format.format(value)),
        jsxs('figcaption', { children: [caption + ' ', jsx('a', { href: source[1], children: source[0] })] }),
      ] });
    },
    Grid() {
      const scenarios = [gridCaseResults(1), gridCaseResults(0.5), gridCaseResults(1, 2)];
      const scale = Math.max(...scenarios.flat().map(row => row.grams));
      const names = ['Jakarta', ['Singapura', 'Singapore', '新加坡'][column]];
      return jsxs('details', {
        className: 'lesson-grid lesson-chart',
        'data-chart-scale': scale,
        children: [
          jsx('summary', { children: copy.compare }),
          jsxs('label', { children: [copy.scenario, jsx('select', { 'data-grid-scenario': '', children: scenarios.map(rows =>
            jsx('option', { value: JSON.stringify(rows.map(row => row.grams)), children: rows.map((row, index) =>
              names[index] + ' ' + format.format(row.energy) + ' kWh').join(' · ') }, rows[0].energy + '/' + rows[1].energy)) })] }),
          jsxs('figure', { children: [
            charts(names, scenarios[0].map(row => row.grams), 'g CO₂e', scale),
            jsxs('figcaption', { children: [
              copy.gridNote + ' ',
              scenarios[0].map(({ factor }, index) => names[index] + ' ' + format.format(factor) + ' g CO₂e/kWh').join(' · ') + '. ',
              jsx('a', { href: gridCaseSource, children: 'Google Cloud · 2024' }),
            ] }),
          ] }),
          jsx('p', { className: 'lesson-chart-announcement', role: 'status', 'data-chart-status': '' }),
        ],
      });
    },
    Check({ id, prompt, options, correct, success, retry, build = false }) {
      const group = id + suffix;
      return jsxs('form', {
        className: 'lesson-check',
        'data-lesson-key': id,
        'data-lesson-check': JSON.stringify(Array.isArray(correct) ? correct : [correct]),
        children: [
          jsxs('fieldset', { children: [
            jsx('legend', { children: prompt }),
            options.map((option, index) => jsxs('label', { children: [
              jsx('input', { type: Array.isArray(correct) ? 'checkbox' : 'radio', name: group, value: index, required: !Array.isArray(correct) }),
              jsx('span', { children: option }),
            ] }, index)),
          ] }),
          build && jsx('output', { 'data-built-prompt': '', role: 'status', 'aria-label': copy.preview }),
          jsx('button', { className: 'ui-action', type: 'submit', children: copy.check }),
          jsx('p', { 'data-lesson-feedback': '', 'data-success': success, 'data-retry': retry, role: 'status' }),
        ],
      });
    },
  };
}
