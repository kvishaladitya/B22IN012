import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLinkStore } from '../context/UrlContext';
import { useEventLogger } from '../context/LogContext';
import { Box, Typography, Paper } from '@mui/material';

function getGeo() {
  // Simulate coarse geolocation (random country code)
  const countries = ['US', 'IN', 'DE', 'FR', 'BR', 'CN', 'JP', 'GB', 'CA', 'AU'];
  return countries[Math.floor(Math.random() * countries.length)];
}

export default function RedirectHandler() {
  const { shortcode } = useParams();
  const { urls, recordClick } = useLinkStore();
  const { logEvent } = useEventLogger();
  const navigate = useNavigate();

  useEffect(() => {
    const urlObj = urls.find(u => u.shortcode === shortcode);
    if (!urlObj) {
  logEvent('redirection_failed', { shortcode, reason: 'Not found' });
      return;
    }
    if (Date.now() > urlObj.expiry) {
  logEvent('redirection_failed', { shortcode, reason: 'Expired' });
      return;
    }
    // Log and record click
    const clickData = {
      timestamp: Date.now(),
      referrer: document.referrer,
      geo: getGeo(),
    };
    recordClick(shortcode, clickData);
  logEvent('redirection', { shortcode, to: urlObj.originalUrl });
    // Redirect after short delay
    setTimeout(() => {
      window.location.href = urlObj.originalUrl;
    }, 1200);
  }, [shortcode, urls, recordClick, logEvent]);

  const urlObj = urls.find(u => u.shortcode === shortcode);
  if (!urlObj) {
    return (
      <Box sx={{ maxWidth: 500, mx: 'auto', mt: 8 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" color="error">Short URL not found.</Typography>
        </Paper>
      </Box>
    );
  }
  if (Date.now() > urlObj.expiry) {
    return (
      <Box sx={{ maxWidth: 500, mx: 'auto', mt: 8 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" color="error">This link has expired.</Typography>
        </Paper>
      </Box>
    );
  }
  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 8 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Redirecting to original URL...</Typography>
        <Typography variant="body2">{urlObj.originalUrl}</Typography>
      </Paper>
    </Box>
  );
}
