export function responseSeconds(networkMs: number, queueMs: number, firstMs: number, remaining: number, tokensPerSecond: number) {
  return (networkMs + queueMs + firstMs) / 1000 + remaining / tokensPerSecond;
}

// Illustrative, separate prefill and decode workers. Our prompt arrives last.
export function promptJourney(users: number, batch: number) {
  const earlier = Math.floor((users - 1) / batch);
  const occupied = users - earlier * batch;
  const wait = earlier * 300;
  const first = 40 + wait + 300;
  const end = Math.round(responseSeconds(40, wait, 300, 200, 50) * 1000);
  return { occupied, wait, times: [0, 30, 40, 40 + wait, first, end] };
}
