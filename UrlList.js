import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableRow, Paper } from '@mui/material';

const UrlList = ({ urls }) => {
  return (
    <Paper sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Original URL</TableCell>
            <TableCell>Short Code</TableCell>
            <TableCell>Valid Until</TableCell>
            <TableCell>Click Data</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((url, index) => (
            <TableRow key={index}>
              <TableCell>{url.original}</TableCell>
              <TableCell>{url.short}</TableCell>
              <TableCell>{url.validUntil ? new Date(url.validUntil).toLocaleString() : 'N/A'}</TableCell>
              <TableCell>{url.clicks ? JSON.stringify(url.clicks) : 'No clicks'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default UrlList;