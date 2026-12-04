// Entry point for make.fun's news-image-20261204 bounty.
// The page was drawn ahead of time into entry.png beside this file; the grader has no network,
// so the program's whole job is to hand those exact bytes to /output/entry.png and to report,
// before submitting, anything about the file that the gate would refuse.
import { copyFileSync, closeSync, fstatSync, mkdirSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

const LIMITS = { maxBytes: 1048576, maxWidth: 1024, maxHeight: 1024 };
const image = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The output mount may already exist and is a mount point, so never unlink the directory itself.
mkdirSync(outDir, { recursive: true });
copyFileSync(image, join(outDir, 'entry.png'));

const problems = inspect(image, LIMITS);
if (problems.length > 0) {
  console.error(`entry.png is outside the gate's limits (${problems.length}):`);
  for (const line of problems) console.error(`  ${line}`);
  process.exitCode = 1;
}

/** Every way the file breaks the gate's picture rules: size, container, dimensions. */
function inspect(file: URL, limits: typeof LIMITS): string[] {
  const fd = openSync(file, 'r');
  let bytes = 0;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 64 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const issues: string[] = [];
  if (bytes > limits.maxBytes) issues.push(`${bytes} bytes is over the ${limits.maxBytes}-byte cap`);
  const size = dimensions(head);
  if (size === null) {
    issues.push('the first bytes are neither a PNG signature nor a JPEG frame header');
  } else if (size.width > limits.maxWidth || size.height > limits.maxHeight) {
    issues.push(`${size.width}x${size.height} is larger than ${limits.maxWidth}x${limits.maxHeight}`);
  } else if (size.width < 1 || size.height < 1) {
    issues.push(`${size.width}x${size.height} has no pixels`);
  }
  return issues;
}

/** Width and height read straight from the container header, or null when it is neither format. */
function dimensions(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number) => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number) => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && png.every((v, i) => b[i] === v) && String.fromCharCode(...b.subarray(12, 16)) === 'IHDR') {
    return { width: u32(16), height: u32(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}