import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Choice, ChoiceSchema } from './choice.schema';
import { ChoicesService } from './choices.service';
import { ChoicesResolver } from './choices.resolver';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Choice.name, schema: ChoiceSchema }]),
    ],
    providers: [ChoicesService, ChoicesResolver],
    exports: [ChoicesService],
})
export class ChoicesModule {}