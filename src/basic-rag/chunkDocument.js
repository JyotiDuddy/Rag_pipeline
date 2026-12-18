export function chunkDocument(data) {
  return data
    .split(/\r?\n\s*\r?\n/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}