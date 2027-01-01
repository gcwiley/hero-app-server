import path from 'node:path';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Storage } from '@google-cloud/storage';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// fix this!

const BUCKET_NAME = process.env.GCS_BUCKET_NAME || 'fix this';

const MIME_TO_EXT = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

let storageClient;

// fix this!
export function getBucket() {}

// fix this!
export async function uploadImageToBucket() {}
