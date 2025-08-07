const express=require('express');
const router=express.Router();
const routes=require("../controllers/BooksControllers");

router.get('/',routes.getAllBooks);
router.post('/',routes.addBook);
router.put('/:id',routes.updateBook);
router.delete('/:id',routes.deleteBook);

module.exports=router;
