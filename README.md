# Berita Update - Portal Berita Terkini

Portal berita online terkini yang menyajikan informasi lokal dan nasional dari berbagai bidang: berita, science, lifestyle, hiburan, olahraga, ekonomi, dan otomotif.

🌐 **Live Site**: https://wiwink15-hub.github.io/

## Development

Jalankan development server:

```bash
npm install
npm run dev
```

Server akan berjalan di `http://localhost:5000`

## Build untuk Production

```bash
npm run build
```

Hasil build akan tersimpan di folder `dist/`

## Deploy ke GitHub Pages

Proyek ini sudah dikonfigurasi untuk deploy otomatis ke GitHub Pages. Setiap kali Anda push ke branch `main`, GitHub Actions akan otomatis:

1. Build proyek
2. Deploy ke GitHub Pages di https://wiwink15-hub.github.io/

### Setup GitHub Pages

1. Pastikan GitHub Pages sudah diaktifkan di repository settings
2. Set source ke "GitHub Actions"
3. Push perubahan ke branch `main`

### Konfigurasi

- **Vite Config**: Menggunakan `base: '/'` untuk deployment di root directory
- **Router**: Menggunakan BrowserRouter dengan dukungan SPA routing di GitHub Pages
- **404 Handling**: File `404.html` menangani routing SPA
- **Assets**: File `.nojekyll` memastikan semua assets dimuat dengan benar

## Teknologi yang Digunakan

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Shadcn UI Components
- Radix UI
- Tanstack Query

## Struktur Proyek

```
├── public/          # File statis
├── src/
│   ├── components/  # Komponen React
│   ├── pages/       # Halaman aplikasi
│   ├── data/        # Data artikel
│   ├── lib/         # Utilities
│   └── hooks/       # Custom hooks
├── .github/
│   └── workflows/   # GitHub Actions workflows
└── dist/            # Output build (generated)
```

## License

MIT
