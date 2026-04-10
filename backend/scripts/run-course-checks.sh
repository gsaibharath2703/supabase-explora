#!/bin/sh
set -eu

npm test
node scripts/verify-api-flow.js
