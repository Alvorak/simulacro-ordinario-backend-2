import { ObjectId } from "mongodb";
import type { DealerT } from "../models/types.js";
import { getCarCollection, getDealerCollection } from "../config/db.js";


const checkCarExisten = async (cars: ObjectId[]) => {
    const collection = getCarCollection(); // cogemos la coleccion de coches
    const carQueExisten = await collection.find({ _id: { $in: cars } }).toArray(); // buscamos los coches que existen en la coleccion
    if (carQueExisten.length !== cars.length) { //comparamos 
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
                        ...args.input // copiamos los datos del input
                    } : args.input // si no hay cars en el input, no actualizamos el array de coches
                },
                { returnDocument: "after" }
            );
        },
        //Dealers
        createDealer: async (_: unknown, args: {
            input: { name: string; location: string; cars?: string[] }
        }) => {
            const collection = getDealerCollection();
            const nnuevoDealer: DealerT = {
                ...args.input, // copiamos los datos del input
                cars: [] // inicializamos el array de coches vacío, ya que no se pueden añadir coches al crear un dealer
            };
            const insertado = await collection.insertOne(nnuevoDealer);
            return await collection.findOne({ _id: insertado.insertedId });

        },
        changeDealer: async (_: unknown, args: { id: string, input: { name?: string; location?: string } }) => {
            const collection = getDealerCollection();
            const id = new ObjectId(args.id);
            return await collection.findOneAndUpdate(
                { _id: id },
                {
                    $set: args.input // set actualiza los campos del dealer con los valores del input
                },
                { returnDocument: "after" }
            );
        },
         deleteDealer: async (_: unknown, args: { id: string }) => {
            const collection = getDealerCollection();
            const id = new ObjectId(args.id);
            const dealer = await collection.findOneAndDelete({ _id: id });
            return dealer;
        },
        //Extras
        addCarToDealer: async (_: unknown, args: { dealerId: string, carId: string }) => {
            const collection = getDealerCollection();
            const dealerId = new ObjectId(args.dealerId);
            const carId = new ObjectId(args.carId);

            await checkCarExisten([carId]);
            return await collection.findOneAndUpdate(
                { _id: dealerId },
                {
                    $addToSet: { cars: carId } // addToSet añade el carId al array cars del dealer, si no existe ya
                },
                { returnDocument: "after" }
            );
        },
        deleteCarFromDealer: async (_: unknown, args: { dealerId: string, carId: string }) => {
            const collection = getDealerCollection();
            const dealerId = new ObjectId(args.dealerId);
            const carId = new ObjectId(args.carId);

            return await collection.findOneAndUpdate(
                { _id: dealerId },
                {
                    $pull: { cars: carId } // pull elimina el carId del array cars del dealer
                },
                { returnDocument: "after" }
            );
        }
    },
    Dealer: {
        cars: async (parent: DealerT) => {
            const collection = getCarCollection();

            const cars = await collection.find({ // buscamos los coches que pertenecen al dealer
                _id: { $in: (parent.cars ?? []) as ObjectId[] } // si parent.cars es undefined, usamos un array vacío para evitar errores
            }).toArray(); // convertimos el cursor a un array

            return cars;
        }
    }
};
