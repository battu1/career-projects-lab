const http = require('node:http');
const os = require('node:os');

let requests = 0;
let failures = 0;
const started = Date.now();

const server = http.createServer((req, res) => {
  requests += 1;
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/metrics') {
    const memory = process.memoryUsage();
    const body = [
      '# HELP demo_http_requests_total Total HTTP requests seen by the demo service.',
      '# TYPE demo_http_requests_total counter',
      'demo_http_requests_total ' + requests,
      '# HELP demo_http_failures_total Demonstration failures returned by the service.',
      '# TYPE demo_http_failures_total counter',
      'demo_http_failures_total ' + failures,
      '# HELP demo_process_uptime_seconds Process uptime in seconds.',
      '# TYPE demo_process_uptime_seconds gauge',
      'demo_process_uptime_seconds ' + Math.floor((Date.now() - started) / 1000),
      '# HELP demo_process_resident_memory_bytes Resident memory in bytes.',
      '# TYPE demo_process_resident_memory_bytes gauge',
      'demo_process_resident_memory_bytes ' + memory.rss,
      '# HELP demo_host_cpu_count Number of logical CPUs on the host.',
      '# TYPE demo_host_cpu_count gauge',
      'demo_host_cpu_count ' + os.cpus().length,
      '',
    ].join('\n');
    res.writeHead(200, { 'content-type': 'text/plain; version=0.0.4; charset=utf-8' });
    return res.end(body);
  }

  if (url.pathname === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  if (url.pathname === '/fail') {
    failures += 1;
    res.writeHead(503, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ error: 'demonstration failure' }));
  }

  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ service: 'monitoring-lab', status: 'running' }));
});

server.listen(Number(process.env.PORT || 3000), '0.0.0.0');
