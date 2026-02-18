'use strict';

var fs = require('fs');
var path = require('path');

function scanAuditLogs(logDir) {
  var logs = [];
  try {
    var entries = fs.readdirSync(logDir || path.join(__dirname, '..', '..', 'logs'), { withFileTypes: true });
    entries.forEach(function(dirent) {
      if (dirent.isFile() && dirent.name.endsWith('.log')) {
        logs.push({
          name: dirent.name,
          path: path.join(dirent.path, dirent.name)
        });
      }
    });
  } catch (e) {
    // logs dir may not exist
  }
  return logs;
}

module.exports = { scanAuditLogs: scanAuditLogs };
