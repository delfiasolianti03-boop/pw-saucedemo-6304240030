# Playwright E2E Testing — SauceDemo

![Playwright Tests](https://github.com/delfiasolianti03-boop/pw-saucedemo-6304240030/actions/workflows/playwright.yml/badge.svg)

Pengujian End-to-End (E2E) otomatis pada aplikasi [Swag Labs](https://www.saucedemo.com) menggunakan [Playwright](https://playwright.dev/docs/intro) dengan pendekatan Page Object Model (POM), _custom fixtures_, pengujian data-driven (`standard_user` vs `problem_user`), dan _Continuous Integration_ (CI) lintas browser (`chromium`, `firefox`, `webkit`) di [GitHub Actions](https://github.com/features/actions).

## Prasyarat & Instalasi Lokal

1. Pasang dependensi proyek:
   ```bash
   npm ci
   ```
