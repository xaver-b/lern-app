declare module 'virtual:inhalt';
declare module 'markdown-it-container';
declare module 'markdown-it-texmath';
declare module '*.css';
declare module '*?raw' { const s: string; export default s; }
declare module "*/farbe.mjs" { export function farbe(code: string): string }
