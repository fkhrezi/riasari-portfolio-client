export type EducationItem = {
  institution: string;
  location: string;
  degree: string;
  period: string;
  status?: string;
};

export const education: EducationItem[] = [
  {
    institution: "STIE YAI",
    location: "Jakarta, Indonesia",
    degree: "Sarjana (S1), Financial Management and Banking",
    period: "1994 - 1997",
    status: "Lulus",
  },
  {
    institution: "STIE Perbanas",
    location: "Jakarta, Indonesia",
    degree: "Diploma (D3), Financial Management and Banking",
    period: "1989 - 1993",
    status: "Lulus",
  },
  {
    institution: "SMA Fransiskus 2",
    location: "Jakarta, Indonesia",
    degree: "High School Diploma",
    period: "1986 - 1989",
  },
  {
    institution: "SMP Villa Mas",
    location: "Jakarta, Indonesia",
    degree: "Junior High School Diploma",
    period: "1983 - 1986",
  },
  {
    institution: "SDN 07 Kayu Putih",
    location: "Jakarta, Indonesia",
    degree: "Elementary School Diploma",
    period: "1977 - 1983",
  },
];
