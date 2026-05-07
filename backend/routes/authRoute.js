 const express = require ('express');
 const router = express.Router ();
 const jwt = require ('jsonwebtoken');
 const bcrypt = require ('bcryptjs');
 const User = require ('../model/User');
 const {z} = require ('zod');

    // REGISTER ROUTES FUNCTION 
 router.post ('/register',async (req,res,next) => {
        //  SCHEMA DECLARATION
     const registerSchema = z.object ({
        name: z.string ().min (3,'Name must be atleast 3 character'),
        email: z.string ().email ('Email is required'),
        password: z.string ().min (6,'Password length must not be below 6')
     });
      
        // USNIG SAFEPARSE
        const confirmUser = registerSchema.safeParse (req.body);
         if (!confirmUser.success) {
            return res.status (400).json ({
                success: false,
                message: 'Enter valid details'
            })
         }

        // USING ASYNC AND AWAIT 
        try {
            const {name,email,password} = confirmUser.data
            const verifyEmail = await User.findOne ({email});
            if (verifyEmail) {
                return res.status (400).json ({
                    success: false,
                    message: 'Email already exist: Enter valid email'
                })
            }
            //   now tutor i believe this is where we will find the documents 
            //   of make the email an admin right
            //  HASHING PASSWORD
             const saltRounds = 10;
             const hashPassword = await bcrypt.hash (password,saltRounds);

            //    CREATING NEWUSER
            const newUser = await User.create ({
                name,
                email,
                password: hashPassword
            })

            //  SENDING SUCCESS RESPONSE MESSAGE
            res.status (201).json ({
                success: true,
                message: 'Register successful',
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email
                }
            })
        }catch (error) {
            next (error)
        }
 });


    //  LOGIN ROUTES
 router.post ('/login',async (req,res,next) => {
     try {
        const {email,password} = req.body
        const user = await User.findOne ({email})
        if (!user) {
          return res.status (404).json ({
            success: false,
            message: 'Email not found: Please enter valid email'
          })
        } 
        //   CHECKING PASSWORD
         const isMatch = await bcrypt.compare (password,user.password);
         if (!isMatch) {
            return res.status (401).json ({
                success: false,
                message: 'Password not match: Please enter valid password'
            })
         }

        //    GENERATING TOKEN
        const token = jwt.sign (
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        )
        //   SENDING RESPONSE MESSAGE
        res.status (200).json ({
            success: true,
            message: 'Login successfull.',
            token: token,
            user: {
                id: user._id,
                email: user.email
            }
        })
     }catch (error) {
        next (error)
     }
 });
  module.exports = router