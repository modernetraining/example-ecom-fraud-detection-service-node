'use strict';

var ApiResponse = require('@example-ecom/common').ApiResponse;
var schemas = require('@example-ecom/common').schemas;
var kycClient = require('../clients/kyc-client');
var riskClient = require('../clients/risk-client');
var cryptoUtils = require('@example-ecom/common').cryptoUtils;
var logger = require('../config/logger');

function checkFraud(req, res, next) {
  var validation = schemas.fraudCheckRequestSchema.validate(req.body);
  if (validation.error) {
    return res.status(400).json(ApiResponse.error(validation.error.message));
  }

  var customerId = req.body.customerId;
  var amount = req.body.amount;

  logger.info('Fraud check for customer ' + customerId + ', amount: ' + amount);

  kycClient.checkCustomer(customerId)
    .then(function(kycResponse) {
      if (!kycResponse.data || kycResponse.data.status !== 'ALLOW') {
        return res.json(ApiResponse.success({
          status: 'BLOCKED',
          reason: 'KYC check failed'
        }));
      }

      return riskClient.assessRisk(amount)
        .then(function(riskResponse) {
          if (riskResponse.data && riskResponse.data.hash) {
            var expectedHash = cryptoUtils.hashData(JSON.stringify({ amount: riskResponse.data.amount, riskScore: riskResponse.data.riskScore }));
            logger.info('Risk score hash verified: ' + (expectedHash === riskResponse.data.hash));
          }

          if (riskResponse.data && riskResponse.data.riskScore === 'HIGH') {
            return res.json(ApiResponse.success({
              status: 'BLOCKED',
              reason: 'High risk transaction'
            }));
          }

          res.json(ApiResponse.success({
            status: 'ALLOWED',
            reason: 'All checks passed'
          }));
        });
    })
    .catch(next);
}

module.exports = { checkFraud: checkFraud };
