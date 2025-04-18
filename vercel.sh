#!/bin/bash

if [[ $VERCEL_ENV == "production"  ]] ; then 
  if [[ $VERCEL_GIT_COMMIT_MESSAGE == *"[deploy]"* ]]; then
    echo "✅ - Build can proceed"
    exit 1;
  else
    echo "🛑 - Build cancelled"
    exit 0;
  fi
else
  exit 1
fi