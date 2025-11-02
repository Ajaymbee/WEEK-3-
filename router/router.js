import express from "express";
import * as controller from '../controller/controller.js';

const router = express.Router();

router.get('/books', controller.getAllBooks);
router.get('/books/:id', controller.getBookById);
router.post('/books', controller.createBook);
router.put('/books/:id', controller.updateBook);
router.delete('/books/:id',controller.deleteBook)

export default router