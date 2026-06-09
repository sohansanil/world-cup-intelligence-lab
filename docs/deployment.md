# Production Deployment Guide

The World Cup Intelligence Lab is built with Next.js and PostgreSQL. The recommended production stack is **Vercel** for the frontend and **Supabase** for the PostgreSQL database.

## Prerequisites
- A GitHub repository containing the project.
- A Vercel account linked to your GitHub.
- A Supabase account.

---

## 1. Database Setup (Supabase)

1. Log into [Supabase](https://supabase.com/) and create a new project.
2. Wait for the database to provision.
3. Navigate to **Project Settings -> Database**.
4. Locate your **Connection String** (URI). It will look something like this:
   `postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres`
5. **CRITICAL**: Append `?pgbouncer=true` to the end of your connection string if you are using connection pooling, or ensure you are using the correct connection port for Prisma. Supabase provides a dedicated IPv4 connection string for direct connections; use that for `DATABASE_URL` during migrations.

---

## 2. Frontend Deployment (Vercel)

1. Log into [Vercel](https://vercel.com/) and click **Add New -> Project**.
2. Import your GitHub repository for the World Cup Intelligence Lab.
3. In the **Configure Project** section, open **Environment Variables**.
4. Add the following variable:
   - **Name**: `DATABASE_URL`
   - **Value**: `[Your Supabase Connection String]`
5. In the **Build and Output Settings**, ensure the build command is:
   `prisma generate && next build`
6. Click **Deploy**. Vercel will clone the repo, install dependencies, run the Prisma generation, build the app, and assign it a production URL.

---

## 3. Production Data Migration (ETL)

The production database on Supabase is currently empty. You must populate it with the historical World Cup dataset.

Since the ETL script requires the raw local `.RData` or CSV files inside the `data/` directory, the easiest way to seed the production database is to run the ETL script locally while pointing your local environment to the production database.

1. Open your local `.env` file.
2. Replace your local `DATABASE_URL` with your Supabase **Production** connection string.
3. Run the Prisma schema push to create the tables in production:
   ```bash
   npx prisma db push
   ```
4. Run the ETL pipeline to populate the tables in production:
   ```bash
   npx tsx src/scripts/etl.ts
   ```
5. Once the script successfully completes, all World Cup data will be live in Supabase.
6. Revert your local `.env` file back to your local development database URL to avoid accidentally modifying production data.

---

## 4. Verification

1. Navigate to the Vercel production URL provided.
2. Verify that the **Teams Explorer**, **Discover**, and **Nation Dossier** pages load successfully with data.
3. Test the global search bar to ensure client-side components are hydrating properly.

Your application is now live!
