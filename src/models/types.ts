import type { ObjectId } from "mongodb";


export type CarT = {
    id?: ObjectId,
    model: string,
    brand: string,
    year: number,
    color: string,
    price: number
}

export type CarPatchT = {
    model?: string,
    brand?: string,
    year?: number,
    color?: string,
    price?: number
}

export type DealerT = {
    id?: ObjectId,
    name: string,
    location: string,
    cars: ObjectId[] | CarT[]
}

export type DealerPatchT = {
    name?: string,
    location?: string
}