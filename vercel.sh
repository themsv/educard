#!/bin/bash

if [[ $VERCEL_ENV == "production"  ]] ; then 
  git log -1 --pretty=oneline --abbrev-commit | grep -w "[deploy]" && exit 1 || exit 0
else
  exit 1
fi