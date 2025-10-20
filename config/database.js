const mongoose =require("mongoose");

require("dotenv").config();

const connectWithDb = () =>{
    mongoose.connect(proccess.env.DATABASE_URL, {
                useNewUrlParser:true,
        useUnifiedTopology: true,
    }) 
    .then (() => console.log("DB ka Connection is Successful"))
    .catch ((error) => {
        console.log(" DB Facing Connect Issues");
        console.log(error);
        // iska kya matlb hai
        process.exit(1);

    });
};

module.exports = dbConnect;
    
