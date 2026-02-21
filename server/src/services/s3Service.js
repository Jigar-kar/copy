// Intentionally abstracted for production wiring with AWS SDK v3.
export const uploadToS3 = async ({ file }) => {
  // In production: stream file buffer to S3 and return public URL.
  return `https://example-bucket.s3.amazonaws.com/${Date.now()}-${file.originalname}`;
};
