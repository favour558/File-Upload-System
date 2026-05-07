 const express = require ('express');
 const router = express.Router();
 const upload = require ('../middlware/uploadMiddleware');
 const {protect} = require ('../middlware/authMiddleware');
 const File = require ('../model/File');
  const fs = require ('fs');

//  UPLOAD FILE
 router.post ('/upload',protect,upload.single('file'),async (req,res,next) => {
    try {
        if (!req.file) {
            return res.status (400).json ({
                success: false,
                message: 'No file uploaded '
            })
        }

        // CONST NEW FILE
        const newFile = await File.create ({
            filename: req.file.filename,
            filepath: req.file.path,
            mimetype: req.file.mimetype,
            size: req.file.size,
            uploadedBy: req.user._id
        })
         res.status (201).json ({
            success: true,
            message: 'File uploaded successfully',
            file: newFile
         })
    }catch (error) {
        next (error)
    }
 });

        // GET ALL FILES
        router.get ('/',protect,async(req,res,next) => {
            try {
                const files = await File.find().populate('uploadedBy','name email');
                res.status (200).json ({
                    success: true,
                    files: files
                })
            }catch (error) {
                next (error)
            }
        })






    //   DELETE FILES
    router.delete ('/:id',protect,async (req,res,next) => {
        try {
            const file = await File.findById(req.params.id);
            if (!file) {
                return res.status (404).json ({
                    success: false,
                    message: 'File not found'
                });
            }
            //   DELETE FILE FROM FOLDER
            fs.unlinkSync (file.filepath);
            // DELETE FILE FROM DATABASE
            await file.deleteOne ();
            res.status (200).json ({
                success: true,
                message: 'File deleted successfully'
            });
        }catch (error) {
            next (error)
        }
    });

     module.exports = router