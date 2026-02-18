'use strict';

var chai = require('chai');
var chaiHttp = require('chai-http');
var nock = require('nock');
var expect = chai.expect;
chai.use(chaiHttp);

var app = require('../../src/index');

describe('Fraud Controller', function() {
  afterEach(function() {
    nock.cleanAll();
  });

  it('POST /api/fraud/check should return ALLOWED when checks pass', function(done) {
    nock('http://localhost:3085')
      .post('/api/kyc/check')
      .reply(200, { success: true, data: { customerId: 1, status: 'ALLOW' } });

    nock('http://localhost:3086')
      .post('/api/risk/assess')
      .reply(200, { success: true, data: { amount: 500, riskScore: 'MEDIUM' } });

    chai.request(app)
      .post('/api/fraud/check')
      .send({ customerId: 1, amount: 500 })
      .end(function(err, res) {
        expect(res).to.have.status(200);
        expect(res.body.success).to.equal(true);
        expect(res.body.data.status).to.equal('ALLOWED');
        done();
      });
  });

  it('POST /api/fraud/check should return BLOCKED for high risk', function(done) {
    nock('http://localhost:3085')
      .post('/api/kyc/check')
      .reply(200, { success: true, data: { customerId: 1, status: 'ALLOW' } });

    nock('http://localhost:3086')
      .post('/api/risk/assess')
      .reply(200, { success: true, data: { amount: 50, riskScore: 'HIGH' } });

    chai.request(app)
      .post('/api/fraud/check')
      .send({ customerId: 1, amount: 50 })
      .end(function(err, res) {
        expect(res).to.have.status(200);
        expect(res.body.data.status).to.equal('BLOCKED');
        done();
      });
  });

  it('POST /api/fraud/check should return error for missing fields', function(done) {
    chai.request(app)
      .post('/api/fraud/check')
      .send({})
      .end(function(err, res) {
        expect(res).to.have.status(400);
        expect(res.body.success).to.equal(false);
        done();
      });
  });

  it('GET /actuator/health should return UP', function(done) {
    chai.request(app)
      .get('/actuator/health')
      .end(function(err, res) {
        expect(res).to.have.status(200);
        expect(res.body.status).to.equal('UP');
        done();
      });
  });
});
