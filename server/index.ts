import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import express from "express";
import cors from "cors";
import axios from "axios";
import { toGithubUserProfileDto } from "./dto/githubUser";

async function init() {
  const PORT = 4005;
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());

  const server = new ApolloServer({
    typeDefs: `#graphql

        type GithubUser {
            profileUri: String!
            followers: Int!
            username: String!
            createdAt: String!
        }
        type Query {
          getGithubUser: GithubUser
        }
    `,

    resolvers: {
      Query: {
        getGithubUser: async () => {
          const res = await axios.get(
            "https://api.github.com/users/kishanghosh090",
          );

          return toGithubUserProfileDto(res.data);
        },
      },
    },
  });
  await server.start();

  app.use(
    "/graphql",
    (req, res, next) => {
      console.log(req.headers.authorization);

      next();
    },
    expressMiddleware(server),
  );
  app.listen(PORT, () => {
    console.log(`server is listing at PORT ${PORT}`);
  });
}

init();
