export type InvitationData = {
  student: {
    name: string;
    nickname: string;
    nim: string;
    program: string;
    faculty: string;
    university: string;
    avatarUrl: string;
  };
  thesis: {
    title: string;
    abstract: string;
    supervisors: string[];
    examiners: string[];
  };
  event: {
    date: string; // ISO format or display text
    dateTimeIso: string;
    time: string;
    locationName: string;
    room: string;
    address: string;
    googleMapsUrl: string;
  };
  personalMessage: string;
  audioUrl: string;
};

export const invitationData: InvitationData = {
  student: {
    name: "I Dewa Gede Maha Prawira Diva",
    nickname: "dipantekk",
    nim: "2206541162",
    program: "Agroekoteknologi",
    faculty: "Fakultas Pertanian",
    university: "Universitas Udayana",
    avatarUrl: "/FotoDipa.jpeg",
  },

  thesis: {
    title: "PENGARUH APLIKASI EKSTRAK REBUNG MENGGUNAKAN FERMENTOR BeKA DAN PUPUK KCl TERHADAP KUALITAS BUAH ANGGUR LOKAL BALI (Vitis vinifera L. var. Alphonso Lavalle)",
    abstract: "Penelitian ini membahas mengenai pembuatan antarmuka digital yang interaktif dan menarik untuk menyampaikan informasi sidang skripsi secara menyenangkan dan informatif.",
    supervisors: ["Dr. Ir. Ni Nyoman Ari Mayadewi, M.P.", "Prof. Dr. Ir. Made Sri Sumarniasih, M.S"],
    examiners: ["Dr. Dosen Penguji I, M.Sc.", "Dosen Penguji II, Ph.D."],
  },
  event: {
    date: "Kamis, 20 Agustus 2026",
    dateTimeIso: "2026-08-20T16:00:00+08:00",
    time: "16:00 - 20:00 WITA",
    locationName: "Kampus Sudirman",
    room: "Depan Pascasarjana",
    address: "Universitas Udayana - Kampus Sudirman, Denpasar, Bali",
    googleMapsUrl: "https://maps.app.goo.gl/V48XamDK1Dm9XtVW9",
  },
  personalMessage: "Terimakasih gess yang selama ini sudah menemani perjuangan membuat skripsi ini, yang sudah nemenin bolak balik kampus, akhirnya skripsi ini selesai juga! Jangan lupa dateng ya gess, Saya gapunya teman selain kalian. ",
  audioUrl: "/saya-akan-lawan.mp3",
};



