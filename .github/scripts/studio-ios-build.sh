#!/bin/bash
set -euo pipefail
case "$1" in Debug|Release) ;; *) exit 2 ;; esac
cd "${GITHUB_WORKSPACE:?}/code/test-app"
bunx --no-install expo prebuild --platform ios --no-install
pod install --project-directory=ios
xcodebuild -derivedDataPath "${DERIVED_DATA:?}" -workspace ios/thestraluitestapp.xcworkspace \
  -scheme thestraluitestapp -configuration "$1" -sdk iphonesimulator \
  -destination 'generic/platform=iOS Simulator' ARCHS=arm64 ONLY_ACTIVE_ARCH=YES RCT_REMOVE_LEGACY_ARCH=1
app="$DERIVED_DATA/Build/Products/$1-iphonesimulator/thestraluitestapp.app"
test -x "$app/thestraluitestapp"
echo "DETOX_IOS_APP_PATH=$app" >> "$GITHUB_ENV"
echo "MAESTRO_APP_PATH=$app" >> "$GITHUB_ENV"
