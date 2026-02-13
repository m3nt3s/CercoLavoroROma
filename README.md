# CercoLavoroRoma

Setup pronto per usare MySQL con Drizzle in locale e in remoto.

## 1) Installa dipendenze

```bash
npm install
```

## 2) Configura ambiente

I file creati sono:
- `.env.local` (gia pronto per MySQL locale Docker)
- `.env.remote` (placeholder da compilare)
- `.env.local.example`
- `.env.remote.example`

Compila `.env.remote` con il tuo DB MySQL remoto:

```env
DATABASE_URL=mysql://USER:PASSWORD@REMOTE_HOST:3306/cercolavoro
```

## 3) Avvia MySQL locale

Richiede Docker Desktop attivo.

```bash
npm run db:up
```

## 4) Genera e applica migrazioni in locale

```bash
npm run db:generate
npm run db:migrate:local
```

## 5) Migrazione su MySQL remoto

Quando vuoi portare gli stessi cambiamenti online:

```bash
npm run db:migrate:remote
```

## Script utili

- `npm run db:up` avvia MySQL locale
- `npm run db:down` spegne MySQL locale
- `npm run db:logs` mostra log MySQL
- `npm run db:studio:local` apre Drizzle Studio sul DB locale
