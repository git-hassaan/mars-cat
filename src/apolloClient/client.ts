import { ApolloClient, ApolloLink, InMemoryCache,HttpLink } from "@apollo/client";
// import { RestLink } from "apollo-link-rest";

const httpLink = new HttpLink({
  uri: "http://me-backend.lifesciencetranslation.com:8084/",
  headers:{
  //  'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  },
  useGETForQueries:true,
  
});

export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: ApolloLink.from([httpLink]),
});
 
// export const client = new ApolloClient({
//   cache: new InMemoryCache(),
//   uri: "http://local.marseditor.com/"
// });