var express = require('express');
var router = express.Router();

const user = require('../controller/userController');


router.post('/insert',user.InsertData);
router.get('/select',user.SelectData);
router.get('/getupdate/:id',user.GetUpdate);
router.post('/update/:id',user.UpdateData);
router.get('/delete/:id',user.DeleteData);

module.exports = router;
