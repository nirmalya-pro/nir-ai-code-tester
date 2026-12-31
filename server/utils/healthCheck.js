export function checkSystemHealth() {
  const memoryUsage = process.memoryUsage();
  return {
    status: 'healthy',
    uptime: process.uptime(),
    heapUsedMB: Math.round(memoryUsage.heapUsed / 1024 / 1024),
    rssMB: Math.round(memoryUsage.rss / 1024 / 1024),
    timestamp: new Date().toISOString()
  };
}
