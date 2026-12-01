import { Collection, MongoClient } from "mongodb";
import type { CarT, DealerT } from "../models/types.js";


const client = new MongoClient("mongodb+srv://FrankNFurter:4002@cluster0.2yp6ln1.mongodb.net/");


let carCollection: Collection<CarT>;
let dealerCollection: Collection<DealerT>;

export const connectDB = async () => {
    await client.connect();

    const db = client.db("Vicio");

    carCollection = db.collection<CarT>("cars");
    dealerCollection = db.collection<DealerT>("dealers");


    console.log("Conectado al Mondongo")
};

export const getCarCollection = () => {
    return carCollection
}

export const getDealerCollection = () => {
    return dealerCollection
}