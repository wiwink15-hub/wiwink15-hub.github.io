# Panduan Deployment ke GitHub Pages

Proyek ini telah dikonfigurasi untuk deployment ke GitHub Pages dengan direktori root (/).

## Konfigurasi Vite

File `vite.config.ts` telah diatur dengan:
- **base: '/'** - Website akan berjalan di root direktori GitHub Pages Anda
- **host: '0.0.0.0'** - Memungkinkan server dev berjalan di Replit
- **port: 5000** - Port standar untuk Replit

## GitHub Actions Workflow

Workflow deployment otomatis telah dibuat di `.github/workflows/deploy.yml` yang akan:
1. Build proyek secara otomatis ketika Anda push ke branch `main`
2. Upload hasil build ke GitHub Pages
3. Deploy website Anda

## Cara Mengaktifkan GitHub Pages

1. Push proyek ini ke repository GitHub Anda
2. Buka repository di GitHub
3. Pergi ke **Settings** → **Pages**
4. Di bagian **Source**, pilih **GitHub Actions**
5. Workflow akan otomatis berjalan setiap kali Anda push ke branch `main`

## Pengembangan Lokal

Untuk development di Replit, server sudah berjalan di port 5000. Anda dapat melihat preview di webview Replit.

## Perintah Penting

```bash
# Menjalankan dev server
npm run dev

# Build untuk production
npm run build

# Preview build production
npm run preview
```

## Catatan

- Website Anda akan dapat diakses di `https://<username>.github.io/`
- Jika menggunakan repository dengan nama custom, website akan di `https://<username>.github.io/<repo-name>/`
- Untuk repo dengan nama custom, ubah `base: '/'` menjadi `base: '/<repo-name>/'` di `vite.config.ts`
