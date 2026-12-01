const h = React.createElement;

// Satu baris data. Props: label, value
function InfoRow({ label, value }) {
  return h("div", { className: "row" },
    h("dt", null, label),
    h("dd", null, value)
  );
}

// Kartu mahasiswa. Props: nama, nim, fakultas, prodi, semester
function StudentCard({ nama, nim, fakultas, prodi, semester }) {
  return h("article", { className: "card" },
    h("header", { className: "card-head" }, h("h2", null, nama)),
    h("dl", { className: "card-body" },
      h(InfoRow, { label: "Nama", value: nama }),
      h(InfoRow, { label: "NIM", value: nim }),
      h(InfoRow, { label: "Fakultas", value: fakultas }),
      h(InfoRow, { label: "Program Studi", value: prodi }),
      h(InfoRow, { label: "Semester", value: semester })
    )
  );
}

// Data mahasiswa
const student = {
  nama: "Poluakan, Velovexia Miracle Avalokita",
  nim: "12510390",
  fakultas: "Fakultas Ilmu Komputer",
  prodi: "Informatika",
  semester: 3,
};

// Kirim data sebagai props
ReactDOM.createRoot(document.getElementById("root")).render(
  h(StudentCard, student)
);