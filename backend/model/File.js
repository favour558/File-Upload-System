
 const mongoose = require ('mongoose');
 const FileSchema = new mongoose.Schema ({
    filename: {type: String,required: true},
    filepath: {type: String,required: true},
    mimetype: {type: String,required: true},
    size: {type: Number,required: true},
    uploadedBy: {type: mongoose.Schema.Types.ObjectId,ref:'User',required: true},
 },{timestamps:true});

  const File = mongoose.model ('File',FileSchema);
  module.exports = File