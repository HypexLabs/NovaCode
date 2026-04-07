# Android Build Guide for NovaCode

This guide explains how to set up GitHub Actions to automatically build your React application into an Android APK using **Capacitor**.

## 1. Automated Setup

The GitHub Action workflow (`.github/workflows/android-build.yml`) is now configured to automatically:
- Install all dependencies (including Capacitor).
- Initialize Capacitor if `capacitor.config.ts` is missing.
- Add and sync the Android platform.
- Build the APK.

This means you don't *have* to run these commands manually if you just want to build via GitHub Actions. However, for local development, you should still run:

```bash
# Install Capacitor dependencies
npm install @capacitor/core @capacitor/cli @capacitor/android

# Initialize Capacitor
npx cap init NovaCode com.novacode.app --web-dir dist

# Add the Android platform
npx cap add android
```

## 2. GitHub Secrets Setup

To build a **signed** release APK, you will need to add the following secrets to your GitHub Repository (**Settings > Secrets and variables > Actions**):

| Secret Name | Description |
|-------------|-------------|
| `ANDROID_KEYSTORE_BASE64` | Your `.jks` keystore file converted to a Base64 string. |
| `ANDROID_KEYSTORE_PASSWORD` | The password for your keystore. |
| `ANDROID_KEY_ALIAS` | The alias for your signing key. |
| `ANDROID_KEY_PASSWORD` | The password for your signing key. |

### How to generate a Base64 Keystore:
```bash
base64 -w 0 my-release-key.jks > keystore_base64.txt
```

## 3. Workflow Explanation

The provided workflow (`.github/workflows/android-build.yml`) performs the following steps:

1. **Environment Setup**: Installs Node.js, Java 17, and the Android SDK.
2. **Web Build**: Runs `npm run build` to generate the production React files in the `dist/` folder.
3. **Capacitor Sync**: Copies the web files into the `android/` project and updates dependencies.
4. **Gradle Build**: Uses the Android Gradle wrapper to compile the project into a debug APK.
5. **Artifact Upload**: Saves the generated `.apk` file as a downloadable artifact in the GitHub Actions run.

## 4. Building for Release

The current workflow builds a **Debug APK**. To build a **Release AAB** (for Play Store), update the Gradle command in the workflow:

```yaml
- name: Build Android Release
  run: |
    cd android
    ./gradlew bundleRelease
```

## 5. Troubleshooting

- **Web Dir Mismatch**: Ensure the `webDir` in `capacitor.config.ts` matches your build output folder (usually `dist` or `build`).
- **Java Version**: Capacitor 6+ requires Java 17.
- **Permissions**: If the build fails on `gradlew`, ensure the workflow has `chmod +x gradlew`.
