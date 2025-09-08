import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { join } from 'path';

import { BenefitsModule } from './modules/benefits/benefits.module';
import { ChoicesModule } from './modules/choices/choices.module';
import { WebhookController } from './webhook.controller';

@Module({
    imports: [
        // Configuration module - loads .env variables
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),
        
        // MongoDB connection
        MongooseModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                uri: configService.get<string>('MONGODB_URI') || 'mongodb://localhost:27017/benefits',
            }),
        }),
        
        // GraphQL configuration
        GraphQLModule.forRoot<ApolloDriverConfig>({
            driver: ApolloDriver,
            autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
            sortSchema: true,
            playground: true,
            introspection: true,
            context: ({ req }) => ({ req }), // Pass request to resolvers
        }),
        
        // Feature modules
        BenefitsModule,
        ChoicesModule,
    ],
    controllers: [WebhookController],
})
export class AppModule {}