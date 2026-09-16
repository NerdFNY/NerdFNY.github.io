const fs = require('fs');

const geo = JSON.parse(fs.readFileSync('images/world.geojson', 'utf8'));
const W = 1200;
const H = 520;
const fx = longitude => (longitude + 180) / 360 * W;
const fy = latitude => (90 - latitude) / 180 * H;
const ring = points => points.map((point, index) => {
  const command = index ? 'L' : 'M';
  return `${command}${fx(point[0]).toFixed(2)} ${fy(point[1]).toFixed(2)}`;
}).join(' ') + ' Z';
const featurePath = feature => feature.geometry.type === 'Polygon'
  ? feature.geometry.coordinates.map(ring).join(' ')
  : feature.geometry.coordinates.map(polygon => polygon.map(ring).join(' ')).join(' ');
const paths = geo.features.map(feature => `<path d="${featurePath(feature)}"/>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">World map</title><desc id="desc">A local world map outline used as a visitor origins fallback.</desc><rect width="${W}" height="${H}" fill="#f8fafc"/><g fill="#dfe9f1" stroke="#b9cad7" stroke-width="1.2" stroke-linejoin="round">${paths}</g><path d="M0 260H1200" stroke="#e7eef3" stroke-width="1"/><path d="M600 0V520" stroke="#e7eef3" stroke-width="1"/></svg>`;

fs.writeFileSync('images/world-map.svg', svg);
console.log(`features=${geo.features.length} bytes=${svg.length}`);
