// components/KalenderMingguan.jsx
import { Calendar } from 'lucide-react';

const KalenderMingguan = () => {
  const today = new Date();
  const hariIni = today.getDay(); // Minggu = 0
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - ((hariIni + 6) % 7)); // Senin = 0 index

  const hariIndo = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

  const mingguIni = Array.from({ length: 7 }, (_, i) => {
    const tgl = new Date(startOfWeek);
    tgl.setDate(startOfWeek.getDate() + i);
    return {
      nama: hariIndo[i],
      tanggal: tgl.getDate(),
      isToday: tgl.toDateString() === today.toDateString(),
    };
  });

  return (
    <section>
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl border border-gray-700">
        <div className="flex items-center mb-4">
          <Calendar className="h-5 w-5 text-green-400 mr-2" />
          <h2 className="font-bold text-lg">Kalender Minggu Ini</h2>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center">
          {mingguIni.map((hari, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl transition-all duration-300 ${
                hari.isToday
                  ? "bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30 transform scale-105"
                  : "bg-gray-700 hover:bg-gray-600 text-white"
              }`}
            >
              <p className="text-xs font-medium">{hari.nama}</p>
              <p className="text-lg font-bold mt-1">{hari.tanggal}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KalenderMingguan;
