import { Document } from 'mongoose';
export declare class Benefit extends Document {
    tenantId: string;
    code: string;
    title: string;
    description?: string;
    netCost: number;
}
export declare const BenefitSchema: import("mongoose").Schema<Benefit, import("mongoose").Model<Benefit, any, any, any, Document<unknown, any, Benefit> & Benefit & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Benefit, Document<unknown, {}, import("mongoose").FlatRecord<Benefit>> & import("mongoose").FlatRecord<Benefit> & {
    _id: import("mongoose").Types.ObjectId;
}>;
