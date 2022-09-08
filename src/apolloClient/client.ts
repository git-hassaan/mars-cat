import { ApolloClient, ApolloLink, InMemoryCache, HttpLink } from "@apollo/client";

// import { RestLink } from "apollo-link-rest";
// import { env } from "process";
// console.log('REACT_APP_ENDPOINT ',process?.env?.REACT_APP_ENDPOINT);
// http://local.marseditor.com/    local server
const httpLink = new HttpLink({
  uri: process?.env?.REACT_APP_ENDPOINT,
  headers: {
    'Content-Type': 'application/json',
    // 'Access-Control-Allow-Origin': '*',
    //  "Access-Control-Allow-Methods": "DELETE, POST, GET, OPTIONS",
    // 'Accept': '*/*',
  },
  // useGETForQueries:true,
});

export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: ApolloLink.from([httpLink]),
});

// export const client = new ApolloClient({
//   cache: new InMemoryCache(),
//   uri: "http://me-backend.lifesciencetranslation.com:8084/"
// });