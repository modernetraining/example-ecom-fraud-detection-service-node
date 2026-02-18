'use strict';

var ServiceClient = require('@example-ecom/rest-client');
var url = require('url');

var baseUrl = process.env.RISK_SCORE_SERVICE_URL || 'http://localhost:3086';
var parsedBase = url.parse(baseUrl);
if (!parsedBase.hostname) {
  throw new Error('Invalid risk score service URL');
}
var client = new ServiceClient(baseUrl, function() {
  return Promise.resolve(process.env.SERVICE_TOKEN || 'demo-token');
});

function assessRisk(amount) {
  return client.post('/api/risk/assess', { amount: amount });
}

module.exports = { assessRisk: assessRisk };
