const express=require('express');
const controller=require('./controller');

const router=express.Router();

router.post('/generate-qr',controller.generateQR); 
// the body structer is
// {
//   "data": {
//     "id": "13",
//     "price": 50
//   }
// }
module.exports=router;
