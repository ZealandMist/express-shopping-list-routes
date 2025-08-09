const Item = require('../items');
var express = require('express');
var router = express.Router();


router.get('', function(req, res, next) {
  try {
    return res.json({ items: Item.findAll() })
  } catch(err) {
    return next(err);
  }
});

router.post('', function(req, res, next) {
  try {
    let newItem = new Item(req.body.name, req.body.price);
    return res.json({item: newItem});
  } catch(err) {
    return next(err)
  }
});

router.get('/:name', function(req, res, next) {
  try {
  let findItem = Item.find(req.params.name);
  if (!findItem) {
    return next();
  }
  res.json({item: findItem});

  } catch(err) {
    return next(err);
  }
});

router.patch('/:name', function(req, res, next) {
  try {
    let updateItem = Item.update(req.params.name, req.body);
    res.json({ item: updateItem})
  } catch(err) {
    return next(err);
  }
});

router.delete('/:name', function(req, res, next) {
  try {
    Item.remove(req.params.name)
    res.json({ message: "Deleted" })
  } catch(err) {
    return next(err);
  }
});

module.exports = router;