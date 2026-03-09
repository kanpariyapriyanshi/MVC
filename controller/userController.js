const user = require('../model/userModel');

exports.InsertData = async (req,res) => {
    var data = await user.create(req.body);
    res.status(200).json({
        message: "Data Inserted",
        data: data
    })
}

exports.SelectData = async (req,res) => {

    var id = req.params.id;
    //var data = await user.find();
    // var data = await user.findById(id); //id pass thshe controller.js ma 
    // var data = await user.find({name:'demo'});
    // var data = await user.countDocuments({name:'demo'});
    // var data = await user.find().skip(1);//first data skip and second data show
    // var data = await user.find().limit(1);
    // var data = await user.find().select("email");//column select
    // var data = await user.find().select("email").select("name");//column select 
    var data = await user.find().sort({_id:1});// -1 : descending order, 1 : ascending order

    res.status(200).json({
        message: "Data Selected",
        data: data
    }) 
}
exports.GetUpdate = async (req,res) => {
    var data = await user.findById(req.params.id);
    res.status(200).json({
        message: "Data Selected",
        data: data
    })
}

exports.UpdateData = async (req,res) => {
    var data = await user.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json({
        message: "Data Updated",
        data:data
    })
}

exports.DeleteData = async (req,res) => {
    var data = await user.findByIdAndDelete(req.params.id);
    res.status(200).json({
        message: "Data Deleted",
        data:data
    })
};
