import { Resolver, Query, Mutation, Arg} from "type-graphql";
import { User } from "../entity/User";

@Resolver()
export class UserResolver {
    @Query(() => [User])
    async users() {
        return User.find()
    }

    @Mutation(() => User)
    async createUser(
        @Arg("name") name: string,
        @Arg("email") email: string,

    ){
        const user = User.create({ name, email });
        await user.save();
        return user;
    }
}