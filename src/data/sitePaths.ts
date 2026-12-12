export function withBase(path: string, base: string) {
  return path.startsWith('/') && !path.startsWith('//') ? `${base.replace(/\/+$/, '')}${path}` : path;
}
