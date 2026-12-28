const pairs = { server:'compute', power:'supply', network:'connect', cooling:'heat' };
export function power(load) {
  if (!Number.isFinite(load) || load < 0 || load > 100) throw new RangeError('load');
  const compute = 20 + .8 * load;
  const cooling = compute / 5;
  return {compute, cooling, other:8, total:compute + cooling + 8};
}
export function assess(answer, variant) {
  const required = {...pairs, ...(variant === 0
    ? {fault:'network', evidence:'link'}
    : {fault:'server', evidence:'capacity'})};
  return Object.keys(required).find(key => answer[key] !== required[key]) ?? null;
}
export function award(previous, answer, variant, now) {
  return previous ?? (assess(answer, variant) === null ? now : null);
}
export function compareLoad(load) {
  const base=power(25);
  const current=power(load);
  const change=key=>Number((current[key]-base[key]).toFixed(2));
  return {compute:change('compute'), cooling:change('cooling'), total:change('total')};
}
export function readyToDiagnose(answer) {
  return Object.keys(pairs).every(key=>answer[key]===pairs[key]);
}
