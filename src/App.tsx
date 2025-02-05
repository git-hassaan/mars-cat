import { client } from "src/apolloClient/client";
import { ApolloProvider } from '@apollo/client';
// import { gql } from "@apollo-boost";
import { Authentication } from "src/components/authentication/Authentication";
import { useEffect, useState } from 'react';
import Routing from './routes/Routing';
import { getCookie } from "./helpers/custom-hooks/GetCookie";
import { BrowserRouter } from "react-router-dom";

function App(props: any) {
  const [isAuthenticated, setIsAuthentication] = useState(0);
  // useEffect(() => {
  //   if (localStorage.getItem('access_token')) {
  //     setIsAuthentication(1);
  //   }
  // }, []);

  useEffect(() => {
    const accessToken = getCookie('access_token');
    if (accessToken) {
      setIsAuthentication(1);
    }
  }, []);


  return (
    <BrowserRouter>
      <ApolloProvider client={client}>
        <Authentication history={props.history} />
        {isAuthenticated !== 0 && <Routing />}
      </ApolloProvider>
    </BrowserRouter>
  );
}
export default App;
