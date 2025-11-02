import * as services from '../services/services.js';


// Get all books
export async function getAllBooks(req, res) {
    try {
        console.log('getting all books...');

        const books = await services.getAllBooks();

        res.json({
            success: true,
            data: books
        })
        
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            error:error.message
        })
        
    }
}

//getbookbyId

export async function getBookById(req,res) {
    try {
        
        const bookId = req.params.id;
        console.log(`getting book with id ${bookId}`);
        
        const book = await services.getBookById(bookId);
        res.json({
            success: true,
            data: book
        });
    }
    catch (error) {
        console.log(error);

        if (error.message === 'book not found') {
            res.status(404).json({
                sucess: false,
                error: 'not found'
            });
            
                
        }
        else {
            res.status(400).json({
                success: false,
                error:error.message
            })
        }
        
    }
}


//creating new book

export async function createBook(req,res) {
    try {
        const bookData = req.body;
        console.log('creatrting new book', bookData);
        
        const newBook = await services.createBook(bookData);
        res.status(201).json({
            sucess: true,
            data:newBook
        })
        
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            error:error.message
        })
    }
}

//update book 
export async function updateBook(req,res) {
    try {
        const bookId = req.params.id;
        const updateData = req.body;
        console.log(`updating...`);
        const updatedBook = await services.updateBook(bookId, updateData)
        res.json({sucess:true,data:updateBook})

    }
    catch (error) {
        console.log(error);
        

        if (error.message === 'Book not found') {
            res.status(404).json({message:'book not found'})
        }
        else {
            res.status(400).json({message:error.message})
        }
    }
}

//delete book

export async function deleteBook(req,res) {
    try {
        const bookId = req.params.id;
    console.log('searching for book...');
    
    await services.deleteBook(bookId);
    res.json({message:'deleted'})
    }
    catch (error) {
        console.log(error);
        
        if (error.message === "Book not found") {
            res.status(404).json({message:'book not found'})
        }
        else {
            res.status(400).json({message:error.message})
        }
    }
}
























// const bookservice = require('../services/services');

// const bookcontroller = {
//     getallbooks: (req, res) => {
//         try {
//             console.log('fetching books');

//             const result = bookservice.getallbooks;

//             res.json({
//                 totalbooks:result.total,
//                 data:result.books
//             })
            
//         }
//         catch (error) {
//             res.status(500)
//         }
//     }
// }

// module.exports = bookcontroller;