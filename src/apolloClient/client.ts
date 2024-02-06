import { ApolloClient, ApolloLink, InMemoryCache, HttpLink } from "@apollo/client";

import { onError } from "@apollo/client/link/error";
import logout from "src/helpers/custom-hooks/Logout";

// import { RestLink } from "apollo-link-rest";
// import { env } from "process";
// console.log('REACT_APP_ENDPOINT ',process?.env?.REACT_APP_ENDPOINT);
// http://local.marseditor.com/    local server

let reactAppEndPoint: any = process.env?.REACT_APP_ENDPOINT;

const httpLink = new HttpLink({
  // uri: 'http://localhost:8085/',

  uri: reactAppEndPoint,

  headers: {
    'Content-Type': 'application/json',
    "authorization": 'Bearer ' + localStorage.getItem('access_token')
    // 'Access-Control-Allow-Origin': '*',
    //  "Access-Control-Allow-Methods": "DELETE, POST, GET, OPTIONS",
    // 'Accept': '*/*',
  },
  // useGETForQueries:true,
});

const errorControl = onError(({ networkError, graphQLErrors }) => {
  if (graphQLErrors) {
    graphQLErrors.map(({ message, locations, path }) => {
      if (message == 'You are not authorized') {
        logout();
      } else {
        console.log("[GraphQL error]: Message", message, ",\n Location: ", locations, ",\n Path: ", path)
      }
    });
  }
  if (networkError) {
    console.log(" [Network error]:", networkError)
  };

});

export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: errorControl.concat(ApolloLink.from([httpLink])),
});

// export const client = new ApolloClient({
//   cache: new InMemoryCache(),
//   uri: "http://me-backend.lifesciencetranslation.com:8084/"
// });