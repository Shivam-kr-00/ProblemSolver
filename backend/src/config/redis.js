import Redis from 'ioredis';
import { env } from './env.js';

let redisClient;

if (!global.redis) {
  const isTls = env.upstashRedisUrl?.startsWith('rediss://');

  global.redis = new Redis(env.upstashRedisUrl, {
    maxRetriesPerRequest: null,
    enableOfflineQueue: false,
    ...(isTls && { tls: {} }), // Enables TLS for Upstash (rediss://), skips it for local/CI (redis://)
  });
}

redisClient = global.redis;

redisClient.on('connect', () => {
  console.log(' Successfully connected to Redis!');
});

redisClient.on('error', (err) => {
  console.error(' Redis Connection Error:', err);
});

export { redisClient };
