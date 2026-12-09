import { GetObjectCommand, HeadObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { z } from "zod";

const objectKey = z.string().max(1024).regex(/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\/[A-Za-z0-9_-]+\.(?:m4a|mp3|ogg|webp|png|jpg|pdf|mp4)$/);
const catalogSchema = z.record(z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/), z.object({
  key: objectKey,
  type: z.enum(["audio", "image", "document", "video"]),
}));

export function readMediaCatalog(raw: string | undefined) {
  return catalogSchema.parse(raw ? JSON.parse(raw) : {});
}

let storage: { bucket: string; client: S3Client } | undefined;

function mediaStorage() {
  if (storage) return storage;
  const endpoint = process.env.MEDIA_S3_ENDPOINT;
  const bucket = process.env.MEDIA_BUCKET;
  const accessKeyId = process.env.MEDIA_READ_ACCESS_KEY_ID;
  const secretAccessKey = process.env.MEDIA_READ_SECRET_ACCESS_KEY;
  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
    throw new Error("Media storage is not configured");
  }

  const baseUrl = new URL(endpoint);
  if (baseUrl.protocol !== "https:" || baseUrl.username || baseUrl.password || baseUrl.pathname !== "/" || baseUrl.search || baseUrl.hash) {
    throw new Error("Media storage requires an HTTPS endpoint origin");
  }

  const client = new S3Client({
    endpoint: baseUrl.origin,
    region: process.env.MEDIA_S3_REGION ?? "auto",
    forcePathStyle: true,
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
    credentials: { accessKeyId, secretAccessKey },
  });
  storage = { bucket, client };
  return storage;
}

export async function signMediaObject(key: string, expiresIn: number) {
  const { bucket, client } = mediaStorage();
  return getSignedUrl(client, new GetObjectCommand({ Bucket: bucket, Key: objectKey.parse(key) }), { expiresIn });
}

export async function verifyMediaStorage() {
  const { bucket, client } = mediaStorage();
  await client.send(new HeadObjectCommand({ Bucket: bucket, Key: "verification/" }), {
    abortSignal: AbortSignal.timeout(5_000),
  });
}

export async function readPrivatePaperAsset(key: string, range: string | null, signal: AbortSignal) {
  const { bucket, client } = mediaStorage();
  return client.send(new GetObjectCommand({
    Bucket: bucket, Key: objectKey.parse(key), Range: range ?? undefined,
  }), { abortSignal: signal });
}
