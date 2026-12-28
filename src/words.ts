export type WordCategory = 'english' | 'code' | 'quotes';

const ENGLISH_WORDS = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'it',
  'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this',
  'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or',
  'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so',
  'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when',
  'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take', 'people',
  'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other', 'than',
  'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also', 'back',
  'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way', 'even',
  'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us', 'great',
  'between', 'need', 'large', 'often', 'hand', 'high', 'place', 'hold', 'turn', 'follow',
  'act', 'why', 'ask', 'change', 'went', 'light', 'kind', 'off', 'house', 'picture',
  'try', 'again', 'animal', 'point', 'world', 'near', 'build', 'self', 'earth', 'father',
  'head', 'stand', 'own', 'page', 'should', 'country', 'found', 'answer', 'school', 'grow',
  'study', 'still', 'learn', 'plant', 'cover', 'food', 'sun', 'four', 'thought', 'let',
  'keep', 'eye', 'never', 'last', 'door', 'city', 'tree', 'cross', 'since', 'hard',
  'start', 'might', 'story', 'saw', 'far', 'sea', 'draw', 'left', 'late', 'run',
  'while', 'press', 'close', 'night', 'real', 'life', 'few', 'north', 'open', 'seem',
  'together', 'next', 'white', 'children', 'begin', 'got', 'walk', 'example', 'ease', 'paper',
  'always', 'music', 'those', 'both', 'mark', 'book', 'letter', 'until', 'mile', 'river',
  'car', 'feet', 'care', 'second', 'group', 'carry', 'took', 'rain', 'eat', 'room',
  'friend', 'began', 'idea', 'fish', 'mountain', 'stop', 'once', 'base', 'hear', 'horse',
  'cut', 'sure', 'watch', 'color', 'face', 'wood', 'main', 'enough', 'plain', 'ready',
  'above', 'ever', 'red', 'list', 'though', 'feel', 'talk', 'bird', 'soon', 'body',
  'family', 'direct', 'pose', 'leave', 'song', 'measure', 'state', 'product', 'black', 'short',
  'class', 'wind', 'question', 'happen', 'complete', 'ship', 'area', 'half', 'rock', 'order',
  'fire', 'south', 'problem', 'piece', 'told', 'knew', 'pass', 'farm', 'top', 'whole',
  'space', 'heard', 'best', 'hour', 'better', 'true', 'during', 'hundred', 'remember', 'step',
  'early', 'west', 'ground', 'interest', 'reach', 'fast', 'sing', 'listen', 'table', 'travel',
  'less', 'morning', 'simple', 'several', 'vowel', 'toward', 'pattern', 'slow', 'center', 'love',
  'person', 'money', 'serve', 'appear', 'road', 'map', 'science', 'rule', 'govern', 'pull',
  'cold', 'notice', 'voice', 'fall', 'power', 'town', 'fine', 'certain', 'fly', 'unit',
  'lead', 'cry', 'dark', 'machine', 'note', 'wait', 'plan', 'figure', 'star', 'box',
  'field', 'rest', 'correct', 'able', 'pound', 'done', 'beauty', 'drive', 'stood', 'contain',
  'front', 'teach', 'week', 'final', 'gave', 'green', 'quick', 'develop', 'sleep', 'warm',
  'free', 'minute', 'strong', 'special', 'mind', 'behind', 'clear', 'tail', 'produce', 'fact',
  'street', 'inch', 'lot', 'nothing', 'course', 'stay', 'wheel', 'full', 'force', 'blue',
  'object', 'decide', 'surface', 'deep', 'moon', 'island', 'foot', 'system', 'busy', 'test',
  'record', 'boat', 'common', 'gold', 'possible', 'plane', 'age', 'dry', 'wonder', 'laugh',
];

const CODE_WORDS = [
  'const', 'let', 'function', 'return', 'async', 'await', 'interface', 'type',
  'export', 'import', 'default', 'class', 'extends', 'implements', 'readonly', 'private',
  'public', 'static', 'promise', 'resolve', 'reject', 'boolean', 'string', 'number',
  'undefined', 'null', 'symbol', 'bigint', 'object', 'array', 'record', 'partial',
  'required', 'omit', 'pick', 'typeof', 'keyof', 'infer', 'never', 'unknown',
  'module', 'bundle', 'compiler', 'runtime', 'closure', 'callback', 'event', 'listener',
  'element', 'document', 'window', 'query', 'selector', 'render', 'state', 'effect',
  'component', 'props', 'context', 'reducer', 'dispatch', 'action', 'payload', 'middleware',
  'router', 'endpoint', 'request', 'response', 'headers', 'status', 'socket', 'stream',
  'buffer', 'schema', 'index', 'cursor', 'cache', 'worker', 'thread', 'memory',
  'syntax', 'parser', 'token', 'binary', 'deploy', 'docker', 'commit', 'branch',
  'merge', 'rebase', 'origin', 'remote', 'config', 'plugin', 'script', 'package',
];

const QUOTES = [
  'Simplicity is prerequisite for reliability and clarity in every system we build.',
  'Programs must be written for people to read and only incidentally for machines to execute.',
  'First solve the problem, then write the code that expresses the solution cleanly.',
  'Good design is as little design as possible, leaving only what truly serves the user.',
  'Fast feedback loops turn difficult engineering problems into steady, joyful progress.',
  'Clean code always looks like it was written by someone who genuinely cares about craft.',
  'Make it work, make it right, and then make it fast without sacrificing readability.',
  'The best performance improvement is the transition from the nonworking state to the working state.',
  'Every great developer you know got there by solving problems they were unqualified to solve until they actually did it.',
  'Measuring programming progress by lines of code is like measuring aircraft building progress by weight.',
];

function randomItem<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateWords(category: WordCategory, count: number): string[] {
  if (category === 'quotes') {
    const words: string[] = [];
    let lastQuote = '';
    while (words.length < count) {
      let quote = randomItem(QUOTES);
      if (quote === lastQuote && QUOTES.length > 1) {
        quote = randomItem(QUOTES);
      }
      lastQuote = quote;
      words.push(...quote.split(' '));
    }
    return words.slice(0, count);
  }

  const bank = category === 'code' ? CODE_WORDS : ENGLISH_WORDS;
  const result: string[] = [];
  let prev = '';

  for (let i = 0; i < count; i++) {
    let next = randomItem(bank);
    if (next === prev) {
      next = randomItem(bank);
    }
    result.push(next);
    prev = next;
  }

  return result;
}
