import { MongoClient } from "mongodb";



 export async function connectDB() {
     try {
        const  client = new MongoClient('mongodb://localhost:27017');
         
         await client.connect();
         //db creation
         const db = client.db('bookstore');
         
         console.log('connected');

        // collection creation 
        const bookcollection = db.collection('books');

        
         return db;
     }
     catch (error) {
         console.log(error);
         
     }
 }




// import { MongoClient } from "mongodb";

// const url = 'mongodb://127.0.0.1:27017';
// const databasename = 'bookstore';

// const client = new MongoClient(url);

// export async function main() {
//     try {
//         console.log('connecting  to mongodb..');

//         await client.connect();

//         console.log('conected');
        
//         //select db
//         const db = client.db(databasename);

//         //select collection

//         const booksCollection= db.collection('books')
        
//     }
//     catch(error) {
//         console.error(error);
        
//     }
// }

