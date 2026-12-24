#!/bin/sh
# Build and publish the site to S3 + CloudFront. Requires `aws login`.
set -eu
cd "$(dirname "$0")/.."

BUCKET=id-generator-site-dcd9f3d2
DISTRIBUTION=E25N7SNHFH6OGU
export AWS_REGION=eu-west-1 AWS_PAGER=""

OUT=$(mktemp -d)
trap 'rm -rf "$OUT"' EXIT
npx vite build --outDir "$OUT" --emptyOutDir

# Same one-year cache the site had in vercel.json. Rename a file or add ?v=N when its content changes.
aws s3 sync "$OUT" "s3://$BUCKET" --exclude index.html \
  --cache-control "public, max-age=31536000, immutable" --only-show-errors

# index.html goes last and is always revalidated, so visitors pick up new builds immediately.
aws s3 cp "$OUT/index.html" "s3://$BUCKET/index.html" \
  --cache-control "public, max-age=0, must-revalidate" --only-show-errors

aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION" --paths "/*" \
  --query Invalidation.Status --output text
