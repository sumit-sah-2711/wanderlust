if(process.env.NODE_ENV !="production"){
 require("dotenv").config({ path: "../.env" });
};

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const dns = require("dns");
dns.setServers(["1.1.1.1", "0.0.0.0"]);

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbUrl=process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}


const initDB = async () => {
  await Listing.deleteMany({});
  // initData.data=initData.data.map((obj)=>({...obj,owner:"69b06195b4e23df496cc6c63"}));
  //  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();