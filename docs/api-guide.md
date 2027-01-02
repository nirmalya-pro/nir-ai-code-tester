# API Query Parameters Guide

## Pagination
All list and search endpoints support standard pagination query parameters:
- `page`: Page number (1-indexed, default `1`).
- `limit`: Number of items per page (default `10`, max `100`).

## Response Envelope
Paginated responses return metadata alongside the data array for seamless frontend integration.
