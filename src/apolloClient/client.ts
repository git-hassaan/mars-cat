// import { ApolloClient, ApolloLink, InMemoryCache, HttpLink } from "@apollo/client";
// import { errorControl } from "../helpers/errorHandler";
// import { getCookie } from "src/helpers/custom-hooks/GetCookie";
//
//
// // import { RestLink } from "apollo-link-rest";
// // import { env } from "process";
// // console.log('REACT_APP_ENDPOINT ',process?.env?.REACT_APP_ENDPOINT);
// // http://local.marseditor.com/    local server
//
// let reactAppEndPoint: any = process.env?.REACT_APP_ENDPOINT;
//
//
// const httpLink = new HttpLink({
//   // uri: 'http://localhost:8085/',
//
//   uri: reactAppEndPoint,
//
//   headers: {
//     'Content-Type': 'application/json',
//     // "authorization": 'Bearer ' + localStorage.getItem('access_token')
//     "authorization": 'Bearer ' + getCookie('access_token')
//     // 'Access-Control-Allow-Origin': '*',
//     //  "Access-Control-Allow-Methods": "DELETE, POST, GET, OPTIONS",
//     // 'Accept': '*/*',
//   },
//   // useGETForQueries:true,
// });
//
// export const client = new ApolloClient({
//   cache: new InMemoryCache(),
//   link: errorControl.concat(ApolloLink.from([httpLink])),
// });
//
// // export const client = new ApolloClient({
// //   cache: new InMemoryCache(),
// //   uri: "http://me-backend.lifesciencetranslation.com:8084/"
// // });
import { ApolloClient, ApolloLink, InMemoryCache, HttpLink, from } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { errorControl } from "../helpers/errorHandler";
import { getCookie } from "src/helpers/custom-hooks/GetCookie";

// Environment variable for GraphQL API endpoint
let reactAppEndPoint = process.env?.REACT_APP_ENDPOINT;

// Detect Safari & Fix Keep-Alive Issue
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
const keepAliveFix = isSafari ? { keepalive: false } : {};

// Custom Fetch with Timeout to Prevent Stuck Requests
// Custom Fetch with Timeout to Prevent Stuck Requests (Fixed TS7006)
const customFetch = (uri: string, options: RequestInit): Promise<Response> => {
    const timeout = new Promise<Response>((_, reject) =>
        setTimeout(() => reject(new Error("Request timed out")), 10000) // 10 sec timeout
    );
    return Promise.race([fetch(uri, { ...options, ...keepAliveFix }), timeout]);
};

// Function to Create HTTP Links (Used for Parallel Requests)
const createHttpLink = () => new HttpLink({
    uri: reactAppEndPoint,
    fetch: customFetch,
    headers: {
        "Content-Type": "application/json",
        "authorization": "Bearer " + getCookie("access_token"),
    },
});

// Create 4 Parallel HTTP Links to Prevent Blocking
const httpLinks = Array.from({ length: 4 }, () => createHttpLink());

// Error Handling (Detecting Network & Server Errors)
const errorLink = onError(({ networkError, graphQLErrors }) => {
    if (graphQLErrors) {
        graphQLErrors.forEach(({ message, locations, path }) => {
            console.error(`[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`);
        });
    }
    if (networkError) {
        console.error(`[Network error]: ${networkError.message}`);
    }
});

// Prevent Request Deduplication & Force Network Fetch
const defaultOptions = {
    watchQuery: { fetchPolicy: "network-only" },
    query: { fetchPolicy: "network-only" },
    mutate: { fetchPolicy: "network-only" },
};

// Apollo Client Setup
export const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: errorControl.concat(ApolloLink.from([errorLink, ...httpLinks])), // 4 parallel links
    queryDeduplication: false, // Prevent blocking due to request queueing
    defaultOptions,
});

// Detect when Network is Back & Refetch Queries
window.addEventListener("online", () => {
    console.log("Network restored! Refetching GraphQL queries...");
    client.refetchQueries({ include: "all" });
});

// Detect When Browser Tab Becomes Active Again
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        console.log("Browser tab activated. Refetching queries...");
        client.refetchQueries({ include: "all" });
    }
});