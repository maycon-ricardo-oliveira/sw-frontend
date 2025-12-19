export function extractId(url: string): string {
  const match = url.match(/\/(people|films)\/(\d+)/);
  return match ? match[2] : '';
}