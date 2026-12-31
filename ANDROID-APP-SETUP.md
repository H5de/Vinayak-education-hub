# Vinayak Educational Hub — Android APK setup

This branch adds a Capacitor-based Android packaging path without changing the existing website pages or Supabase configuration.

## Build an APK

1. Open the repository's **Actions** tab.
2. Select **Build Android APK**.
3. Select **Run workflow** on branch `feature/android-apk-setup`.
4. After the workflow succeeds, open its run and download the `vinayak-educational-hub-debug-apk` artifact.
5. Extract the artifact ZIP to get `app-debug.apk`, then install it on a test Android device.

A push to this feature branch also starts a build.

## Important authentication validation

The APK packages the existing HTML files into a Capacitor WebView. Supabase email/password and Google OAuth must be tested on a real device before this app is considered production-ready. Google OAuth redirects can behave differently in a Capacitor origin than in a normal hosted website; if needed, configure a supported native/deep-link OAuth callback and the corresponding Supabase redirect allow-list before release. Do not weaken role checks or database Row Level Security to make the app work.

## Safety and release notes

- This branch does not change `main` or any live hosting configuration.
- The APK is a **debug build**, not a signed production release.
- The APK and website use the same Supabase backend, so real attendance data may be shared.
- Never put a Supabase service-role key or other server secret in client-side files.
- Review and test student, staff, admin, sign-out, password-reset, Google sign-in, and attendance workflows before merging or distributing.
