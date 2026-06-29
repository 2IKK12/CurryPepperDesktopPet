#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="${1:-v044}"
APP_NAME="CurryPepperDesktopPet-${VERSION}.app"
STAGE_DIR="/private/tmp/${APP_NAME%.app}-stage"
APP_DIR="/private/tmp/${APP_NAME}"
ZIP_PATH="${ROOT_DIR}/outputs/CurryPepperDesktopPet-${VERSION}.zip"

rm -rf "${STAGE_DIR}" "${APP_DIR}"
mkdir -p "${STAGE_DIR}/Contents/MacOS" "${STAGE_DIR}/Contents/Resources/web"

swiftc \
  -module-cache-path "${ROOT_DIR}/work/native-pet/module-cache" \
  "${ROOT_DIR}/work/native-pet/main.swift" \
  -o "${STAGE_DIR}/Contents/MacOS/CurryPepperDesktopPet"

cp "${ROOT_DIR}/work/native-pet/Info.plist" "${STAGE_DIR}/Contents/Info.plist"
cp "${ROOT_DIR}/work/native-pet/AppIcon.icns" "${STAGE_DIR}/Contents/Resources/AppIcon.icns"
cp "${ROOT_DIR}/outputs/cat-desktop-pet-app/index.html" "${STAGE_DIR}/Contents/Resources/web/index.html"
cp "${ROOT_DIR}/outputs/cat-desktop-pet-app/styles.css" "${STAGE_DIR}/Contents/Resources/web/styles.css"
cp "${ROOT_DIR}/outputs/cat-desktop-pet-app/app.js" "${STAGE_DIR}/Contents/Resources/web/app.js"

mv "${STAGE_DIR}" "${APP_DIR}"
xattr -cr "${APP_DIR}"
codesign --force --deep --sign - "${APP_DIR}"
codesign --verify --deep --strict "${APP_DIR}"

rm -f "${ZIP_PATH}"
(cd /private/tmp && zip -r -X "${ZIP_PATH}" "${APP_NAME}")

echo "Built ${ZIP_PATH}"
