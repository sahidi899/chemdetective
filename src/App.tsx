import { useEffect, useState } from "react";

type LabOption = {
  name: string;
  formula: string;
  feedback: string;
  status: "kurang" | "sedang" | "tepat";
};

type QuizQuestion = {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

type Report = {
  nama: string;
  bukti: string;
  konsep: string;
  kesimpulan: string;
  solusi: string;
};

const evidence = [
  {
    title: "pH Air Sungai",
    value: "pH = 4",
    meaning: "Nilai pH di bawah 7 menunjukkan bahwa air sungai bersifat asam.",
  },
  {
    title: "Warna Indikator",
    value: "Merah-oranye",
    meaning: "Warna merah-oranye pada indikator universal menguatkan dugaan kondisi asam.",
  },
  {
    title: "Kondisi Ikan",
    value: "Banyak ikan mati",
    meaning: "Kematian ikan dapat menjadi tanda terganggunya keseimbangan lingkungan perairan.",
  },
  {
    title: "Kondisi Tanaman",
    value: "Daun menguning",
    meaning: "Tanaman yang menguning dapat menunjukkan dampak perubahan kondisi air atau tanah.",
  },
  {
    title: "Dugaan Sumber",
    value: "Limbah pabrik",
    meaning: "Limbah di sekitar sungai menjadi hipotesis awal yang perlu dianalisis secara kimia.",
  },
];

const labOptions: LabOption[] = [
  {
    name: "Gula",
    formula: "C₁₂H₂₂O₁₁",
    feedback: "Gula tidak efektif karena tidak bersifat basa dan tidak menetralkan air asam.",
    status: "kurang",
  },
  {
    name: "Garam dapur",
    formula: "NaCl",
    feedback: "NaCl umumnya bersifat netral sehingga kurang efektif untuk menaikkan pH air asam.",
    status: "kurang",
  },
  {
    name: "Natrium hidroksida",
    formula: "NaOH",
    feedback:
      "NaOH dapat menetralkan asam, tetapi kurang aman untuk lingkungan karena merupakan basa kuat.",
    status: "sedang",
  },
  {
    name: "Kalsium karbonat",
    formula: "CaCO₃",
    feedback:
      "CaCO₃ adalah pilihan paling tepat karena dapat membantu menetralkan keasaman dan lebih sesuai untuk konteks lingkungan.",
    status: "tepat",
  },
  {
    name: "Alkohol",
    formula: "C₂H₅OH",
    feedback: "Alkohol bukan pilihan efektif untuk menetralkan air sungai yang asam.",
    status: "kurang",
  },
];

const quiz: QuizQuestion[] = [
  {
    question: "Larutan dengan pH 4 bersifat ...",
    options: ["Netral", "Asam", "Basa", "Tidak dapat ditentukan"],
    answerIndex: 1,
    explanation: "Larutan dengan pH kurang dari 7 bersifat asam.",
  },
  {
    question: "Indikator universal berwarna merah-oranye menunjukkan larutan ...",
    options: ["Asam", "Netral", "Basa kuat", "Garam"],
    answerIndex: 0,
    explanation: "Warna merah-oranye umumnya menunjukkan kondisi asam.",
  },
  {
    question: "Zat paling sesuai untuk membantu menetralkan air sungai asam pada kasus ini adalah ...",
    options: ["Gula", "NaCl", "CaCO₃", "Alkohol"],
    answerIndex: 2,
    explanation: "CaCO₃ dapat membantu menetralkan keasaman dan lebih sesuai untuk konteks lingkungan.",
  },
  {
    question: "Mengapa NaOH kurang tepat digunakan langsung di lingkungan?",
    options: [
      "Karena bersifat netral",
      "Karena tidak larut sama sekali",
      "Karena merupakan basa kuat dan berbahaya",
      "Karena membuat larutan selalu asam",
    ],
    answerIndex: 2,
    explanation: "NaOH memang dapat menetralkan asam, tetapi berisiko karena sifat basanya kuat.",
  },
  {
    question: "Data utama yang menunjukkan sungai bersifat asam adalah ...",
    options: ["pH = 4", "Tanaman hijau", "Air jernih", "Suhu udara"],
    answerIndex: 0,
    explanation: "Nilai pH 4 berada di bawah 7 sehingga menunjukkan kondisi asam.",
  },
];

function App() {
  const [selectedLab, setSelectedLab] = useState<LabOption | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [report, setReport] = useState<Report>({
    nama: "",
    bukti: "",
    konsep: "",
    kesimpulan: "",
    solusi: "",
  });
  const [savedReport, setSavedReport] = useState<Report | null>(null);

  useEffect(() => {
    const savedLab = localStorage.getItem("chemdetective_lab");
    const savedScore = localStorage.getItem("chemdetective_score");
    const savedReportData = localStorage.getItem("chemdetective_report");

    if (savedLab) setSelectedLab(JSON.parse(savedLab));
    if (savedScore) setScore(Number(savedScore));
    if (savedReportData) {
      const parsed = JSON.parse(savedReportData);
      setReport(parsed);
      setSavedReport(parsed);
    }
  }, []);

  const handleLabSelect = (option: LabOption) => {
    setSelectedLab(option);
    localStorage.setItem("chemdetective_lab", JSON.stringify(option));
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === quiz[currentQuestion].answerIndex) {
      setScore((prev) => {
        const newScore = prev + 20;
        localStorage.setItem("chemdetective_score", String(newScore));
        return newScore;
      });
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setQuizDone(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizDone(false);
    localStorage.setItem("chemdetective_score", "0");
  };

  const saveReport = () => {
    localStorage.setItem("chemdetective_report", JSON.stringify(report));
    setSavedReport(report);
  };

  const sectionClass = "max-w-6xl mx-auto px-5 py-16";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#beranda" className="text-xl font-black text-emerald-700">
            🧪 ChemDetective
          </a>
          <div className="hidden gap-4 text-sm font-medium text-slate-700 md:flex">
            <a href="#misi">Misi</a>
            <a href="#bukti">Bukti</a>
            <a href="#teori">Teori</a>
            <a href="#lab">Lab</a>
            <a href="#kuis">Kuis</a>
            <a href="#laporan">Laporan</a>
          </div>
        </div>
      </nav>

      <header
        id="beranda"
        className="bg-gradient-to-br from-cyan-100 via-emerald-100 to-amber-100"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow">
              Pembelajaran Kimia Berbasis Masalah
            </p>
            <h1 className="text-5xl font-black tracking-tight text-slate-950 md:text-6xl">
              ChemDetective
            </h1>
            <p className="mt-5 text-2xl font-bold text-slate-800">
              Pecahkan Misteri Sungai Asam dengan Ilmu Kimia
            </p>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
              Jadilah detektif kimia. Analisis data pH, warna indikator, kondisi lingkungan,
              lalu tentukan solusi netralisasi yang paling aman.
            </p>
            <a
              href="#misi"
              className="mt-8 inline-flex rounded-2xl bg-emerald-600 px-6 py-3 font-bold text-white shadow-lg transition hover:bg-emerald-700"
            >
              Mulai Investigasi
            </a>
          </div>

          <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
            <div className="text-8xl">🧪🕵️</div>
            <h2 className="mt-5 text-2xl font-black text-slate-900">Maskot ChemDetective</h2>
            <p className="mt-3 text-slate-600">
              Pemandu investigasi kimia yang membantu siswa membaca bukti dan mengambil keputusan.
            </p>
          </div>
        </div>
      </header>

      <section id="misi" className={sectionClass}>
        <h2 className="text-3xl font-black text-slate-950">1. Misi Investigasi</h2>
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-lg leading-8 text-slate-700">
            Warga Desa Sukamaju melaporkan bahwa air sungai berubah warna, beberapa ikan mati,
            dan tanaman di sekitar sungai mulai menguning. Hasil pengukuran awal menunjukkan
            bahwa pH air sungai adalah <strong>4</strong>. Tim ChemDetective diminta menyelidiki
            apakah sungai mengalami pencemaran asam dan menentukan solusi kimia yang paling aman.
          </p>
        </div>
      </section>

      <section id="bukti" className="bg-white">
        <div className={sectionClass}>
          <h2 className="text-3xl font-black text-slate-950">2. Bukti Kasus</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {evidence.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-bold text-emerald-700">{item.title}</p>
                <h3 className="mt-2 text-2xl font-black">{item.value}</h3>
                <p className="mt-3 text-slate-700">{item.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="teori" className={sectionClass}>
        <h2 className="text-3xl font-black text-slate-950">3. Ruang Teori</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            ["Asam", "Larutan asam memiliki pH kurang dari 7 dan dapat menghasilkan ion H⁺ dalam air."],
            ["Basa", "Larutan basa memiliki pH lebih dari 7 dan dapat menghasilkan ion OH⁻ dalam air."],
            ["Skala pH", "pH menunjukkan tingkat keasaman atau kebasaan larutan. pH 7 netral."],
            ["Indikator", "Indikator asam-basa membantu mengenali sifat larutan melalui perubahan warna."],
            ["Netralisasi", "Netralisasi adalah reaksi antara asam dan basa yang dapat menghasilkan garam dan air."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-black text-slate-900">{title}</h3>
              <p className="mt-3 leading-7 text-slate-700">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="lab" className="bg-emerald-950 text-white">
        <div className={sectionClass}>
          <h2 className="text-3xl font-black">4. Lab Virtual Mini</h2>
          <p className="mt-4 max-w-3xl text-emerald-50">
            Pilih zat yang menurut Anda paling tepat untuk membantu menetralkan air sungai yang asam.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {labOptions.map((option) => (
              <button
                key={option.name}
                onClick={() => handleLabSelect(option)}
                className="rounded-3xl bg-white p-5 text-left text-slate-900 shadow transition hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-lg font-black">{option.name}</p>
                <p className="mt-1 text-sm text-slate-500">{option.formula}</p>
              </button>
            ))}
          </div>

          {selectedLab && (
            <div className="mt-8 rounded-3xl bg-white p-6 text-slate-900">
              <p className="text-sm font-bold uppercase text-emerald-700">Feedback Lab</p>
              <h3 className="mt-2 text-2xl font-black">
                {selectedLab.name} ({selectedLab.formula})
              </h3>
              <p className="mt-3 leading-7">{selectedLab.feedback}</p>
            </div>
          )}
        </div>
      </section>

      <section id="kuis" className={sectionClass}>
        <h2 className="text-3xl font-black text-slate-950">5. Kuis Investigasi</h2>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
          {!quizDone ? (
            <>
              <p className="font-bold text-emerald-700">
                Soal {currentQuestion + 1} dari {quiz.length}
              </p>
              <h3 className="mt-3 text-2xl font-black">{quiz[currentQuestion].question}</h3>

              <div className="mt-6 grid gap-3">
                {quiz[currentQuestion].options.map((option, index) => {
                  const isCorrect = index === quiz[currentQuestion].answerIndex;
                  const isSelected = selectedAnswer === index;

                  return (
                    <button
                      key={option}
                      onClick={() => handleAnswer(index)}
                      className={`rounded-2xl border p-4 text-left font-semibold transition ${
                        selectedAnswer === null
                          ? "border-slate-200 hover:bg-emerald-50"
                          : isSelected && isCorrect
                          ? "border-emerald-500 bg-emerald-100"
                          : isSelected && !isCorrect
                          ? "border-red-500 bg-red-100"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}. {option}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="mt-6 rounded-2xl bg-amber-50 p-5">
                  <p className="font-black">
                    {selectedAnswer === quiz[currentQuestion].answerIndex ? "Benar ✅" : "Kurang tepat ❌"}
                  </p>
                  <p className="mt-2 text-slate-700">{quiz[currentQuestion].explanation}</p>
                  <button
                    onClick={nextQuestion}
                    className="mt-4 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white"
                  >
                    Lanjut
                  </button>
                </div>
              )}
            </>
          ) : (
            <div>
              <h3 className="text-3xl font-black">Skor akhir: {score}</h3>
              <p className="mt-3 text-slate-700">
                Skor ini disimpan sementara di perangkat menggunakan localStorage.
              </p>
              <button
                onClick={resetQuiz}
                className="mt-5 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white"
              >
                Ulangi Kuis
              </button>
            </div>
          )}
        </div>
      </section>

      <section id="laporan" className="bg-white">
        <div className={sectionClass}>
          <h2 className="text-3xl font-black text-slate-950">6. Laporan Detektif</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-6">
              {[
                ["nama", "Nama Detektif"],
                ["bukti", "Bukti yang ditemukan"],
                ["konsep", "Konsep kimia yang digunakan"],
                ["kesimpulan", "Kesimpulan"],
                ["solusi", "Solusi yang disarankan"],
              ].map(([key, label]) => (
                <label key={key} className="mb-4 block">
                  <span className="font-bold">{label}</span>
                  <textarea
                    className="mt-2 w-full rounded-2xl border border-slate-200 p-3"
                    rows={key === "nama" ? 1 : 3}
                    value={report[key as keyof Report]}
                    onChange={(e) => setReport({ ...report, [key]: e.target.value })}
                  />
                </label>
              ))}
              <button
                onClick={saveReport}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white"
              >
                Simpan Laporan
              </button>
            </div>

            <div className="rounded-3xl border border-slate-200 p-6">
              <h3 className="text-2xl font-black">Preview Laporan</h3>
              {savedReport ? (
                <div className="mt-4 space-y-3 text-slate-700">
                  <p><strong>Nama:</strong> {savedReport.nama}</p>
                  <p><strong>Bukti:</strong> {savedReport.bukti}</p>
                  <p><strong>Konsep:</strong> {savedReport.konsep}</p>
                  <p><strong>Kesimpulan:</strong> {savedReport.kesimpulan}</p>
                  <p><strong>Solusi:</strong> {savedReport.solusi}</p>
                </div>
              ) : (
                <p className="mt-4 text-slate-600">Belum ada laporan yang disimpan.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="desain" className={sectionClass}>
        <h2 className="text-3xl font-black text-slate-950">7. Desain Pembelajaran</h2>
        <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
          <ul className="space-y-3 text-slate-700">
            <li><strong>Target:</strong> Siswa SMA/MA kelas XI.</li>
            <li><strong>Materi:</strong> Asam-basa, pH, indikator, dan netralisasi.</li>
            <li><strong>Model:</strong> Problem-Based Learning.</li>
            <li>
              <strong>Alur:</strong> orientasi masalah, analisis bukti, penguatan konsep,
              simulasi keputusan, kuis, dan laporan detektif.
            </li>
            <li><strong>Asesmen:</strong> kuis investigasi, lab virtual, dan laporan detektif.</li>
          </ul>
        </div>
      </section>

      <footer className="bg-slate-950 px-5 py-8 text-center text-slate-300">
        <p>© 2026 ChemDetective — Website Pembelajaran Kimia Asam-Basa</p>
      </footer>
    </div>
  );
}

export default App;