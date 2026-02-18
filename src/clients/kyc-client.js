'use strict';

var ServiceClient = require('@example-ecom/rest-client');
var url = require('url');

var baseUrl = process.env.KYC_SERVICE_URL || 'http://localhost:3085';
var parsedBase = url.parse(baseUrl);
if (!parsedBase.hostname) {
  throw new Error('Invalid KYC service URL');
}
var client = new ServiceClient(baseUrl, function() {
  return Promise.resolve(process.env.SERVICE_TOKEN || 'demo-token');
});

function checkCustomer(customerId) {
  return client.post('/api/kyc/check', { customerId: customerId });
}

module.exports = { checkCustomer: checkCustomer };
