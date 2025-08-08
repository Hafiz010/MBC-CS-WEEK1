import Redis from 'ioredis';
import fs from 'fs';

let redisPassword = '';

try {
  // Try to read password from Docker secret
  redisPassword = fs.readFileSync('/run/secrets/redis_password', 'utf-8').trim();
  console.log('✅ Redis password loaded from Docker secret');
} catch (err) {
  console.warn('⚠️ Gagal membaca Docker Secret, menggunakan fallback env.');
  redisPassword = process.env.REDIS_PASSWORD || '';
}

export const redis = new Redis({
  host: process.env.REDIS_HOST || 'redis',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  password: redisPassword,
  maxRetriesPerRequest: 3,
});

// Test Redis connection
redis.on('connect', () => {
  console.log('✅ Connected to Redis');
});

redis.on('error', (err) => {
  console.error('❌ Redis connection error:', err);
}); 