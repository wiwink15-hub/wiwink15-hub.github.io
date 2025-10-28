import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";

const RedaksiPage = () => {
  const team = [
    { name: "Ahmad Wijaya", role: "Pemimpin Redaksi", bio: "Jurnalis senior dengan pengalaman 15 tahun" },
    { name: "Siti Rahayu", role: "Redaktur Pelaksana", bio: "Spesialis berita politik dan ekonomi" },
    { name: "Budi Santoso", role: "Editor Science", bio: "Ahli dalam teknologi dan sains" },
    { name: "Dewi Kusuma", role: "Editor Lifestyle", bio: "Pakar gaya hidup dan kesehatan" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6">Tim Redaksi</h1>
            
            <Card className="p-8 mb-8">
              <p className="text-lg leading-relaxed mb-8">
                Tim redaksi kami terdiri dari jurnalis profesional yang berdedikasi untuk menghadirkan berita berkualitas tinggi dan terpercaya. Dengan latar belakang yang beragam, kami berkomitmen untuk memberikan liputan yang komprehensif di berbagai bidang.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {team.map((member, index) => (
                  <Card key={index} className="p-6">
                    <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-muted-foreground">{member.bio}</p>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RedaksiPage;
