#!/usr/bin/env bash

set -e

cd "$(git rev-parse --show-toplevel)"

echo "Cleaning build directory"
rm -rf dist

echo "Installing dependencies"
npm ci

echo "Building (vite + esbuild)"
NODE_ENV=production npm run build

echo "Build finished"
