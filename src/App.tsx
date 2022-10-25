import Home from 'src/pages/home/Home';
import { client } from "src/apolloClient/client";
import { ApolloProvider } from '@apollo/client';
function App() {
    return (
      <ApolloProvider client={client}>
       <Home/>
      </ApolloProvider>
    );
}
export default App;
