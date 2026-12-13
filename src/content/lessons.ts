export type Quiz = { q: string; options: string[]; answer: number };

export type Challenge = { prompt: string; starter: string; expect: string[]; stdin?: string[] };

export type Lesson = {
  slug: string;
  chapter: number;
  title: string;
  xp: number;
  theory: string;
  example: string;
  quiz: Quiz;
  challenge: Challenge;
};

const L = (l: Lesson) => l;

export const lessons: Lesson[] = [
  L({
    slug: "print-variabel",
    chapter: 1,
    title: "Halo Python: print & variabel",
    xp: 20,
    theory:
      "Python adalah bahasa pemrograman yang dibaca baris demi baris. `print()` menampilkan teks ke layar, dan variabel adalah wadah bernama untuk menyimpan nilai. Teks ditulis dalam tanda kutip, angka tidak perlu kutip.",
    example: `nama = "Budi"
umur = 13
print("Halo,", nama)
print("Umur:", umur)`,
    quiz: {
      q: "Bagaimana cara menampilkan teks ke layar di Python?",
      options: ["echo()", "print()", "show()", "write()"],
      answer: 1,
    },
    challenge: {
      prompt: "Buat variabel `nama` berisi namamu, lalu cetak `Halo, <nama>` dengan print.",
      starter: 'nama = ""\nprint(...)',
      expect: ["Halo,"],
    },
  }),
  L({
    slug: "tipe-data",
    chapter: 2,
    title: "Tipe data, operator & input",
    xp: 20,
    theory:
      "Tipe dasar: `int` (bilangan bulat), `float` (desimal), `str` (teks), `bool` (True/False). Operator: `+ - * / // % **`. `input()` membaca yang diketik pengguna, hasilnya selalu teks, jadi ubah dengan `int()` bila perlu angka.",
    example: `a = 10
b = 3
print(a + b, a * b, a % b, a ** b)
usia = int(input("Usia: "))
print("Tahun depan:", usia + 1)`,
    quiz: {
      q: "Hasil dari 7 // 2 adalah?",
      options: ["3.5", "3", "4", "1"],
      answer: 1,
    },
    challenge: {
      prompt: "Baca dua angka dari input, lalu cetak jumlahnya. Input contoh: `4` dan `5`.",
      starter: "a = int(input())\nb = int(input())\nprint(...)",
      expect: ["9"],
      stdin: ["4", "5"],
    },
  }),
  L({
    slug: "if-else",
    chapter: 3,
    title: "Percabangan if / elif / else",
    xp: 25,
    theory:
      "Percabangan membuat program mengambil keputusan. Blok di bawah `if` dijalankan hanya bila kondisinya True. Gunakan `elif` untuk kondisi lain, `else` untuk sisanya. Perhatikan indentasi 4 spasi, itu bagian dari sintaks Python.",
    example: `nilai = 85
if nilai >= 90:
    print("A")
elif nilai >= 80:
    print("B")
else:
    print("C")`,
    quiz: {
      q: "Keyword untuk kondisi alternatif setelah if adalah?",
      options: ["elseif", "elif", "else if", "otherwise"],
      answer: 1,
    },
    challenge: {
      prompt: "Baca satu angka. Cetak `genap` bila bilangan genap, `ganjil` bila ganjil.",
      starter: "n = int(input())\nif ...:\n    print(...)",
      expect: ["genap"],
      stdin: ["8"],
    },
  }),
  L({
    slug: "perulangan",
    chapter: 4,
    title: "Perulangan for & while",
    xp: 25,
    theory:
      "Perulangan menjalankan blok berkali-kali. `for` mengulang sejumlah item (misal `range(5)`), `while` mengulang selama kondisi True. Hati-hati `while` tanpa perubahan kondisi bisa berputar selamanya.",
    example: `for i in range(3):
    print("for", i)
n = 3
while n > 0:
    print("while", n)
    n -= 1`,
    quiz: {
      q: "range(4) menghasilkan angka?",
      options: ["1,2,3,4", "0,1,2,3", "0,1,2,3,4", "4"],
      answer: 1,
    },
    challenge: {
      prompt: "Cetak angka 1 sampai 5, satu per baris, memakai for.",
      starter: "for i in range(...):\n    print(...)",
      expect: ["1\n2\n3\n4\n5"],
    },
  }),
  L({
    slug: "list-dict",
    chapter: 5,
    title: "List, tuple, dict & set",
    xp: 30,
    theory:
      "`list` berisi banyak nilai dan bisa diubah, `tuple` tidak bisa diubah, `dict` menyimpan pasangan kunci-nilai, `set` menyimpan nilai unik. Akses list lewat index dimulai dari 0.",
    example: `buah = ["apel", "jeruk", "mangga"]
buah.append("pisang")
print(buah[0], len(buah))
skor = {"Budi": 90, "Sari": 85}
print(skor["Sari"])
unik = set([1, 2, 2, 3])
print(unik)`,
    quiz: {
      q: "Index elemen pertama list adalah?",
      options: ["1", "0", "-1", "len"],
      answer: 1,
    },
    challenge: {
      prompt: "Buat list `[3, 1, 4]`, tambah angka 2, lalu cetak jumlah seluruh isinya.",
      starter: "angka = [3, 1, 4]\nangka.append(...)\nprint(sum(...))",
      expect: ["10"],
    },
  }),
  L({
    slug: "fungsi",
    chapter: 6,
    title: "Fungsi & parameter",
    xp: 30,
    theory:
      "Fungsi mengemas kode agar bisa dipakai ulang. Definisikan dengan `def nama(parameter):`, jalankan dengan `nama(argumen)`. `return` mengembalikan hasil.",
    example: `def luas_persegi(sisi):
    return sisi * sisi

def sapa(nama, salam="Halo"):
    print(salam, nama)

print(luas_persegi(4))
sapa("Ani")`,
    quiz: {
      q: "Keyword untuk mendefinisikan fungsi?",
      options: ["function", "func", "def", "fn"],
      answer: 2,
    },
    challenge: {
      prompt: "Buat fungsi `kali_dua(x)` yang mengembalikan x dikali 2, lalu cetak hasil `kali_dua(21)`.",
      starter: "def kali_dua(x):\n    return ...\n\nprint(kali_dua(21))",
      expect: ["42"],
    },
  }),
  L({
    slug: "string-file",
    chapter: 7,
    title: "String & file",
    xp: 35,
    theory:
      "String bisa diiris `s[0:3]`, di-`upper()`, di-`split()`, dan digabung. File dibaca/ditulis dengan `open(nama, mode)`. Mode `w` menulis, `r` membaca. Pakai `with` agar file otomatis ditutup.",
    example: `s = "belajar python"
print(s.upper())
print(s.split(" "))
with open("catatan.txt", "w") as f:
    f.write("halo file")
with open("catatan.txt") as f:
    print(f.read())`,
    quiz: {
      q: "Mode untuk menulis file (menimpa isi)?",
      options: ["r", "w", "a", "x"],
      answer: 1,
    },
    challenge: {
      prompt: "Pisahkan kalimat `saya suka python` jadi list kata, lalu cetak jumlah katanya (pakai len).",
      starter: "kalimat = \"saya suka python\"\nkata = kalimat.split(...)\nprint(...)",
      expect: ["3"],
    },
  }),
  L({
    slug: "error-handling",
    chapter: 8,
    title: "Error handling try/except",
    xp: 35,
    theory:
      "Program bisa gagal, misal membagi dengan nol atau mengubah teks jadi angka. `try` mencoba kode berisiko, `except` menangani error agar program tidak berhenti total.",
    example: `try:
    angka = int("abc")
except ValueError:
    print("Bukan angka!")
try:
    print(10 / 0)
except ZeroDivisionError:
    print("Tidak bisa bagi nol")`,
    quiz: {
      q: "Error saat membagi dengan nol?",
      options: ["ValueError", "TypeError", "ZeroDivisionError", "NameError"],
      answer: 2,
    },
    challenge: {
      prompt: "Bungkus `int(input())` dengan try/except. Bila input `abc`, cetak `gagal`.",
      starter: "try:\n    n = int(input())\nexcept ...:\n    print(...)",
      expect: ["gagal"],
      stdin: ["abc"],
    },
  }),
  L({
    slug: "oop",
    chapter: 9,
    title: "OOP ringkas: class & objek",
    xp: 40,
    theory:
      "`class` adalah cetak biru objek. `__init__` dijalankan saat objek dibuat, `self` merujuk objek itu sendiri, dan method adalah fungsi di dalam class.",
    example: `class Siswa:
    def __init__(self, nama, nilai):
        self.nama = nama
        self.nilai = nilai

    def lulus(self):
        return self.nilai >= 75

ani = Siswa("Ani", 80)
print(ani.nama, ani.lulus())`,
    quiz: {
      q: "Method yang dijalankan saat objek dibuat?",
      options: ["__start__", "__new__", "__init__", "constructor"],
      answer: 2,
    },
    challenge: {
      prompt: "Buat class `Hewan` dengan `__init__(self, nama)`, lalu objek `Hewan(\"kucing\")` dan cetak atribut namanya.",
      starter: "class Hewan:\n    def __init__(self, nama):\n        ...\n\nprint(Hewan(\"kucing\").nama)",
      expect: ["kucing"],
    },
  }),
  L({
    slug: "modul-proyek",
    chapter: 10,
    title: "Modul & proyek akhir",
    xp: 50,
    theory:
      "Modul memperluas kemampuan Python: `import math` untuk matematika, `random` untuk acak. Proyek akhir menggabungkan semuanya: fungsi, list, perulangan, dan modul.",
    example: `import math, random
print(math.sqrt(16))
kata = ["python", "kode", "seru"]
print(random.choice(kata))`,
    quiz: {
      q: "Cara mengambil fungsi sqrt dari math?",
      options: ["import sqrt", "math.sqrt(16)", "sqrt.math(16)", "from math import 16"],
      answer: 1,
    },
    challenge: {
      prompt: "Proyek akhir: cetak rata-rata dari list `[70, 80, 90]` (pakai sum dan len).",
      starter: "nilai = [70, 80, 90]\nrata = sum(nilai) / ...\nprint(rata)",
      expect: ["80.0"],
    },
  }),
];

export const lessonBySlug = (slug: string) => lessons.find((l) => l.slug === slug);
