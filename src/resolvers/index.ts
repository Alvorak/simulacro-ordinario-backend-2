import { ObjectId } from "mongodb";
import type { DealerT } from "../models/types.js";
import { getCarCollection, getDealerCollection } from "../config/db.js";


const checkCarExisten = async (cars: ObjectId[]) => {
    const collection = getCarCollection();
    const carQueExisten = await collection.find({ _id: { $in: cars } }).toArray();
    if (carQueExisten.length !== cars.length) {
        throw new Error("Algunos coches no existen")
    }
}

export const resolvers = {
    Query: {
        cars: async () => {
            const collection = getCarCollection();

            const cars = await collection.find().toArray();
            return cars;
        },
        car: async (_: unknown, args: { id: string }) => {
            const collection = getCarCollection();
            const car = await collection.findOne({ _id: new ObjectId(args.id) });
            return car;
        },
        dealers: async () => {
            const collection = getDealerCollection();
            const dealers = await collection.find().toArray();
            return dealers;
        },
        dealer: async (_: unknown, args: { id: string }) => {
            const collection = getDealerCollection();
            const dealer = await collection.findOne({ _id: new ObjectId(args.id) });
            return dealer;
        }
    },
    Mutation: {
        //Cars
        createCar: async (_: unknown, args: { input: any }) => {
            const collection = getCarCollection();
            const result = await collection.insertOne(args.input);
            return { _id: result.insertedId, ...args.input };
        },
        changeCar: async (_: unknown, args: { id: string, input: any }) => {
            const collection = getCarCollection();
            const id = new ObjectId(args.id);
            return await collection.findOneAndUpdate(
                { _id: id },
                {
                    $set: args.input.cars ? {
                        ...args.input
                    } : args.input
                },
                { returnDocument: "after" }
            );
        },
        createDealer: async (_: unknown, args: {
            input: { name: string; location: string; cars?: string[] }
        }) => {
            const collection = getDealerCollection();
            const cars = (args.input.cars ?? []).map((id) => new ObjectId(id));
            await checkCarExisten(cars);

            const nnuevoDealer: DealerT = {
                ...args.input,
                cars
            };
            const insertado = await collection.insertOne(nnuevoDealer);
            return await collection.findOne({ _id: insertado.insertedId });
        }
    },
    Dealer: {
        cars: async (parent: DealerT) => {
            const collection = getCarCollection();

            const cars = await collection.find({
                _id: { $in: (parent.cars ?? []) as ObjectId[] }
            }).toArray();

            return cars;
        }
    }
};
