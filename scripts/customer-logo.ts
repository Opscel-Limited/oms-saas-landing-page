// Turns a customer's logo (any background) into the two flat versions the
// "Trusted by" strip uses: <slug>-white.webp (dark band) and <slug>-grey.webp
// (light pages). Background = the corner colour, removed by distance; every
// remaining pixel becomes one colour, keeping its edge softness as alpha.
//
//   npx tsx scripts/customer-logo.ts ~/Downloads/synergy.png synergy-fire
//
// Then set logo: '/images/customers/<slug>' in src/data/customers.ts.
import sharp from 'sharp';
import path from 'node:path';

const [src, slug] = process.argv.slice(2);
if (!src || !slug) {
    console.error('usage: npx tsx scripts/customer-logo.ts <image> <slug>');
    process.exit(1);
}

const TOLERANCE = 60; // colour distance treated as background
const SOFT = 40; // ramp above tolerance, for anti-aliased edges

(async () => {
    const img = sharp(src).ensureAlpha().trim({ threshold: 10 });
    const { data, info } = await img.resize({ height: 240, withoutEnlargement: true }).raw().toBuffer({ resolveWithObject: true });
    const [r0, g0, b0] = [data[0], data[1], data[2]]; // top-left corner = background
    const out = (rgb: [number, number, number]) => {
        const buf = Buffer.alloc(info.width * info.height * 4);
        for (let i = 0; i < info.width * info.height; i++) {
            const [r, g, b, a] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2], data[i * 4 + 3]];
            const d = Math.sqrt((r - r0) ** 2 + (g - g0) ** 2 + (b - b0) ** 2);
            const keep = a === 0 ? 0 : Math.max(0, Math.min(1, (d - TOLERANCE) / SOFT)) * (a / 255);
            buf[i * 4] = rgb[0]; buf[i * 4 + 1] = rgb[1]; buf[i * 4 + 2] = rgb[2];
            buf[i * 4 + 3] = Math.round(keep * 255);
        }
        return sharp(buf, { raw: { width: info.width, height: info.height, channels: 4 } }).trim().webp({ quality: 90 });
    };
    const dir = path.join('public/images/customers');
    await out([255, 255, 255]).toFile(path.join(dir, `${slug}-white.webp`));
    await out([90, 90, 90]).toFile(path.join(dir, `${slug}-grey.webp`));
    console.log(`wrote ${dir}/${slug}-white.webp and -grey.webp`);
})();
