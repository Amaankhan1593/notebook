const mongoose = require('mongoose');

const mongoURI = "mongodb://127.0.0.1:27017/Inotebook"
const connectToMongo = async () => {
    try {
        await mongoose.connect(mongoURI, {
    });
        console.log("Connected to MongoDB successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
    }
};

module.exports = connectToMongo;



//myDatabase









































// const mongoose = require('mongoose');

// const mongoURI = "mongodb://localhost:27017/myDatabase";

// const connectToMongo = async () => {
//     try {
//         await mongoose.connect(mongoURI);
//         console.log("Connected to MongoDB successfully");
//     } catch (error) {
//         console.error("Error connecting to MongoDB:", error.message);
//     }
// };

// module.exports = connectToMongo;
