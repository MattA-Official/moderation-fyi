// Example searches for the large search box. Short enough to fit at 320px.
const placeholders = [
  'Try ‘server rules’',
  'Try ‘welcome message’',
  'Try ‘ban appeal’',
  'Try ‘slowmode’',
  'Try ‘removal reasons’',
]

/**
 * A different example on each page load. The pick is made once during
 * server rendering and sent to the browser in the payload with useState, so
 * hydration always matches.
 */
export function useSearchPlaceholder() {
  return useState('search-placeholder', () => placeholders[Math.floor(Math.random() * placeholders.length)]!)
}
