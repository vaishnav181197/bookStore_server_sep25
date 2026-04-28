const express=require('express')
const jwtmiddle=require('../Middlewares/jwtMiddleware')
const adminjwtmiddle=require('../Middlewares/adminJwtMiddleware')
const multerConfig=require('../Middlewares/multerMiddleware')
const pdfMulterConfig=require('../Middlewares/pdfMulterMiddleware')

const userController=require('../Controllers/userController')
const bookController=require('../Controllers/bookController')
const jobController=require('../Controllers/jobController')
const applicationController=require('../Controllers/applicationController')

const router=express.Router()
//USER
//user
router.post('/signup',userController.signup)
router.post('/signin',userController.signin)
router.post('/google-login',userController.googleSignin)
router.get('/get-profile',jwtmiddle,userController.getProfile)
router.put('/profile-update',jwtmiddle,multerConfig.single('profile'),userController.profileUpdate)
//books
router.post('/add-book',jwtmiddle,multerConfig.array('uploadImg',3),bookController.addBook)
router.get('/home-books',bookController.homeBooksList)
router.get('/all-books',jwtmiddle,bookController.allBooksList)
router.get('/getbookbyid/:bid',jwtmiddle,bookController.getBookById)
router.get('/user-books',jwtmiddle,bookController.getUserBooks)
router.delete('/getbook/:bid/delete',jwtmiddle,bookController.deleteBookById)
router.get('/bought-books',jwtmiddle,bookController.getBoughtBooks)
router.get('/list-jobposts',jwtmiddle,jobController.listJobPosts)
router.post('/apply-jobpost',jwtmiddle,pdfMulterConfig.single('resume'),applicationController.addApplication)
router.post('/purchase-book',jwtmiddle,bookController.purchaseBookStripe)

//ADMIN
router.get('/admin/get-books',adminjwtmiddle,bookController.getAdminAllBooks)
router.get('/admin/get-users',adminjwtmiddle,userController.getAdminAllUsers)
router.patch('/admin/approve-book/:bid',adminjwtmiddle,bookController.approveBook)
router.post('/admin/add-jobpost',adminjwtmiddle,jobController.addJobPost)
router.get('/admin/list-jobpost',adminjwtmiddle,jobController.listJobPosts)
router.delete('/admin/delete-jobpost/:jid',adminjwtmiddle,jobController.deleteJobPost)
router.get('/admin/get-applications',adminjwtmiddle,applicationController.listApplications)
router.get('/admin/get-adminprofile',adminjwtmiddle,userController.getProfile)
router.patch('/admin/update-adminprofile',adminjwtmiddle,multerConfig.single('profile'),userController.adminProfileUpdate)
module.exports=router