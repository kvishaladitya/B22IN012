import React, { createContext, useContext } from 'react';
import tokenData from '../../token.json';

const TokenContext = createContext();

export const useToken = () => useContext(TokenContext);

export const TokenProvider = ({ children }) => {
  // tokenData is imported from token.json
  return (
    <TokenContext.Provider value={tokenData}>
      {children}
    </TokenContext.Provider>
  );
};
