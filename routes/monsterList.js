var express = require('express');
var router = express.Router();
var ObjectId = require('mongodb').ObjectID;
var MonsterListService = require('../services/monsterList.service');
var monsterListService = new MonsterListService();

/* GET ingredient list */
router.get('/:userId', function(req, res, next) {
    monsterListService.getMonsterListsForUser(req, res);
});

router.post('/:listId', function (req, res, next) {
    res.json({'msg': 'success'});
//    monsterListService.addOrUpdateList(req, res);
});

module.exports = router;

