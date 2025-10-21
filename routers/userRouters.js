const express = require('express');
const {getAllUsers,createuser,getUserByName,DeleteUserById,UpdateUserProfile,login,Profile,auth,editPassword,checkUserRole,updateByID} = require('../controllers/userController')

const router = express.Router()

const {userAuth} = require('./userAuth');
const {adminAuth} = require('./adminAuth');

router.get('/users', getAllUsers)
router.post('/createuser', createuser)
router.post('/admincreateuser', adminAuth, createuser)
router.post('/users',getUserByName)
router.delete('/delete/:id', adminAuth, DeleteUserById)
router.put('/update', userAuth, UpdateUserProfile)
router.post('/login', login)
router.get('/profile', userAuth, Profile)
router.put('/editpassword', userAuth, editPassword)
router.get('/checkRole', userAuth, checkUserRole)
router.put('/updateById/:id', adminAuth, updateByID)


module.exports = router;