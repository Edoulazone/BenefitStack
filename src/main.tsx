/*
Apollo Client + token injection
Apollo intercepts each request so we can attach headers
In real life, you’d obtain a signed JWT from an identity provider
*/

import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloClient, InMemoryCache, ApolloProvider, createHttpLink } from '@apollo/client';
import App from './App';

// Read API URL from Vite env; fallback to dev default
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000/graphql';

// "link" defines how requests are sent; we use it to attach our demo token
const link = createHttpLink({
  uri: apiUrl,
  fetch: (uri, options: any) => {
    const token = localStorage.getItem('demo_jwt'); // our demo token (not secure)
    options.headers = {
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}), // add Authorization header if token exists
    };
    return fetch(uri, options);
  },
});

// Local cache for GraphQL results
const client = new ApolloClient({ link, cache: new InMemoryCache() });

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
);