import type { Product } from './data';

/** Build a simple Markov chain from product tags.
 * State = a tag; Transition probability to other tags weighted by co-occurrence.
 * Then pick next products whose tags contain next tag. */
export function buildMarkov(products: Product[]) {
  const tagCounts: Record<string, number> = {};
  const transitions: Record<string, Record<string, number>> = {};

  for (const p of products) {
    for (let i = 0; i < p.tags.length - 1; i++) {
      const a = p.tags[i], b = p.tags[i+1];
      tagCounts[a] = (tagCounts[a] || 0) + 1;
      transitions[a] = transitions[a] || {};
      transitions[a][b] = (transitions[a][b] || 0) + 1;
    }
  }

  // Normalize to probabilities
  const probs: Record<string, Record<string, number>> = {};
  for (const a in transitions) {
    const total = Object.values(transitions[a]).reduce((s,n)=>s+n,0);
    probs[a] = {};
    for (const b in transitions[a]) probs[a][b] = transitions[a][b] / total;
  }
  return { probs };
}

export function recommendByMarkov(current: Product, products: Product[], n = 3): Product[] {
  const { probs } = buildMarkov(products);
  const seed = current.tags[0];
  const nexts = probs[seed] ? Object.entries(probs[seed]).sort((a,b)=>b[1]-a[1]).map(([t])=>t) : [];
  const picked: Product[] = [];
  for (const t of nexts) {
    for (const p of products) {
      if (p.id !== current.id && p.tags.includes(t) && !picked.find(x=>x.id===p.id)) {
        picked.push(p);
        break;
      }
    }
    if (picked.length >= n) break;
  }
  // fallback: fill with others
  for (const p of products) {
    if (picked.length>=n) break;
    if (p.id !== current.id && !picked.find(x=>x.id===p.id)) picked.push(p);
  }
  return picked.slice(0,n);
}
