# Microservices Scaling & Deployment Guide

## Overview
NIR AI : CODE TESTER can be scaled horizontally behind a load balancer (such as Nginx or AWS ALB) using Redis for shared session state and rate limiting persistence.

## Scaling Best Practices
1. **Stateless API Gateway:** All AST parsing endpoints are stateless.
2. **WebSocket Sticky Sessions:** Ensure sticky sessions are enabled on your load balancer for real-time WebSocket telemetry streams.
