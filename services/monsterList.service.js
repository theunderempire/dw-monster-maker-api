var RequestService = require("./request.service");
var requestService = new RequestService();

var MonsterListService = function () {
  this.addOrUpdateList = addOrUpdateList;
  this.getMonsterListForUser = getMonsterListForUser;

  function addOrUpdateList(req, res) {
    var id = req.params.userId;
    var collection = getMonsterListCollection(req);

    if (requestService.checkUser(req, id)) {
      collection.update(
        { userId: id },
        {
          userId: id,
          lists: req.body.monsterLists,
        },
        { upsert: true },
        function (err, result) {
          requestService.printMsg(res, err, "list updated");
        }
      );
    } else {
      requestService.returnUnauthorized(res);
    }
  }

  function getMonsterListForUser(req, res) {
    res.json({
      msg: "getMonsterList",
    });
    /*
        var id = req.params.userId;
        var collection = getMonsterListCollection(req);

        if (requestService.checkUser(req, id)) {
            collection.find({"userId" : id},{},function(e, docs){
                res.json({success: true, data: docs});
            });
        } else {
            requestService.returnUnauthorized(res);
        }
        */
  }

  function getMonsterListCollection(req) {
    return requestService.getCollection(req, "list");
  }
};

module.exports = MonsterListService;
