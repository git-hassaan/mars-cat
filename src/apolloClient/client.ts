import { ApolloClient, ApolloLink, InMemoryCache, HttpLink, from, DefaultOptions, WatchQueryFetchPolicy } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { RetryLink } from "@apollo/client/link/retry";
import { errorControl } from "../helpers/errorHandler";
import { getCookie } from "src/helpers/custom-hooks/GetCookie";

// Environment variable for GraphQL API endpoint
const reactAppEndPoint: string | undefined = process.env.REACT_APP_ENDPOINT;
const parallelLinksCount: number = parseInt(process.env.REACT_APP_PARALLEL_LINKS || "4", 10);

// Detect Safari & Fix Keep-Alive Issue
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
const keepAliveFix: RequestInit = isSafari ? { keepalive: false } : {};

// Custom Fetch with Timeout to Prevent Stuck Requests
const customFetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const timeout = new Promise<Response>((_, reject) =>
        setTimeout(() => reject(new Error("Request timed out")), 10000) // 10 sec timeout
    );
    return Promise.race([fetch(input, init), timeout]);
};

// Function to Create HTTP Links (Used for Parallel Requests)
const createHttpLink = (): HttpLink =>
    new HttpLink({
        uri: reactAppEndPoint,
        fetch: customFetch,
        headers: {
            "Content-Type": "application/json",
            authorization: "Bearer " + getCookie("access_token"),
        },
    });

// Create Parallel HTTP Links to Prevent Blocking
const httpLinks: HttpLink[] = Array.from({ length: parallelLinksCount }, createHttpLink);

// Error Handling (Detecting Network & Server Errors)
const errorLink = onError(({ networkError, graphQLErrors }) => {
    if (graphQLErrors) {
        graphQLErrors.forEach(({ message, locations, path }) => {
            console.error(`[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`);
            // Optionally show a toast notification to the user
        });
    }
    if (networkError) {
        console.error(`[Network error]: ${networkError.message}`);
        // Optionally show a toast notification to the user
    }
});

// Retry Logic for Failed Requests
const retryLink = new RetryLink({
    delay: {
        initial: 300,
        max: Infinity,
        jitter: true,
    },
    attempts: {
        max: 3,
        retryIf: (error) => !!error,
    },
});

// Define the fetch policy type
const fetchPolicy: WatchQueryFetchPolicy = "network-only";

// Prevent Request Deduplication & Force Network Fetch
const defaultOptions: DefaultOptions = {
    watchQuery: { fetchPolicy },
    query: { fetchPolicy },
    mutate: { fetchPolicy },
};

// Apollo Client Setup
export const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: errorControl.concat(ApolloLink.from([errorLink, retryLink, ...httpLinks])), // Add retryLink
    queryDeduplication: false,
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