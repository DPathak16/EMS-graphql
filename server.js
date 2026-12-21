import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import dotenv from 'dotenv';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';
import { connectToDatabase } from './db.js';

dotenv.config();

const port = process.env.PORT || 4000;

await connectToDatabase();

const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, {
  listen: { port: port },
});
console.log(`🚀 Server ready at: ${url}`);
