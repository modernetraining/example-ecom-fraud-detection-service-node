'use strict';

var expect = require('chai').expect;
var auditScanner = require('../../src/utils/audit-scanner');

describe('auditScanner', function() {
  describe('scanAuditLogs()', function() {
    it('should return empty array for non-existent dir', function() {
      var logs = auditScanner.scanAuditLogs('/nonexistent/path');
      expect(logs).to.be.an('array').that.is.empty;
    });
  });
});
