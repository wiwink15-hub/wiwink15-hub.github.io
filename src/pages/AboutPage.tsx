import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6">Tentang Kami</h1>
            
            <Card className="p-8 mb-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-4">
                  Berita Update adalah portal berita online yang menyajikan informasi terkini dan terpercaya dari berbagai bidang. Kami berkomitmen untuk memberikan berita yang akurat, berimbang, dan relevan bagi masyarakat.
                </p>
                
                <h2 className="text-2xl font-bold mt-8 mb-4">Visi Kami</h2>
                <p className="leading-relaxed mb-4">
                  Menjadi media berita online terdepan yang memberikan informasi berkualitas dan terpercaya untuk mencerdaskan masyarakat.
                </p>
                
                <h2 className="text-2xl font-bold mt-8 mb-4">Misi Kami</h2>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Menyajikan berita yang akurat dan berimbang</li>
                  <li>Memberikan informasi yang relevan dan bermanfaat</li>
                  <li>Mengutamakan kecepatan tanpa mengorbankan akurasi</li>
                  <li>Menjunjung tinggi kode etik jurnalistik</li>
                </ul>
                
                <h2 className="text-2xl font-bold mt-8 mb-4">Tim Redaksi</h2>
                <p className="leading-relaxed">
                  Tim redaksi kami terdiri dari jurnalis profesional yang berpengalaman di bidangnya masing-masing. Kami senantiasa bekerja dengan integritas tinggi untuk memberikan informasi terbaik kepada pembaca.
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

export default AboutPage;
