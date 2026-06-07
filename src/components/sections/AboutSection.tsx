import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tentang Saya"
          title="Profil Singkat"
          description="Ringkasan profesional yang disusun untuk kebutuhan lamaran kerja dan penilaian awal oleh HR atau recruiter."
        />
        <Card className="mx-auto max-w-4xl p-6 md:p-8">
          <p className="text-base leading-8 text-neutral-700">
            Riasari, SE adalah pribadi yang bertanggung jawab, dapat diandalkan,
            dan berorientasi pada pelayanan. Memiliki pengalaman kerja dalam
            komunikasi pelanggan, layanan keuangan, administrasi, serta dukungan
            operasional. Riasari memiliki minat untuk berkontribusi pada posisi
            administrasi, customer service, front office, resepsionis, kasir,
            sales counter, karyawan hotel, karyawan pabrik, maupun operational
            support.
          </p>
          <p className="mt-5 text-base leading-8 text-neutral-700">
            Dalam bekerja, Riasari terbiasa menjaga ketelitian, mengikuti prosedur,
            berkomunikasi secara sopan, dan membantu kelancaran pekerjaan harian
            dengan sikap yang positif dan profesional.
          </p>
        </Card>
      </div>
    </section>
  );
}
