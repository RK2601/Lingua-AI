import {
  S3Client,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "../lib/env";

const requireS3Config = () => {
  if (!env.awsRegion || !env.awsAccessKeyId || !env.awsSecretAccessKey || !env.s3Bucket) {
    throw new Error("AWS S3 configuration is missing");
  }
};

const s3Client = new S3Client({
  region: env.awsRegion,
  credentials: {
    accessKeyId: env.awsAccessKeyId,
    secretAccessKey: env.awsSecretAccessKey,
  },
});

export const getUploadUrl = async (key: string, contentType: string) => {
  requireS3Config();
  const command = new PutObjectCommand({
    Bucket: env.s3Bucket,
    Key: key,
    ContentType: contentType,
  });
  return getSignedUrl(s3Client, command, { expiresIn: 3600 });
};

export const uploadBuffer = async (
  key: string,
  buffer: Buffer,
  contentType: string
) => {
  requireS3Config();
  await s3Client.send(
    new PutObjectCommand({
      Bucket: env.s3Bucket,
      Key: key,
      Body: buffer,
      ContentType: contentType,
    })
  );

  return `https://${env.s3Bucket}.s3.${env.awsRegion}.amazonaws.com/${key}`;
};

export const getFileUrl = (key: string) =>
  `https://${env.s3Bucket}.s3.${env.awsRegion}.amazonaws.com/${key}`;
