var MonsterService = require("./monster.service");
var monsterService = new MonsterService();
var RequestService = require("./request.service");
var requestService = new RequestService();

var MonsterListService = function () {
  this.addOrUpdateList = addOrUpdateList;
  this.getMonsterListsForUser = getMonsterListsForUser;

  function addOrUpdateList(req, res) {
    var id = req.params.userId;
    var collection = getMonsterListCollection(req);
    var monsterIds = getMonsterIds(req.body.list.monsters);

    if (requestService.checkUser(req, id)) {
      collection.update(
        { userId: id },
        { 
          $set: {
            userId: id,
            name: req.body.list.name,
            monsters: monsterIds
          }
        },
        { "upsert": true },
        function(err, result) {
          var monsterCollection = monsterService.getMonsterCollection(req);

          req.body.list.monsters.forEach((monster) => {
            monsterCollection.update(
              { id: monster.id  },
              {
                $set: {
                  moves: monster.moves,
                  monsterTags: monster.monsterTags,
                  weaponTags: monster.weaponTags,
                  id: monster.id,
                  name: monster.name,
                  description: monster.description
                },
              },
              { "upsert": true  }
            );
          });
          requestService.printMsg(res, err, 'updated');
        }
      );
    } else {
      requestService.returnUnauthorized(res);
    }
  }

  function getMonsterListsForUser(req, res) {
    var id = req.params.userId;
    var collection = getMonsterListCollection(req);

    if (requestService.checkUser(req, id)) {
        collection.find({"userId" : id},{},function(e, docs){
            res.json({success: true, data: docs});
        });
    } else {
        requestService.returnUnauthorized(res);
    }
  }

  function getMonsterListCollection(req) {
    return requestService.getCollection(req, "lists");
  }

  function getMonsterIds(monsters) {
    return monsters.map((monster) => {
      return monster.id;
    });
  }
};

module.exports = MonsterListService;
