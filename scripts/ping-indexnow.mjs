// scripts/ping-indexnow.mjs
// Pings the IndexNow API (Bing, Yandex, Seznam, Naver) with all core URLs for instant search engine indexing.

const HOST = 'mortgage.socialninjas.in';
const KEY = '8f7f1ad4b9714ebca808d4b3c95e1d90';
const KEY_LOCATION = `https://${HOST}/8f7f1ad4b9714ebca808d4b3c95e1d90.txt`;

const blogs = [
  'how-mortgage-works',
  'mortgage-vs-rent',
  'how-to-pay-off-mortgage-early',
  'pmi-explained',
  'first-time-home-buyer-guide',
  'mortgage-refinance-guide',
  'mortgage-interest-deduction',
  'down-payment-strategies',
  '15-vs-30-year-mortgage',
  'home-equity-loan-vs-heloc',
  'mortgage-points-explained',
  'mortgage-pre-approval-guide',
  'mortgage-closing-costs-explained',
  'adjustable-rate-mortgage-guide',
  'how-to-improve-credit-score-for-mortgage',
  'nyc-mortgage-calculator-guide',
  'fha-vs-conventional-loan',
  'debt-to-income-ratio-mortgage',
  'va-loan-complete-guide',
  'how-mortgage-amortization-works'
];

const cities = [
  'austin-tx', 'miami-fl', 'phoenix-az', 'denver-co', 'nashville-tn',
  'seattle-wa', 'los-angeles-ca', 'san-francisco-ca', 'new-york-ny', 'chicago-il',
  'charlotte-nc', 'raleigh-nc', 'dallas-tx', 'houston-tx', 'atlanta-ga',
  'tampa-fl', 'orlando-fl', 'san-diego-ca', 'portland-or', 'minneapolis-mn',
  'columbus-oh', 'indianapolis-in', 'kansas-city-mo', 'memphis-tn', 'louisville-ky',
  'san-antonio-tx', 'jacksonville-fl', 'oklahoma-city-ok', 'pittsburgh-pa', 'st-louis-mo'
];

const urls = [
  `https://${HOST}/`,
  `https://${HOST}/affordability/`,
  `https://${HOST}/refinance/`,
  `https://${HOST}/blog/`,
  `https://${HOST}/about/`,
  `https://${HOST}/privacy/`,
  ...blogs.map(b => `https://${HOST}/blog/${b}/`),
  ...cities.map(c => `https://${HOST}/affordability/${c}/`)
];

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls
};

console.log(`Submitting ${urls.length} URLs to IndexNow API...`);

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8'
    },
    body: JSON.stringify(payload)
  });

  console.log(`IndexNow Response status: ${res.status} ${res.statusText}`);
  if (res.ok || res.status === 200 || res.status === 202) {
    console.log('✅ Successfully submitted all URLs to IndexNow!');
  } else {
    const text = await res.text();
    console.warn('⚠️ IndexNow response details:', text);
  }
} catch (err) {
  console.error('❌ Failed to ping IndexNow:', err.message);
}
