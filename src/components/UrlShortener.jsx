import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, Grid } from '@mui/material';
import { useLinkStore } from '../context/UrlContext';
import { useEventLogger } from '../context/LogContext';

const MAX_URLS = 5;

const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const isAlphanumeric = (str) => /^[a-zA-Z0-9]+$/.test(str);

export default function UrlShortener() {
  const [inputs, setInputs] = useState([
    { url: '', validity: '', shortcode: '' },
  ]);
  const [results, setResults] = useState([]);
  const [errors, setErrors] = useState([]);
  const { addUrl } = useLinkStore();
  const { logEvent } = useEventLogger();

  const handleInputChange = (idx, field, value) => {
    setInputs(inputs => inputs.map((input, i) =>
      i === idx ? { ...input, [field]: value } : input
    ));
  };

  const addInput = () => {
    if (inputs.length < MAX_URLS) {
      setInputs([...inputs, { url: '', validity: '', shortcode: '' }]);
    }
  };

  const removeInput = (idx) => {
    setInputs(inputs => inputs.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newResults = [];
    let newErrors = [];
    inputs.forEach((input, idx) => {
      const { url, validity, shortcode } = input;
      if (!url) {
        newErrors[idx] = 'URL is required.';
  logEvent('validation_failure', { reason: 'URL required', idx });
        return;
      }
      if (!isValidUrl(url)) {
        newErrors[idx] = 'Invalid URL format.';
  logEvent('validation_failure', { reason: 'Invalid URL', url, idx });
        return;
      }
      if (shortcode && (!isAlphanumeric(shortcode) || shortcode.length > 12)) {
        newErrors[idx] = 'Shortcode must be alphanumeric and ≤12 chars.';
  logEvent('validation_failure', { reason: 'Invalid shortcode', shortcode, idx });
        return;
      }
      let validityInt = validity ? parseInt(validity, 10) : 30;
      if (validity && (isNaN(validityInt) || validityInt <= 0)) {
        newErrors[idx] = 'Validity must be a positive integer.';
  logEvent('validation_failure', { reason: 'Invalid validity', validity, idx });
        return;
      }
      try {
        const code = addUrl(url, validityInt, shortcode);
  logEvent('url_created', { url, code, validity: validityInt });
        newResults[idx] = { url, code, expiry: validityInt };
        newErrors[idx] = '';
      } catch (err) {
        newErrors[idx] = err.message;
  logEvent('validation_failure', { reason: err.message, url, shortcode, idx });
      }
    });
    setResults(newResults);
    setErrors(newErrors);
  };

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>URL Shortener</Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {inputs.map((input, idx) => (
              <React.Fragment key={idx}>
                <Grid item xs={12} md={5}>
                  <TextField
                    label="Original URL"
                    value={input.url}
                    onChange={e => handleInputChange(idx, 'url', e.target.value)}
                    fullWidth
                    error={!!errors[idx]}
                    helperText={errors[idx]}
                  />
                </Grid>
                <Grid item xs={6} md={2}>
                  <TextField
                    label="Validity (min)"
                    value={input.validity}
                    onChange={e => handleInputChange(idx, 'validity', e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6} md={3}>
                  <TextField
                    label="Custom Shortcode"
                    value={input.shortcode}
                    onChange={e => handleInputChange(idx, 'shortcode', e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  {inputs.length > 1 && (
                    <Button color="error" onClick={() => removeInput(idx)} sx={{ mt: 1 }}>
                      Remove
                    </Button>
                  )}
                </Grid>
              </React.Fragment>
            ))}
          </Grid>
          <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
            <Button variant="contained" type="submit">Shorten</Button>
            {inputs.length < MAX_URLS && (
              <Button variant="outlined" onClick={addInput}>Add URL</Button>
            )}
          </Box>
        </form>
        {results.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6">Shortened URLs</Typography>
            {results.map((res, idx) =>
              res && (
                <Paper key={idx} sx={{ p: 2, my: 1 }}>
                  <Typography>Original: {res.url}</Typography>
                  <Typography>
                    Shortened: <a href={`/${res.code}`} target="_blank" rel="noopener noreferrer">http://localhost:3000/{res.code}</a>
                  </Typography>
                  <Typography>Expires in: {res.expiry} min</Typography>
                </Paper>
              )
            )}
          </Box>
        )}
      </Paper>
    </Box>
  );
}
