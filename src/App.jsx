import React from 'react';
import { BrowserRouter, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import AppRoutes from './routes';
import { EventLoggerProvider } from './context/LogContext';
import { LinkStoreProvider } from './context/UrlContext';
import { TokenProvider } from './context/TokenContext';

function App() {
  return (
    <TokenProvider>
      <EventLoggerProvider>
        <LinkStoreProvider>
          <BrowserRouter>
            <AppBar position="static">
              <Container maxWidth="lg">
                <Toolbar>
                  <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    URL Shortener
                  </Typography>
                  <Button color="inherit" component={Link} to="/">Shortener</Button>
                  <Button color="inherit" component={Link} to="/stats">Statistics</Button>
                </Toolbar>
              </Container>
            </AppBar>
            <AppRoutes />
          </BrowserRouter>
        </LinkStoreProvider>
      </EventLoggerProvider>
    </TokenProvider>
  );
}

export default App;
