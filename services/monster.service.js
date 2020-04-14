var RequestService = require('./request.service');
var requestService = new RequestService();

var MonsterService = function () {
  this.getMonsterCollection = getMonsterCollection;

  function getMonsterCollection(req) {
    return requestService.getCollection(req, 'monsters');
  }
};

module.exports = MonsterService;

