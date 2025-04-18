#!/bin/bash

COMMIT_MESSAGE=$(git log -1 --pretty=%B)

if [[ "$COMMIT_MESSAGE" == *"[deploy]"* ]]; then
  echo "Deploy keyword found. Proceeding with build."
  exit 1 # Exit with a non-zero status to indicate NOT to ignore the build
else
  echo "Deploy keyword not found. Skipping build."
  exit 0 # Exit with a zero status to indicate to ignore the build
fi