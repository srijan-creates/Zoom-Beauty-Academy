const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({

    userId: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    title: {
        type:String,
        required:true,
        trim:true,
    },

    image:String,
    imageUrl:String,


    description: {
        type:String,
        required:true,
        trim:true,
    },

    innerText:{
        type:String,
        required:true,
        trim:true,
    }
}, {timestamps:true});


module.exports = mongoose.model("Blog", blogSchema);