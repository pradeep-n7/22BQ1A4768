import React, { useState } from 'react';
import { TextField, Button, Box, Alert, Table, TableBody, TableCell, TableHead, TableRow, Paper } from '@mui/material';
import logger from '../utils/logging';

const UrlShortener = () => {
  const [url, setUrl] = useState('');
  const [validity, setValidity] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [shortUrls, setShortUrls] = useState([]);
  const [error, setError] = useState('');

  const handleShorten = () => {
    if (shortUrls.length >= 5) {
      setError('Maximum limit of 5 URLs reached');
      return;
    }
    if (!isValidUrl(url)) {
      setError('Invalid URL format');
      return;
    }
    setError('');
    const shortCode = customCode || generateShortCode();
    const validUntil = validity ? new Date(Date.now() + validity * 60000).toLocaleString() : 'N/A';
    setShortUrls([...shortUrls, { original: url, short: shortCode, validUntil, clicks: [] }]);
    logger.log(`Shortened URL: ${url} to ${shortCode}`);
    setUrl(''); setValidity(''); setCustomCode('');
  };

  const isValidUrl = (string) => {
    try { new URL(string); return true; } catch (_) { return false; }
  };

  const generateShortCode = () => Math.random().toString(36).substr(2, 5);

  return (
    <Box
      sx={{
        p: 3,
        maxWidth: '900px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 6px 12px rgba(0, 0, 0, 0.1)',
        minHeight: '100vh',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
        },
      }}
    >
      <h1
        style={{
          textAlign: 'center',
          color: '#1976d2',
          fontSize: '2.5rem',
          marginBottom: '30px',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '2px',
        }}
      >
        URL Shortener
      </h1>
      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 4,
            border: '2px solid #d32f2f',
            borderRadius: '8px',
            backgroundColor: '#ffebee',
            color: '#d32f2f',
            '& .MuiAlert-icon': {
              color: '#d32f2f',
            },
          }}
        >
          {error}
        </Alert>
      )}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          '& > *': {
            flex: '1',
          },
        }}
      >
        <TextField
          label="Enter URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          sx={{
            mr: 2,
            mb: 2,
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#1976d2',
                borderWidth: '2px',
              },
              '&:hover fieldset': {
                borderColor: '#1565c0',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#0d47a1',
                borderWidth: '2px',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#1976d2',
              fontWeight: '600',
            },
          }}
        />
        <TextField
          label="Validity (minutes)"
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
          sx={{
            mr: 2,
            mb: 2,
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#757575',
                borderWidth: '2px',
              },
              '&:hover fieldset': {
                borderColor: '#616161',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#424242',
                borderWidth: '2px',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#757575',
              fontWeight: '600',
            },
          }}
        />
        <TextField
          label="Custom Shortcode"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
          sx={{
            mr: 2,
            mb: 2,
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#757575',
                borderWidth: '2px',
              },
              '&:hover fieldset': {
                borderColor: '#616161',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#424242',
                borderWidth: '2px',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#757575',
              fontWeight: '600',
            },
          }}
        />
        <Button
          variant="contained"
          onClick={handleShorten}
          sx={{
            mb: 4,
            backgroundColor: '#1976d2',
            '&:hover': {
              backgroundColor: '#1565c0',
              transform: 'scale(1.05)',
            },
            padding: '12px 24px',
            fontSize: '1.2rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            borderRadius: '8px',
            transition: 'all 0.3s ease',
          }}
        >
          Shorten
        </Button>
      </Box>
      <Paper
        sx={{
          mt: 4,
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: '#1976d2',
                '& .MuiTableCell-root': {
                  color: '#ffffff',
                  fontWeight: '600',
                  padding: '12px',
                },
              }}
            >
              <TableCell>Original URL</TableCell>
              <TableCell>Short Code</TableCell>
              <TableCell>Valid Until</TableCell>
              <TableCell>Click Data</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {shortUrls.map((url, index) => (
              <TableRow
                key={index}
                sx={{
                  '&:hover': {
                    backgroundColor: '#f5f5f5',
                    cursor: 'pointer',
                  },
                  '& .MuiTableCell-root': {
                    padding: '12px',
                    borderBottom: '1px solid #e0e0e0',
                  },
                }}
              >
                <TableCell>{url.original}</TableCell>
                <TableCell>{url.short}</TableCell>
                <TableCell>{url.validUntil}</TableCell>
                <TableCell>{url.clicks.length ? JSON.stringify(url.clicks) : 'No clicks'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default UrlShortener;