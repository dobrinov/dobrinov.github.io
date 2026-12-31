// What the film on /tools/schema/ shows: schema's own viewer on its example database. project.sh opens it and says how to run this.
// Run both again when schema's look changes.
import { steps } from '../steps.mjs';

const page = (query, ...list) => ({ page: `http://127.0.0.1:5491/${query}`, data: { do: [['wait', 900], ...list] } });
const show = [['type', '#fb-input', 'tasks'], ['key', 'Enter', '#fb-input'], ['wait', 500]];
const design = [...show, ['click', '[data-mode=design]'], ['type', '#design-new-name', 'Task labels'], ['click', '#design-start'], ['wait', 400]];
const cell = (sec, i, f) => `#table-editor [data-sec=${sec}][data-i="${i}"][data-f=${f}]`;
const labels = [...design, ['click', '#design-new-table'], ['type', '#table-editor [data-f=name]', 'task_labels'],
  ...[['task_id', 'bigint'], ['name', 'varchar'], ['color', 'varchar(7)']].flatMap(([name, type], i) => [['click', '[data-add=columns]'], ['js', `window.at=document.querySelectorAll('#table-editor [data-sec=columns][data-f=name]').length-1; window.set=(f,v)=>{const e=document.querySelector('#table-editor [data-sec=columns][data-i="'+at+'"][data-f='+f+']'); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}; set('name','${name}'); set('type','${type}');`]]),
  ['click', '[data-add=fks]'], ['type', cell('fks', 0, 'columns'), 'task_id'], ['type', cell('fks', 0, 'ref'), 'tasks'], ['js', 'document.activeElement.blur()']];
// The film points at this column, so it gets a name in the saved screen.
const spot = ['js', "[...document.querySelectorAll('#canvas svg text')].find((t) => t.textContent.trim() === 'priority').setAttribute('data-spot', 'priority')"];
const comment = [['click', '#tool-comment'], ['click', '#canvas svg text', 'priority'], ['wait', 300]];
const DIFF = '?mode=compare&base=main&compare=HEAD';
export default {
  out: '../../public/tools/schema/schema.shots.js',
  defaults: { size: [1280, 720], drop: ['#hint'], after: steps, wait: 700 },
  shots: {
    all: page(''),
    focus: page('', ['type', '#fb-input', 'tasks'], ['key', 'Enter', '#fb-input']),
    display: page('', ['type', '#fb-input', 'tasks'], ['key', 'Enter', '#fb-input'], ['click', '#display-btn']),
    diff: page(DIFF, spot),
    near: page(DIFF, ['key', ']']),
    table: page(DIFF, ['click', '.lrow', 'tasks']),
    exporting: page(DIFF, ['click', '#export-btn']),
    design: page('', ...design),
    'new-table': page('', ...labels),
    made: page('', ...labels, ['click', '#table-editor [data-act=save]'], ['wait', 600], ['js', 'document.querySelector("#details .close").click()'], ['wait', 300], ['key', 'f', 'body']),
    handed: page('', ...labels, ['click', '#table-editor [data-act=save]'], ['wait', 600], ['js', 'document.querySelector("#details .close").click(); navigator.clipboard.writeText=async()=>{}'], ['wait', 300], ['key', 'f', 'body'], ['click', '[data-dexp=prompt]'], ['wait', 400]),
    comment: page(DIFF, ...comment),
    commented: page(DIFF, ...comment, ['type', '#comment-text', 'Is smallint enough here?'], ['click', '[data-cact=save]'], ['wait', 300]),
  },
};
