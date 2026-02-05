import "reflect-metadata";
import { ApolloServer } from "apollo-server";
import { buildSchema } from "type-graphql";
import { DataSource } from "typeorm";
import { User } from "./entity/User";
import { UserResolver } from "./resolves/UserResolver";

const AppDataSource = new DataSource({
    type: "sqlite",
    database: "db.sqlite",
    synchronize: true,
    entities: [User],
})

async function main(){
    await AppDataSource.initialize();
    const schema = await buildSchema({
        resolvers: [UserResolver],
    });

    const server = new ApolloServer({ schema });
    server.listen({ port: 4000 }).then(({ url }) => {
        console.log("Server started at "+ url);
    });
}

main().catch((err) => console.error(err));