const newman = require('newman');
const CryptoJS = require('crypto-js');

// Make CryptoJS globally available to pre-request scripts
global.CryptoJS = CryptoJS;

newman.run({
  collection: require('./BRI.postman_collection.json'),
  environment: require('./FASPAY.postman_environment.json'),
  folder: 'Success payment',
  reporters: ['htmlextra'],
  reporter: {
    htmlextra: {
      export: 'customReport.html',
      darkTheme: true
    }
  },
  insecure: true
}, function (err, summary) {
  if (err) { throw err; }
  console.log('✅ Collection run complete!');
  if (summary.run.failures.length) {
    console.error('❌ Test failures detected!');
  }
});
