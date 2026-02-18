'use strict';

require('dotenv').config();

var express = require('express');
var bodyParser = require('body-parser');
var helmet = require('helmet');
var morgan = require('morgan');
var cors = require('cors');
var logger = require('./config/logger');
var fraudRoutes = require('./routes/fraud-routes');
var errorHandler = require('./middleware/error-handler');

var app = express();
var PORT = process.env.PORT || 3087;

app.use(helmet());
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan('combined', { stream: { write: function(msg) { logger.info(msg.trim()); } } }));

app.use('/api/fraud', fraudRoutes);

app.get('/actuator/health', function(req, res) {
  res.json({ status: 'UP' });
});

app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, function() {
    logger.info('Fraud Detection service listening on port ' + PORT);
  });
}

module.exports = app;
