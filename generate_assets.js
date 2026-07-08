const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// Ensure directories exist
const dirs = [
    'css',
    'js',
    'assets/images',
    'assets/icons',
    'assets/logo'
];

dirs.forEach(d => {
    const fullPath = path.join(__dirname, d);
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
        console.log(`Created directory: ${d}`);
    }
});

// CRC-32 Table
const crcTable = [];
for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
        if (c & 1) {
            c = 0xedb88320 ^ (c >>> 1);
        } else {
            c = c >>> 1;
        }
    }
    crcTable[n] = c;
}

function crc32(buf) {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
        crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
    const len = data.length;
    const chunk = Buffer.alloc(4 + 4 + len + 4);
    chunk.writeUInt32BE(len, 0);
    chunk.write(type, 4, 4, 'ascii');
    data.copy(chunk, 8);
    const crc = crc32(chunk.subarray(4, 8 + len));
    chunk.writeUInt32BE(crc, 8 + len);
    return chunk;
}

function makePng(width, height, color1, color2, alpha = false) {
    const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    const colorType = alpha ? 6 : 2;
    const bytesPerPixel = alpha ? 4 : 3;
    
    // IHDR
    const ihdrData = Buffer.alloc(13);
    ihdrData.writeUInt32BE(width, 0);
    ihdrData.writeUInt32BE(height, 4);
    ihdrData[8] = 8; // bit depth
    ihdrData[9] = colorType;
    ihdrData[10] = 0;
    ihdrData[11] = 0;
    ihdrData[12] = 0;
    
    const ihdrChunk = makeChunk('IHDR', ihdrData);
    
    const rowSize = width * bytesPerPixel + 1;
    const imgData = Buffer.alloc(rowSize * height);
    
    for (let y = 0; y < height; y++) {
        imgData[y * rowSize] = 0; // Filter type 0
        const t = y / (height - 1 || 1);
        for (let x = 0; x < width; x++) {
            const u = x / (width - 1 || 1);
            const idx = y * rowSize + 1 + x * bytesPerPixel;
            
            let r = Math.round(color1.r * (1 - u) + color2.r * u);
            let g = Math.round(color1.g * (1 - u) + color2.g * u);
            let b = Math.round(color1.b * (1 - u) + color2.b * u);
            let a = 255;
            
            if (alpha) {
                // Circle logo
                const cx = width / 2;
                const cy = height / 2;
                const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
                if (dist > width * 0.2 && dist < width * 0.45) {
                    r = Math.round(124 * (1 - u) + 6 * u);
                    g = Math.round(58 * (1 - u) + 182 * u);
                    b = Math.round(237 * (1 - u) + 212 * u);
                    a = 255;
                } else if (dist <= width * 0.15) {
                    r = 249;
                    g = 115;
                    b = 22;
                    a = 255;
                } else {
                    r = 0; g = 0; b = 0; a = 0;
                }
            }
            
            imgData[idx] = r;
            imgData[idx + 1] = g;
            imgData[idx + 2] = b;
            if (alpha) {
                imgData[idx + 3] = a;
            }
        }
    }
    
    const compressed = zlib.deflateSync(imgData);
    const idatChunk = makeChunk('IDAT', compressed);
    const iendChunk = makeChunk('IEND', Buffer.alloc(0));
    
    return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

const colorPrimary = { r: 124, g: 58, b: 237 }; // #7C3AED
const colorSecondary = { r: 6, g: 182, b: 212 }; // #06B6D4
const colorAccent = { r: 249, g: 115, b: 22 }; // #F97316
const colorDark = { r: 5, g: 8, b: 22 }; // #050816
const colorGrey = { r: 50, g: 55, b: 75 };

const images = [
    // Home
    { name: 'assets/images/hero-1.jpg', w: 1200, h: 800, c1: colorPrimary, c2: colorSecondary },
    { name: 'assets/images/about-1.jpg', w: 800, h: 600, c1: colorDark, c2: colorPrimary },
    { name: 'assets/images/service-1.jpg', w: 800, h: 600, c1: colorSecondary, c2: colorDark },
    { name: 'assets/images/project-1.jpg', w: 800, h: 600, c1: colorAccent, c2: colorPrimary },
    { name: 'assets/images/team-1.jpg', w: 600, h: 600, c1: colorPrimary, c2: colorGrey },

    // About
    { name: 'assets/images/about-banner.jpg', w: 1920, h: 600, c1: colorDark, c2: colorPrimary },
    { name: 'assets/images/office.jpg', w: 800, h: 600, c1: colorGrey, c2: colorDark },
    { name: 'assets/images/mission.jpg', w: 800, h: 600, c1: colorPrimary, c2: colorSecondary },
    { name: 'assets/images/vision.jpg', w: 800, h: 600, c1: colorSecondary, c2: colorAccent },
    { name: 'assets/images/team.jpg', w: 800, h: 600, c1: colorDark, c2: colorGrey },

    // Services
    { name: 'assets/images/service-banner.jpg', w: 1920, h: 600, c1: colorDark, c2: colorSecondary },
    { name: 'assets/images/service-web.jpg', w: 800, h: 600, c1: colorPrimary, c2: colorDark },
    { name: 'assets/images/service-mobile.jpg', w: 800, h: 600, c1: colorSecondary, c2: colorDark },
    { name: 'assets/images/service-uiux.jpg', w: 800, h: 600, c1: colorAccent, c2: colorDark },
    { name: 'assets/images/service-marketing.jpg', w: 800, h: 600, c1: colorPrimary, c2: colorSecondary },
    { name: 'assets/images/service-branding.jpg', w: 800, h: 600, c1: colorSecondary, c2: colorAccent },
    { name: 'assets/images/service-seo.jpg', w: 800, h: 600, c1: colorAccent, c2: colorDark },
    { name: 'assets/images/service-cloud.jpg', w: 800, h: 600, c1: colorDark, c2: colorPrimary },
    { name: 'assets/images/service-ai.jpg', w: 800, h: 600, c1: colorPrimary, c2: colorSecondary },

    // Portfolio
    { name: 'assets/images/portfolio-banner.jpg', w: 1920, h: 600, c1: colorDark, c2: colorAccent },
    { name: 'assets/images/project-2.jpg', w: 800, h: 600, c1: colorSecondary, c2: colorPrimary },
    { name: 'assets/images/project-3.jpg', w: 800, h: 600, c1: colorAccent, c2: colorDark },
    { name: 'assets/images/project-4.jpg', w: 800, h: 600, c1: colorDark, c2: colorSecondary },

    // Blog
    { name: 'assets/images/blog-banner.jpg', w: 1920, h: 600, c1: colorDark, c2: colorPrimary },
    { name: 'assets/images/blog-1.jpg', w: 800, h: 500, c1: colorPrimary, c2: colorGrey },
    { name: 'assets/images/blog-2.jpg', w: 800, h: 500, c1: colorSecondary, c2: colorGrey },
    { name: 'assets/images/blog-3.jpg', w: 800, h: 500, c1: colorAccent, c2: colorGrey },
    { name: 'assets/images/blog-4.jpg', w: 800, h: 500, c1: colorDark, c2: colorGrey },

    // Contact
    { name: 'assets/images/contact-banner.jpg', w: 1920, h: 600, c1: colorDark, c2: colorSecondary },
    { name: 'assets/images/team-support.jpg', w: 800, h: 600, c1: colorPrimary, c2: colorSecondary },
    { name: 'assets/images/map-placeholder.jpg', w: 800, h: 600, c1: colorGrey, c2: colorDark },
    { name: 'assets/images/office-interior.jpg', w: 800, h: 600, c1: colorDark, c2: colorAccent },

    // Additional
    { name: 'assets/images/team-2.jpg', w: 600, h: 600, c1: colorSecondary, c2: colorGrey },
    { name: 'assets/images/team-3.jpg', w: 600, h: 600, c1: colorAccent, c2: colorGrey },
    { name: 'assets/images/team-4.jpg', w: 600, h: 600, c1: colorDark, c2: colorGrey }
];

// Generate images
images.forEach(img => {
    const fullPath = path.join(__dirname, img.name);
    const data = makePng(img.w, img.h, img.c1, img.c2, false);
    fs.writeFileSync(fullPath, data);
    console.log(`Generated image: ${img.name}`);
});

// Generate logo
const logoPath = path.join(__dirname, 'assets/logo/logo.png');
const logoData = makePng(400, 400, colorPrimary, colorSecondary, true);
fs.writeFileSync(logoPath, logoData);
console.log(`Generated logo: assets/logo/logo.png`);

console.log('All asset generation complete.');
