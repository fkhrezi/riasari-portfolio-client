# Profil Profesional Riasari, SE

Website ini adalah profil profesional / resume online untuk Riasari, SE. Website dibuat untuk kebutuhan lamaran kerja dan penilaian awal oleh HR atau recruiter, dengan fokus pada bidang administrasi, customer service, front office, dan operasional.

## Teknologi

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- Siap deploy ke Vercel

## Cara Install Dependencies

```bash
npm install
```

## Cara Menjalankan Website Lokal

```bash
npm run dev
```

Setelah berjalan, buka:

```bash
http://localhost:3000
```

## Cara Build

```bash
npm run build
```

## Cara Mengganti Data Profil

Ubah data utama di:

```bash
src/data/profile.ts
```

File ini berisi nama, headline, tagline, perkenalan, lokasi, email, nomor WhatsApp, link WhatsApp, path CV, dan path foto profil.

## Cara Mengganti Foto Profil

Tempatkan foto profil profesional di:

```bash
public/profile-photo.jpg
```

Jika file foto belum tersedia, website akan menampilkan avatar inisial "R" secara otomatis.

## Cara Update CV PDF

Tempatkan file CV PDF di:

```bash
public/CV_Riasari.pdf
```

Tombol "Download CV" di website sudah diarahkan ke:

```bash
/CV_Riasari.pdf
```

## Cara Menambahkan Pengalaman Kerja Baru

Ubah atau tambahkan data di:

```bash
src/data/experience.ts
```

Format data pengalaman:

```ts
{
  company: "Nama Perusahaan",
  position: "Nama Posisi",
  period: "Bulan Tahun - Bulan Tahun",
  location: "Indonesia",
  responsibilities: [
    "Deskripsi tanggung jawab pertama.",
    "Deskripsi tanggung jawab kedua."
  ]
}
```

## Cara Menambahkan Sertifikasi

Tambahkan data di:

```bash
src/data/certifications.ts
```

Setiap sertifikasi mendukung:

- `title`
- `issuer`
- `year`
- `description`
- `credentialUrl`
- `fileUrl`

## Cara Menambahkan Pencapaian

Tambahkan data di:

```bash
src/data/achievements.ts
```

Setiap pencapaian mendukung:

- `title`
- `year`
- `description`

## Cara Mengganti Keterampilan

Ubah daftar keterampilan di:

```bash
src/data/skills.ts
```

Keterampilan dikelompokkan berdasarkan kategori agar mudah dibaca oleh HR atau recruiter.

## Cara Deploy ke Vercel

1. Upload project ini ke GitHub.
2. Masuk ke Vercel.
3. Pilih "Add New Project".
4. Import repository GitHub.
5. Gunakan pengaturan default Next.js.
6. Klik "Deploy".

## Struktur Folder

```bash
src/
  app/
    page.tsx
    resume/
      page.tsx
    layout.tsx
    globals.css
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      HeroSection.tsx
      AboutSection.tsx
      CareerFocusSection.tsx
      TargetRolesSection.tsx
      StrengthsSection.tsx
      SkillsSection.tsx
      ExperienceSection.tsx
      EducationSection.tsx
      CertificationsSection.tsx
      AchievementsSection.tsx
      ContactSection.tsx
    ui/
      Button.tsx
      Card.tsx
      Badge.tsx
      ProfilePhoto.tsx
      SectionHeader.tsx
  data/
    profile.ts
    skills.ts
    experience.ts
    education.ts
    certifications.ts
    achievements.ts
  lib/
    utils.ts
public/
  CV_Riasari.pdf
  profile-photo.jpg
```

Catatan: file `public/CV_Riasari.pdf` saat ini adalah placeholder dan perlu diganti dengan CV asli sebelum website digunakan secara final. Foto profil dapat ditambahkan ke `public/profile-photo.jpg`; jika belum ada, website akan menampilkan avatar inisial.
