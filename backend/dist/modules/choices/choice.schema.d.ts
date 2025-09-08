import { Document } from 'mongoose';
export type ChoiceStatus = 'PENDING' | 'FULFILLED';
export declare class Choice extends Document {
    tenantId: string;
    userId: string;
    benefitCode: string;
    status: ChoiceStatus;
    idempotencyKey?: string;
}
export declare const ChoiceSchema: import("mongoose").Schema<Choice, import("mongoose").Model<Choice, any, any, any, Document<unknown, any, Choice> & Choice & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Choice, Document<unknown, {}, import("mongoose").FlatRecord<Choice>> & import("mongoose").FlatRecord<Choice> & {
    _id: import("mongoose").Types.ObjectId;
}>;
