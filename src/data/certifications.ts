export type CertificationItem = {
  title: string;
  issuer: string;
  year: string;
  description: string;
  credentialUrl?: string;
  fileUrl?: string;
};

export const certifications: CertificationItem[] = [
  {
    title: "Certificate of Excellence – Best Staff High Risk Team",
    issuer: "PermataBank",
    year: "2004",
    description:
      "Penghargaan sebagai Best Staff pada High Risk Team di Collection & Recovery Department atas kinerja dan kontribusi kerja yang baik.",
  },
  {
    title: "Collection Professional Skills Training",
    issuer: "PermataBank",
    year: "2005",
    description:
      "Mengikuti pelatihan profesional dalam bidang collection yang mencakup komunikasi, penanganan pelanggan, dan teknik penagihan secara efektif.",
  },
  {
    title: "Collection Skill Certification",
    issuer: "PT Intrias Mandiri Sejati",
    year: "2007",
    description:
      "Menyelesaikan pelatihan Collection Skill yang berfokus pada teknik komunikasi, pendekatan pelanggan, dan efektivitas dalam proses collection.",
  },
  {
    title: "Sertifikat Laboratorium – Akuntansi (D3)",
    issuer: "STIE YAI",
    year: "1996",
    description:
      "Telah menyelesaikan program laboratorium Akuntansi sebagai bagian dari pendidikan Diploma (D3) dengan pemahaman dasar akuntansi dan administrasi keuangan.",
  },
  {
    title: "Sertifikat Laboratorium – Manajemen Keuangan",
    issuer: "STIE YAI",
    year: "1996",
    description:
      "Menyelesaikan program laboratorium Manajemen Keuangan yang mendukung pemahaman pengelolaan keuangan dan administrasi.",
  },
  {
    title: "Sertifikat Laboratorium – Administrasi",
    issuer: "STIE YAI",
    year: "1996",
    description:
      "Mengikuti program laboratorium administrasi yang mencakup pengarsipan, pencatatan, dan pengelolaan dokumen kerja.",
  },
  {
    title: "Sertifikat Laboratorium – Dasar Komputer",
    issuer: "STIE YAI",
    year: "1996",
    description:
      "Menyelesaikan pelatihan dasar komputer yang mencakup penggunaan sistem komputer untuk kebutuhan administrasi.",
  },
];
