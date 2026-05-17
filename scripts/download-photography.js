// Downloads curated photography from Unsplash query endpoints into public/images/photography
// NOTE: These use Unsplash's source endpoint for simple query images (royalty-free, check Unsplash terms for production use).
const https = require('https');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'public', 'images', 'photography');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const images = [
  { url: 'https://source.unsplash.com/1600x1200/?indian%20ethnic%20fashion,indian%20family', file: 'hero.jpg' },
  { url: 'https://source.unsplash.com/1200x1200/?indian%20salwar%20suit,embroidered%20salwar', file: 'women-salwar.jpg' },
  { url: 'https://source.unsplash.com/1200x1200/?indian%20kurti,kurtis%20indian', file: 'women-kurtis.jpg' },
  { url: 'https://source.unsplash.com/1200x1200/?indian%20bridal,indian%20wedding%20lehenga', file: 'women-wedding.jpg' },
  { url: 'https://source.unsplash.com/1200x1200/?indian%20kurta,kurta%20pajama', file: 'men-kurta.jpg' },
  { url: 'https://source.unsplash.com/1200x1200/?indian%20men%20festive%20wear,ethnic%20men', file: 'men-festive.jpg' },
  { url: 'https://source.unsplash.com/1200x1200/?indian%20kids%20ethnic%20wear,kids%20kurta', file: 'kids-wear.jpg' },
  { url: 'https://source.unsplash.com/1200x800/?diwali,indian%20festival,lehenga', file: 'diwali.jpg' },
  { url: 'https://source.unsplash.com/1200x800/?eid,indian%20festive%20wear', file: 'eid.jpg' },
  { url: 'https://source.unsplash.com/1200x800/?indian%20wedding,bridal%20lehenga', file: 'wedding.jpg' },
  { url: 'https://source.unsplash.com/1200x800/?indian%20family%20festival,ethnic%20family', file: 'family.jpg' },
  { url: 'https://source.unsplash.com/1200x800/?indian%20party%20wear,ethnic%20party', file: 'party.jpg' },
  { url: 'https://source.unsplash.com/1200x800/?casual%20kurta,indian%20daily%20wear', file: 'daily.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?indian%20lehenga,embroidered%20lehenga', file: 'trending-1.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?ivory%20kurta,kurta%20set%20indian', file: 'trending-2.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?anarkali%20indian,anarkali%20dress', file: 'trending-3.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?kids%20kurta%20set,children%20ethnic', file: 'trending-4.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?saree%20fabric,embroidered%20fabric', file: 'fabric-texture.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?indian%20boutique,ethnic%20boutique', file: 'gallery-1.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?editorial%20indian%20fashion,indian%20photoshoot', file: 'gallery-2.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?indian%20festival%20fashion,festival%20clothes', file: 'gallery-3.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?ethnic%20photoshoot%20india,indian%20campaign', file: 'gallery-4.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?boutique%20store%20india,shop%20interior', file: 'gallery-5.jpg' },
  { url: 'https://source.unsplash.com/800x1000/?cultural%20fashion%20india,traditional%20clothes', file: 'gallery-6.jpg' },
];

function download(url, filepath, redirects = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        if (redirects >= 10) {
          return reject(new Error('Too many redirects'));
        }
        return resolve(download(res.headers.location, filepath, redirects + 1));
      }

      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}`));
      }

      const contentType = res.headers['content-type'] || '';
      if (!contentType.startsWith('image/')) {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => { body += chunk; });
        res.on('end', () => reject(new Error(`Invalid image response: ${contentType}`)));
        return;
      }

      const stream = fs.createWriteStream(filepath);
      res.pipe(stream);
      stream.on('finish', () => stream.close(resolve));
      stream.on('error', reject);
    }).on('error', reject);
  });
}

(async () => {
  console.log('Downloading photography into', outDir);
  for (const img of images) {
    const outPath = path.join(outDir, img.file);
    try {
      await download(img.url, outPath);
      console.log('Saved', img.file);
    } catch (err) {
      console.error('Failed', img.file, err.message || err);
    }
  }
  console.log('Done. Review images and confirm licensing for production use.');
})();
