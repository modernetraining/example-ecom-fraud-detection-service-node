'use strict';

var router = require('express').Router();
var fraudController = require('../controllers/fraud-controller');

router.post('/check', fraudController.checkFraud);

module.exports = router;
