const { createApp } = Vue;
const defaultDetailStock = {
  kode: "",
  judul: "",
  kategori: "",
  upbjj: "",
  lokasiRak: "",
  harga: "",
  qty: "",
  safety: "",
  catatanHTML: "",
};

const defaultValidationField = {
  kode: "",
  judul: "",
  kategori: "",
  upbjj: "",
  lokasiRak: "",
  qty: "",
  safety: "",
  catatanHTML: "",
};

const defaultFilter = {
  upbjj: "",
  kategori: "",
  onlyUnSafeStok: false,
};

createApp({
  data() {
    return {
      upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
      kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
      pengirimanList: [
        {
          kode: "REG",
          nama: "Reguler (3-5 hari)",
        },
        {
          kode: "EXP",
          nama: "Ekspres (1-2 hari)",
        },
      ],
      paket: [
        {
          kode: "PAKET-UT-001",
          nama: "PAKET IPS Dasar",
          isi: ["EKMA4116", "EKMA4115"],
          harga: 120000,
        },
        {
          kode: "PAKET-UT-002",
          nama: "PAKET IPA Dasar",
          isi: ["BIOL4201", "FISIP4001"],
          harga: 140000,
        },
      ],
      stok: [
        {
          kode: "EKMA4116",
          judul: "Pengantar Manajemen",
          kategori: "MK Wajib",
          upbjj: "Jakarta",
          lokasiRak: "R1-A3",
          harga: 65000,
          qty: 28,
          safety: 20,
          catatanHTML: "<em>Edisi 2024, cetak ulang</em>",
        },
        {
          kode: "EKMA4115",
          judul: "Pengantar Akuntansi",
          kategori: "MK Wajib",
          upbjj: "Jakarta",
          lokasiRak: "R1-A4",
          harga: 60000,
          qty: 7,
          safety: 15,
          catatanHTML: "<strong>Cover baru</strong>",
        },
        {
          kode: "BIOL4201",
          judul: "Biologi Umum (Praktikum)",
          kategori: "Praktikum",
          upbjj: "Surabaya",
          lokasiRak: "R3-B2",
          harga: 80000,
          qty: 12,
          safety: 10,
          catatanHTML: "Butuh <u>pendingin</u> untuk kit basah",
        },
        {
          kode: "FISIP4001",
          judul: "Dasar-Dasar Sosiologi",
          kategori: "MK Pilihan",
          upbjj: "Makassar",
          lokasiRak: "R2-C1",
          harga: 55000,
          qty: 2,
          safety: 8,
          catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder",
        },
      ],
      tracking: [
        {
          "DO2025-0001": {
            nim: "123456789",
            nama: "Rina Wulandari",
            status: "Dalam Perjalanan",
            ekspedisi: "JNE",
            tanggalKirim: "2025-08-25",
            paket: "PAKET-UT-001",
            total: 120000,
            perjalanan: [
              {
                waktu: "2025-08-25 10:12:20",
                keterangan: "Penerimaan di Loket: TANGSEL",
              },
            ],
          },
        },
        {
          "DO2025-0001": {
            nim: "123456789",
            nama: "Rina Wulandari",
            status: "Dalam Perjalanan",
            ekspedisi: "JNE",
            tanggalKirim: "2025-08-25",
            paket: "PAKET-UT-001",
            total: 120000,
            perjalanan: [
              {
                waktu: "2025-08-25 10:12:20",
                keterangan: "Penerimaan di Loket: TANGSEL",
              },
            ],
          },
        },
      ],

      showModal: false,
      showConfirm: false,
      detailStock: { ...defaultDetailStock },
      validationField: { ...defaultValidationField },
      detailReadonly: false,
      filter: { ...defaultFilter },
      sort: {
        field: "",
        order: "asc", // 'asc' atau 'desc'
      },
    };
  },

  computed: {
    filteredStock() {
      var data = this.stok.filter((item) => {
        // show status
        if (item.qty >= item.safety) {
          item.status = "Aman";
          item.statusClass = "success-text";
        } else if (item.qty < item.safety) {
          item.status = "Menipis";
          item.statusClass = "warning-text";
        } else {
          item.status = "Kosong";
          item.statusClass = "error-text";
        }

        const matchKategori =
          this.filter.kategori === "" || item.kategori === this.filter.kategori;
        const matchUPBJJ =
          this.filter.upbjj === "" || item.upbjj === this.filter.upbjj;

        let matchStock = true;
        if (this.filter.onlyUnSafeStok) {
          matchStock = item.status == "Menipis" || item.status == "Kosong";
        }
        return matchKategori && matchUPBJJ && matchStock;
      });

      if (!this.sort.field) return data;

      return [...data].sort((a, b) => {
        let fa = a[this.sort.field];
        let fb = b[this.sort.field];

        // Jika string, pakai localCompare
        if (typeof fa === "string")
          return this.sort.order === "asc"
            ? fa.localeCompare(fb)
            : fb.localeCompare(fa);

        // Jika number
        return this.sort.order === "asc" ? fa - fb : fb - fa;
      });
    },
  },

  methods: {
    showAddData() {
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    },

    removeItem(index) {
      this.items.splice(index, 1);
    },
    showAdd() {
      this.action = "Add";
      this.showModal = true;
      this.detailReadonly = false;
      this.detailStock = { ...defaultDetailStock };
    },
    showDetail(kode) {
      this.action = "Detail";
      this.detailStock = this.stok.find((el) => el.kode == kode);
      this.showModal = true;
      this.detailReadonly = true;
    },
    showEdit(kode) {
      this.action = "Edit";
      let dataStok = this.stok.map((item) => ({ ...item }));
      this.detailStock = dataStok.find((el) => el.kode == kode);
      this.showModal = true;
      this.detailReadonly = false;
    },
    showDelete(kode) {
      this.action = "Delete";
      this.detailStock = this.stok.find((el) => el.kode == kode);
      this.showConfirm = true;
      this.confirmContent = "Yakin ingin menghapus data?";
    },

    saveData() {
      switch (this.action) {
        case "Add":
          this.validate();
          this.stok.push(this.detailStock);
          break;

        case "Edit":
          this.validate();
          indexStok = this.stok.findIndex(
            (el) => (el.kode = this.detailStock.kode)
          );
          this.stok[indexStok] = this.detailStock;
          break;

        case "Delete":
          this.stok = this.stok.filter(
            (item) => item.kode !== this.detailStock.kode
          );

        default:
          break;
      }
      const isEmptyError = Object.values(this.validationField).every(
        (value) => value === ""
      );

      console.log(this.validationField);

      if (isEmptyError) {
        this.showConfirm = false;
        this.showModal = false;
        this.validationField = { ...defaultValidationField };
      } else {
        alert("Please check  your input");
      }
    },
    validate() {
      for (const field in this.validationField) {
        if (
          !this.detailStock[field] ||
          this.detailStock[field].toString().trim() === ""
        ) {
          this.validationField[field] = `Field wajib diisi.`;
        } else {
          this.validationField[field] = "";
        }
      }
    },
    resetFilterData() {
      this.filter = { ...defaultFilter };
    },
    sortBy(field) {
      if (this.sort.field === field) {
        // Toggle order
        this.sort.order = this.sort.order === "asc" ? "desc" : "asc";
      } else {
        this.sort.field = field;
        this.sort.order = "asc";
      }
    },
  },
}).mount("#stock-app");
