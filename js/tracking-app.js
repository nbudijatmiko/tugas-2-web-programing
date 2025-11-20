const { createApp } = Vue;

const defaultNewData = {
  nim: "",
  nama: "",
  status: "",
  ekspedisi: "",
  tanggalKirim: "",
  paket: "",
  total: "",
  perjalanan: [],
};

const defaultValidationField = {
  nim: "",
  nama: "",
  ekspedisi: "",
  tanggalKirim: "",
  paket: "",
  total: "",
};

createApp({
  data() {
    return {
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
      ],
      trackingId: "DO2025-0001",
      detailTracking: "",
      showModal: false,
      showConfirm: false,
      activeTab: "search", // default tampilan pertama adalah search,
      doNumber: "",
      newData: { ...defaultNewData },
      validationField: { ...defaultValidationField },
      selectedEkspedisi: {},
      selectedPaket: {},
    };
  },

  computed: {},

  methods: {
    cariData() {
      data = this.tracking.find((item) => item[this.trackingId]);
      if (data) {
        this.detailTracking = data[this.trackingId];
      } else {
        this.detailTracking = "";
        alert("Data tidak ditemukan");
      }
    },
    showAddData() {
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    },
    addTrackingData() {
      this.validate();
      const isEmptyError = Object.values(this.validationField).every(
        (value) => value === ""
      );

      if (isEmptyError) {
        this.showConfirm = false;
        this.showModal = false;
        this.validationField = { ...defaultValidationField };

        this.newData.status = "Dalam Perjalanan";
        this.newData.perjalanan = [
          {
            keterangan: "Penerimaan di Loket: TANGSEL",
            waktu: this.formatDate(this.newData.tanggalKirim),
          },
        ];
        this.tracking.push({
          [this.doNumber]: this.newData,
        });
        alert("Success input data");
        this.newData = { ...defaultNewData };
      } else {
        alert("Please check  your input");
      }
      this.doNumber = this.generateDO();
    },
    validate() {
      for (const field in this.validationField) {
        if (
          !this.newData[field] ||
          this.newData[field].toString().trim() === ""
        ) {
          this.validationField[field] = `Field wajib diisi.`;
        } else {
          this.validationField[field] = "";
        }
      }
    },
    generateDO() {
      const year = new Date().getFullYear();
      const allKeys = this.tracking.map((item) => Object.keys(item)[0]);

      // Filter hanya DO tahun ini
      const thisYearKeys = allKeys.filter((key) => key.startsWith(`DO${year}`));

      // Hitung sequence selanjutnya
      const nextSequence = thisYearKeys.length + 1;

      // Format ke 3 digit
      const formattedSeq = String(nextSequence).padStart(4, "0");

      return `DO${year}-${formattedSeq}`;
    },
    formatDate(dateString) {
      if (!dateString) return "";
      const d = new Date(dateString);

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");

      const hours = String(d.getHours()).padStart(2, "0");
      const minutes = String(d.getMinutes()).padStart(2, "0");
      const seconds = String(d.getSeconds()).padStart(2, "0");

      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },
  },
  watch: {
    activeTab() {
      if (this.activeTab == "add") {
        this.doNumber = this.generateDO();
      }
    },
    selectedPaket(newVal) {
      this.newData.paket = newVal?.kode || "";
      this.newData.total = newVal?.harga || 0;
    },
    selectedEkspedisi(newVal) {
      this.newData.ekspedisi = newVal;
    },
  },
  mounted() {
    this.doNumber = this.generateDO();
  },
}).mount("#tracking-app");
