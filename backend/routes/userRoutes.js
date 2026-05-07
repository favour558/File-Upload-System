 const express = require ('express');
  const router = express.Router ();
  const {protect,authorize} = require ('../middlware/authMiddleware');
   const User = require ('../model/User')


    //  GET ALL USERS ROUTES
    router.get ('/',async (req,res,next) => {
        const user = await User.find ();
        res.status (200).json ({
            success: true,
            message: 'Successfully fetch users',
            user: user
        })
    });

    //   UPADTE USER
    router.patch ('/:id',protect,authorize('admin'),async (req,res,next) => {
         const userId = req.params.id
        try {
             const updatedUser = await User.findByIdAndUpdate (
                userId,
                req.body,
                 {new:true}
             );
              if (!updatedUser) {
                return res.status (404).json ({
                    success: false,
                    message: 'Failed to update user.'
                })
              }
            //  SENDING SUCCESS MESSAGE
            res.status (200).json ({
                success: true,
                message: 'User updated successfully'
            })
        }catch (error) {
            next (error)
        }
    });

    //   DELETE USER FUNCTION ROUTES
    router.delete ('/:id',protect,authorize ('admin','officer'),async (req,res,next) => {
        const id = req.params.id 
        try {
            const deletedUser = await User.findByIdAndDelete (id);
            if (!deletedUser) {
                return res.status (404).json ({
                    success: false,
                    message: 'Failed to delete user'
                })
            }
            //  SENDING SUCCESS RESPONSE
            res.status (200).json ({
               success: true,
               message: 'User deleted successfully'  
            })
        }catch (error) {
            next (error)
        }
    });

    //   CREATE NEW USER
    router.post ('/',protect,authorize('admin'),async (req,res,next) => {
         try {
             const {name,email,role} = req.body 
             const newUser = await User.create ({
                name,
                email,
                role
             })
        //    SENDING RESPONSE MESSAGE
         res.status (201).json ({
            success: true,
            message: 'User created successfully',
            user: newUser
         })
         } catch (error) {
            next (error)
         }
    })
    module.exports = router