// Turns a customer's logo into the two flat versions the "Trusted by" strip
// uses: <slug>-white.webp (dark band) and <slug>-grey.webp (light pages).
//
//   npx tsx scripts/customer-logo.ts <image> <slug> [--crop x,y,w,h] [--tolerance n]
//
// Background: a transparent PNG keeps its alpha; an opaque image treats the
// top-left corner colour as background and removes it by colour distance.
// Every remaining pixel becomes one colour, edge softness kept as alpha.
// --crop cuts the logo out first (e.g. a logo printed on a product shape).
// --tolerance (default 60) raised drops light grey lines around the logo.
// Prints the trimmed size: put it in src/data/customers.ts (w, h), which the
// strip uses to give every logo the same visual weight.
import sharp from 'sharp';
import path from 'node:path';

const args = process.argv.slice(2);
const [src, slug] = args;
const cropArg = args.includes('--crop') ? args[args.indexOf('--crop') + 1] : null;
const tolArg = args.includes('--tolerance') ? Number(args[args.indexOf('--tolerance') + 1]) : null;
if (!src || !slug) {
    console.error('usage: npx tsx scripts/customer-logo.ts <image> <slug> [--crop x,y,w,h] [--tolerance n]');
    process.exit(1);
}

const TOLERANCE = tolArg ?? 60; // colour distance treated as background
const SOFT = 40; // ramp above tolerance, for anti-aliased edges

(async () => {
    let img = sharp(src).ensureAlpha();
    if (cropArg) {
        const [left, top, width, height] = cropArg.split(',').map(Number);
        img = sharp(await img.extract({ left, top, width, height }).png().toBuffer());
    }
    const { data, info } = await img.resize({ height: 320, withoutEnlargement: true }).raw().toBuffer({ resolveWithObject: true });
    const transparentBg = data[3] < 10;
    const [r0, g0, b0] = [data[0], data[1], data[2]];
    const out = (rgb: [number, number, number]) => {
        const buf = Buffer.alloc(info.width * info.height * 4);
        for (let i = 0; i < info.width * info.height; i++) {
            const [r, g, b, a] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2], data[i * 4 + 3]];
            let keep: number;
            if (transparentBg) keep = a / 255;
            else {
                const d = Math.sqrt((r - r0) ** 2 + (g - g0) ** 2 + (b - b0) ** 2);
                keep = Math.max(0, Math.min(1, (d - TOLERANCE) / SOFT)) * (a / 255);
            }
            buf[i * 4] = rgb[0]; buf[i * 4 + 1] = rgb[1]; buf[i * 4 + 2] = rgb[2];
            buf[i * 4 + 3] = Math.round(keep * 255);
        }
        return sharp(buf, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({ threshold: 1 }).webp({ quality: 90 });
    };
    const dir = 'public/images/customers';
    const white = await out([255, 255, 255]).toFile(path.join(dir, `${slug}-white.webp`));
    await out([90, 90, 90]).toFile(path.join(dir, `${slug}-grey.webp`));
    console.log(`${slug}: w ${white.width} h ${white.height}`);
})();
