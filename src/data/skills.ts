export type SkillLevel = "Baik" | "Cukup Baik" | "Sedang Dikembangkan";

export type SkillItem = {
  name: string;
  level: SkillLevel;
};

export type SkillGroup = {
  title: string;
  items: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Administrasi & Operasional",
    items: [
      { name: "Administrasi", level: "Baik" },
      { name: "Pengarsipan Dokumen", level: "Baik" },
      { name: "Input Data", level: "Baik" },
      { name: "Pencatatan Sederhana", level: "Baik" },
      { name: "Kerapian Dokumen", level: "Baik" },
      { name: "Ketelitian Kerja", level: "Baik" },
    ],
  },
  {
    title: "Pelayanan & Komunikasi",
    items: [
      { name: "Customer Service", level: "Baik" },
      { name: "Komunikasi", level: "Baik" },
      { name: "Pelayanan Pelanggan", level: "Baik" },
      { name: "Berbicara di Depan Umum", level: "Cukup Baik" },
      { name: "Keterampilan Presentasi", level: "Cukup Baik" },
      { name: "Penanganan Pelanggan", level: "Baik" },
    ],
  },
  {
    title: "Kasir, Front Office & Sales Support",
    items: [
      { name: "Kasir", level: "Cukup Baik" },
      { name: "Sales Counter", level: "Cukup Baik" },
      { name: "Front Office", level: "Cukup Baik" },
      { name: "Resepsionis", level: "Cukup Baik" },
      { name: "Penerimaan Tamu", level: "Cukup Baik" },
      { name: "Dukungan Operasional Harian", level: "Baik" },
    ],
  },
  {
    title: "Tools & Office",
    items: [
      { name: "Microsoft Word", level: "Baik" },
      { name: "Microsoft Excel", level: "Baik" },
      { name: "Microsoft PowerPoint", level: "Cukup Baik" },
      { name: "Email", level: "Baik" },
      { name: "Google Docs", level: "Cukup Baik" },
      { name: "Google Sheets", level: "Cukup Baik" },
    ],
  },
  {
    title: "Soft Skills",
    items: [
      { name: "Kerja Tim", level: "Baik" },
      { name: "Tanggung Jawab", level: "Baik" },
      { name: "Disiplin", level: "Baik" },
      { name: "Adaptasi", level: "Baik" },
      { name: "Analytical Skill", level: "Cukup Baik" },
      { name: "Problem Solving", level: "Cukup Baik" },
    ],
  },
];
