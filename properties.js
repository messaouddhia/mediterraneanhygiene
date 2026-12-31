// One entry per property. location: [longitude, latitude]. outline: [[lon,lat],...]. null = not known yet.
window.PROPERTIES = [{
  id: 's0', name: 'Studio S+0', address: null, location: null, outline: null, height: 3,
  rooms: 'S+0 (studio)', surface: null, price: null,
  description: 'Studio meublé : salon, cuisine, coin nuit séparé par des rideaux, salle d’eau.',
  phone: '+216 26 607 037', photos: [1,2,3,4,5,6,7,8,9].map(n => `s0-${n}.jpg`)
}];
// Optional: a Google Map Tiles API key enables Google's 3D tiles where Google has 3D coverage.
window.GOOGLE_KEY = '';
