import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";

const PedomanPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6">Pedoman Media Siber</h1>
            
            <Card className="p-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                  Berita Update berkomitmen untuk mematuhi Pedoman Media Siber yang ditetapkan oleh Dewan Pers Republik Indonesia.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">Prinsip Dasar</h2>
                <ol className="list-decimal pl-6 space-y-3 mb-6">
                  <li>
                    <strong>Akurasi:</strong> Menyajikan berita yang akurat dan dapat dipertanggungjawabkan
                  </li>
                  <li>
                    <strong>Verifikasi:</strong> Melakukan verifikasi terhadap sumber dan fakta sebelum dipublikasikan
                  </li>
                  <li>
                    <strong>Berimbang:</strong> Memberikan kesempatan yang sama kepada semua pihak untuk menyampaikan pendapat
                  </li>
                  <li>
                    <strong>Independen:</strong> Bebas dari intervensi pihak manapun
                  </li>
                </ol>

                <h2 className="text-2xl font-bold mt-8 mb-4">Hak Jawab</h2>
                <p className="leading-relaxed mb-4">
                  Setiap orang atau pihak yang merasa dirugikan atau keberatan atas pemberitaan yang kami publikasikan berhak untuk mengajukan hak jawab atau koreksi. Silakan hubungi redaksi kami melalui halaman kontak.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">Pencabutan dan Ralat</h2>
                <p className="leading-relaxed mb-4">
                  Jika terdapat kesalahan dalam pemberitaan, kami akan segera melakukan ralat dan pencabutan jika diperlukan. Transparansi dan akuntabilitas adalah prioritas kami.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">Perlindungan Data Pribadi</h2>
                <p className="leading-relaxed">
                  Kami menghormati privasi pembaca dan berkomitmen untuk melindungi data pribadi sesuai dengan peraturan perundang-undangan yang berlaku.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PedomanPage;
