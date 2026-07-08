const mongoose = require('mongoose');
const Chat = require("./models/chat.js");
main().then(()=>{
    console.log("DB working");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


let allChats = [
    {
        from : "Abhiahek",
        to : "Anuj",
        msg : "what are you doing",
        created_at : new Date()
    },
    {
        from : "vijay",
        to : "priya",
        msg : "kay ker tey g",
        created_at : new Date()
    },
    {
        from : "priya",
        to : "vijay",
        msg : "kahi nahi basli aahe",
        created_at : new Date()
    },
    {
        from : "Abhishek",
        to : "Arjun",
        msg : "kay krtos re",
        created_at : new Date()
    },
    {
        from : "Arjun",
        to : "Abhishek",
        msg : "Free fire kheltavo",
        created_at : new Date()
    },
    {
        from : "Anuj",
        to : "priya",
        msg : "send me msg",
        created_at : new Date()
    },
    {
        from : "priya",
        to : "Anuj",
        msg : "Nahi, Bhoakat jay",
        created_at : new Date()
    },


];

Chat.insertMany(allChats);


