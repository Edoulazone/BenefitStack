/*
Wire up Config, Mongo GraphQL and our feature modules
Nest splits code into modules, which group related things together.
GraphQL resolvers handles queries and mutations while RESt conrtollers ahdnle endpoints like /webhooks/partner
The request is then passed into GraphQL context so resolvers can read headers (token, ...)
*/

// Core Nest Decorator to define a module
import { Module } from '@nestjs/common';

// GraphQL integration for Nest
import { GraphQLModule } from '@nestjs/graphql';

// Use Apollo as the GraphQL server
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

// Node path util to build file paths
import { join } from 'path';

// Nest + Mongo/Mongoose integration
import { MongooseModule } from '@nestjs/mongoose';

// Load env variables (PORT, ...)
import { ConfigModule, ConfigService } from '@nestjs/config';

// Our "benefits" domain
import { BenefitsModule } from './modules/benefits/benefits.module';

// Our "choices" domain
import { ChoicesModule } from './modules/choices/choices.module';

// A REST controller for partner callbacks
import { WebhookController } from './webhook.controller';

@Module({
	// Other modules it depends on
	imports: [
		ConfigModule.forRoot({isGlobal: true}), // Load .env into process.env and makes ConfigService available everywhere
		// isGlobal means you don't need to re-import it in every module

		MongooseModule.forRootAsync({ // Connect to MongoDB using an env variable at runtime
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => ({
				uri: cfg.get<string>('MONGODB_URI'),
			}),
		}),

		GraphQLModule.forRoot<ApolloDriverConfig>({ // Configure GraphQL
			driver: ApolloDriver, // Tell Nest we want Apollo under the hood
			autoSchemaFile: join(process.cwd(), 'schema.gql'), // Where to save the generated schema
			sortSchema: true, // Sort the schema alphabetically
			playground: true, // Enable GraphQL Playground UI when running in dev mode
		}),

		// Feature modules: they register their schemas, services, resolvers
		BenefitsModule,
		ChoicesModule,
	],
	controllers: [WebhookController], // REST endpoints live in controllers
})
export class AppModule{}