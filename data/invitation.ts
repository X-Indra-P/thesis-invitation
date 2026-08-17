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
    nickname: "Dipa",
    nim: "22065441162",
    program: "Agroekoteknologi",
    faculty: "Fakultas Pertanian",
    university: "Universitas Udayana",
    avatarUrl: "/placeholder-avatar.jpg",
  },
  thesis: {
    title: "Perancangan dan Implementasi Undangan Digital Sidang Skripsi Interaktif Bermutu Tinggi",
    abstract: "Penelitian ini membahas mengenai pembuatan antarmuka digital yang interaktif dan menarik untuk menyampaikan informasi sidang skripsi secara menyenangkan dan informatif.",
    supervisors: ["Dr. Dosen Pembimbing I, M.T.", "Dosen Pembimbing II, S.T., M.Kom."],
    examiners: ["Dr. Dosen Penguji I, M.Sc.", "Dosen Penguji II, Ph.D."],
  },
  event: {
    date: "Kamis, 20 Agustus 2026",
    dateTimeIso: "2026-08-20T10:00:00+08:00",
    time: "10:00 - 12:00 WIB",
    locationName: "Gedung A Ruang Sidang Utama",
    room: "Ruang 301",
    address: "Kampus Sudirman, Denpasar, Bali",
    googleMapsUrl: "https://maps.app.goo.gl/V48XamDK1Dm9XtVW9",
  },
  personalMessage: "Merupakan suatu kehormatan dan kebahagiaan bagi saya apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa serta dukungan pada ujian pendadaran skripsi saya.",
  audioUrl: "/saya-akan-lawan.mp3",
};

