import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { env } from '../config/env';

const s3Client = new S3Client({
  region: env.S3_REGION,
  endpoint: env.S3_ENDPOINT,
  credentials: {
    accessKeyId: env.S3_ACCESS_KEY,
    secretAccessKey: env.S3_SECRET_KEY
  }
});

export async function uploadMediaToS3(key: string, body: Buffer, bucket: string): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: body,
    ContentType: 'application/octet-stream'
  });

  await s3Client.send(command);
  return `https://${bucket}.s3.${env.S3_REGION}.amazonaws.com/${key}`;
}

export async function getMediaFromS3(key: string, bucket: string): Promise<Buffer | undefined> {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key
  });

  try {
    const response = await s3Client.send(command);
    return response.Body ? (await streamToBuffer(response.Body as any)) : undefined;
  } catch (error) {
    console.error('Error getting media from S3:', error);
    return undefined;
  }
}

async function streamToBuffer(stream: NodeJS.ReadableStream): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    stream.on('data', chunk => chunks.push(chunk));
    stream.on('error', reject);
    stream.on('end', () => resolve(Buffer.concat(chunks)));
  });
}
