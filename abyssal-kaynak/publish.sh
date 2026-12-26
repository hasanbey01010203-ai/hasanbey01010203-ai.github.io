#!/bin/sh
set -eu
npm run build
mkdir -p ../abyssal
cp -R dist/. ../abyssal/
