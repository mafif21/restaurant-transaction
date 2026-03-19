# Kusuma Rasa Kasir

Frontend kasir restoran berbasis Next.js App Router, TypeScript, Tailwind CSS, daisyUI, dan localStorage.

## Menjalankan Project

```bash
npm install
npm run dev
```

## Route

- `/` kasir
- `/owner/login` login owner
- `/owner/dashboard` dashboard owner

## Catatan

- Data menu diambil dari `public/data/menus.json`
- Data transaksi disimpan per hari di `localStorage`
- Key storage: `YYYY-MM-DD_kusuma_rasa_transactions`
