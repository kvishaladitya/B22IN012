import React from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useLinkStore } from '../context/UrlContext';

export default function Statistics() {
  const { urls } = useLinkStore();

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>URL Shortener Statistics</Typography>
        {urls.length === 0 ? (
          <Typography>No URLs shortened yet.</Typography>
        ) : (
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Shortened URL</TableCell>
                  <TableCell>Original URL</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell>Expires At</TableCell>
                  <TableCell>Clicks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {urls.map((u, idx) => (
                  <TableRow key={idx}>
                    <TableCell>
                      <a href={`/${u.shortcode}`} target="_blank" rel="noopener noreferrer">
                        http://localhost:3000/{u.shortcode}
                      </a>
                    </TableCell>
                    <TableCell>{u.originalUrl}</TableCell>
                    <TableCell>{new Date(u.createdAt).toLocaleString()}</TableCell>
                    <TableCell>{new Date(u.expiry).toLocaleString()}</TableCell>
                    <TableCell>{u.clicks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        {urls.map((u, idx) => (
          u.clickDetails.length > 0 && (
            <Box key={idx} sx={{ mt: 3 }}>
              <Typography variant="subtitle1">Clicks for {u.shortcode}:</Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Timestamp</TableCell>
                    <TableCell>Referrer</TableCell>
                    <TableCell>Geolocation</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {u.clickDetails.map((c, i) => (
                    <TableRow key={i}>
                      <TableCell>{new Date(c.timestamp).toLocaleString()}</TableCell>
                      <TableCell>{c.referrer || 'Direct'}</TableCell>
                      <TableCell>{c.geo || 'Unknown'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          )
        ))}
      </Paper>
    </Box>
  );
}
