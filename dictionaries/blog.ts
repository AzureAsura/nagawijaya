import type { CarKey } from "@/constant";
import type { Locale } from "./types";

export type BlogSection = { h: string; p: string[]; list?: string[] };

export type BlogPost = {
  key: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  cars: CarKey[];
  sections: BlogSection[];
};

export type BlogContent = {
  labels: {
    title: string;
    description: string;
    home: string;
    breadcrumb: string;
    read: string;
    published: string;
    cta: string;
    ctaButton: string;
    ctaMessage: string;
    cars: string;
    more: string;
  };
  posts: BlogPost[];
};

const DATE = "2026-12-05";

const en: BlogContent = {
  labels: {
    title: "Bali Car Rental Guides & Travel Tips",
    description:
      "Practical guides for renting a car in Bali: self drive or with driver, driving permit, airport transfer times, 3 day itinerary, and choosing between Avanza, Xenia and APV.",
    home: "Home",
    breadcrumb: "Breadcrumb",
    read: "Read article",
    published: "Published",
    cta: "Ready to book a car with a driver in Bali?",
    ctaButton: "Chat on WhatsApp",
    ctaMessage: "Hello, I read your Bali guide and would like to book a car",
    cars: "Cars mentioned in this guide",
    more: "More guides",
  },
  posts: [
    {
      key: "self-drive-vs-driver",
      slug: "self-drive-or-driver-in-bali",
      title: "Self Drive or With Driver in Bali: Which One Fits Your Trip?",
      description:
        "Compare renting a car in Bali self drive or with a driver: cost, freedom, traffic, parking and who each option suits best.",
      date: DATE,
      cars: ["avanza", "xenia", "apv"],
      sections: [
        {
          h: "The short answer",
          p: [
            "Choose self drive if you are confident on busy, narrow roads and want full control of your schedule. Choose a car with a driver if you want to relax, see more in a day, and not worry about directions, parking or traffic rules.",
            "Both work in Bali. The right one depends on your group, your driving experience and how packed your plan is.",
          ],
        },
        {
          h: "Self drive vs with driver at a glance",
          p: [],
          list: [
            "Cost: self drive usually has a lower daily price, but you pay for fuel, parking and any damage. With a driver the price is per block of hours and the driver handles the rest.",
            "Freedom: self drive lets you change plans at any moment. With a driver you set the route and the driver adjusts, so you still decide where to go.",
            "Traffic and parking: popular areas such as Canggu, Seminyak and Ubud get congested. A local driver knows the shortcuts and where to stop.",
            "Navigation: a driver knows the roads and can suggest the order of places to visit, which saves time.",
            "Rest: with a driver everyone in the group can enjoy the view, including the person who would otherwise be driving.",
            "Licence and rules: when you drive yourself you need the right licence documents. With a driver you do not drive, so this does not apply to you.",
          ],
        },
        {
          h: "When a driver is the better choice",
          p: [
            "A driver is usually the better choice for airport pickups after a long flight, for full day trips that cover several far apart places, for families with children or older relatives, and for first time visitors who do not know the roads.",
            "Our with driver rates are listed per car on the site, for example 6, 10 or 12 hours, so you can match the plan to your day.",
          ],
        },
        {
          h: "When self drive makes sense",
          p: [
            "Self drive suits experienced drivers staying several days in one area, travelers who want to wander without a fixed route, and people who prefer privacy. Remember that Indonesia drives on the left and that motorbikes are everywhere.",
          ],
        },
        {
          h: "Not sure? Ask us",
          p: [
            "Tell us your dates, group size and the places you want to see, and we will suggest the option and the car that fit. You can message us on WhatsApp any time.",
          ],
        },
      ],
    },
    {
      key: "driving-permit",
      slug: "international-driving-permit-bali-car-rental",
      title: "Renting a Car in Bali as a Foreign Tourist: Licence and Rules",
      description:
        "What foreign tourists should know before driving in Bali: international driving permit, police checks, fines, insurance, and why many visitors choose a driver.",
      date: DATE,
      cars: ["avanza", "xenia"],
      sections: [
        {
          h: "The licence documents you should carry",
          p: [
            "Most guides agree that a foreign visitor who drives in Indonesia should carry both a valid licence from their home country and an International Driving Permit (IDP) that matches the vehicle type. The IDP does not replace your home licence, you show them together.",
            "Rules can change and sources do not always agree, so check with your embassy, your national motoring association or the Indonesian police before you travel. Treat this page as general information, not legal advice.",
          ],
        },
        {
          h: "Get the permit before you fly",
          p: [
            "The IDP is normally issued by the country that issued your licence, often through its national motoring association. Several sources warn that it is hard to get a proper one once you are already in Bali, and that some paid papers sold locally do not have legal standing.",
          ],
        },
        {
          h: "Police checks and fines",
          p: [
            "Police checkpoints do happen in busy tourist areas. Public sources describe fines for driving without the right documents ranging from several hundred thousand rupiah up to about Rp 1,000,000, and some mention the vehicle being held until the matter is settled. Exact amounts vary, so treat them as rough.",
            "Carry the original documents, because some officers do not accept photos on a phone.",
          ],
        },
        {
          h: "Insurance matters too",
          p: [
            "Rental and travel insurance can be affected if you drive without the correct permit. For many travelers that risk is bigger than the fine. Ask your insurer what they require before you drive.",
          ],
        },
        {
          h: "The easy alternative: a driver",
          p: [
            "If you do not have the right documents, or simply do not want the stress, rent a car with a local driver. You do not drive, so the permit question does not come up, and you can enjoy the ride. See our Avanza and Xenia pages for with driver rates.",
          ],
        },
      ],
    },
    {
      key: "itinerary",
      slug: "bali-3-day-itinerary-by-car",
      title: "Bali 3 Day Itinerary by Car: Ubud, Uluwatu and Tanah Lot",
      description:
        "A realistic 3 day Bali itinerary by car with driver: Ubud and Tegalalang, the south coast and Uluwatu sunset, and Tanah Lot on the way back.",
      date: DATE,
      cars: ["avanza", "xenia", "apv"],
      sections: [
        {
          h: "How to plan the days",
          p: [
            "Bali looks small on a map but traffic makes distances feel long. Public sources put the south coast about 60 to 90 minutes from Ubud by road each way, so group places by area and avoid crossing the island more than you need to.",
            "The times below are rough estimates from public sources, not guarantees. Ask your driver for the best departure time on the day.",
          ],
        },
        {
          h: "Day 1: Ubud and Tegalalang",
          p: [
            "Base yourself in Ubud. Tegalalang rice terraces are roughly 15 to 30 minutes from Ubud depending on traffic, and it is best to arrive early to avoid crowds. Spend the rest of the day around Ubud for temples, markets and cafes.",
          ],
        },
        {
          h: "Day 2: South coast and Uluwatu",
          p: [
            "Allow the morning for the transfer south. Visit beaches and viewpoints along the Bukit, and plan Uluwatu Temple for late afternoon, commonly between 4 and 5 PM, so you can stay for sunset. Check current entrance fees and show times before you go.",
          ],
        },
        {
          h: "Day 3: Tanah Lot on the way back",
          p: [
            "Tanah Lot is on the southwest coast, roughly an hour from the main tourist areas depending on traffic. It works well as a last stop before the airport or your next hotel, especially for sunset.",
          ],
        },
        {
          h: "Why a driver helps",
          p: [
            "A driver stays with the car, so you can get out at each stop without searching for parking, and can adjust the order if there is a traffic jam. Choose 10 or 12 hours for the long days. Message us your dates and we will confirm availability.",
          ],
        },
      ],
    },
    {
      key: "airport-times",
      slug: "ngurah-rai-airport-to-ubud-seminyak-canggu",
      title: "Ngurah Rai Airport to Ubud, Seminyak and Canggu: Travel Times",
      description:
        "Estimated travel times and distances from Ngurah Rai Airport (DPS) to Seminyak, Sanur, Canggu and Ubud, plus tips for arriving by car with a driver.",
      date: DATE,
      cars: ["avanza", "apv"],
      sections: [
        {
          h: "Rough travel times from the airport",
          p: [
            "These ranges come from public transfer guides and change a lot with traffic, so use them for planning only.",
          ],
          list: [
            "Seminyak: about 10 km, roughly 25 to 45 minutes.",
            "Sanur: about 15 km, roughly 20 to 45 minutes.",
            "Canggu: roughly 35 to 50 minutes.",
            "Ubud: about 36 to 40 km, usually 1.5 to 2 hours and sometimes longer in heavy traffic.",
          ],
        },
        {
          h: "Why times vary",
          p: [
            "Roads around the airport and Kuta are often congested, and late afternoon is slower than early morning. A flight landing at night usually has a faster road than one landing at the end of the day.",
          ],
        },
        {
          h: "Tips for arriving with a driver",
          p: [
            "Send us your flight number and arrival time on WhatsApp so the driver can track the flight. After immigration and baggage, look for your driver in the arrival area and confirm the meeting point with them in advance.",
            "If your group has a lot of luggage, tell us the number of people and bags so we can pick the right car.",
          ],
        },
        {
          h: "Pick the right car",
          p: [
            "Our Avanza fits up to 6 people and the APV up to 7. See the model pages for with driver rates.",
          ],
        },
      ],
    },
    {
      key: "which-car",
      slug: "avanza-xenia-or-apv-for-bali",
      title: "Avanza, Xenia or APV: Which Car Is Best for Bali?",
      description:
        "Compare Toyota Avanza, Daihatsu Xenia and Suzuki APV for a Bali holiday: capacity, group size and what each car is best for.",
      date: DATE,
      cars: ["avanza", "xenia", "apv", "innova", "hiace"],
      sections: [
        {
          h: "The cars we rent",
          p: [
            "We rent family cars in Bali: the Toyota Avanza, the Daihatsu Xenia and the Suzuki APV, plus the Toyota Innova and the Toyota Hiace for larger groups. All are available with a driver, and the rates are shown on each model page.",
          ],
        },
        {
          h: "Toyota Avanza",
          p: [
            "Seats up to 6 people. A familiar, practical family car for airport pickups, sightseeing and full day trips. A good default for couples, families and small groups.",
          ],
        },
        {
          h: "Daihatsu Xenia",
          p: [
            "Seats up to 6 people. Very similar in size and use to the Avanza, so the choice often comes down to availability on your dates.",
          ],
        },
        {
          h: "Suzuki APV",
          p: [
            "Seats up to 7 people. A van style car with more room, a good fit for larger groups or when you travel with extra luggage.",
          ],
        },
        {
          h: "Toyota Innova",
          p: [
            "Seats up to 7 people. A roomy, comfortable MPV for families or groups who want more space on long days. Available with a driver as a full day rental (max 10 hours), and self drive from Rp 450,000 per day.",
          ],
        },
        {
          h: "Toyota Hiace",
          p: [
            "Seats up to 14 people. A minibus for large groups, such as big families or friends traveling together, so everyone rides in one vehicle. Available with a driver as a full day rental (max 10 hours).",
          ],
        },
        {
          h: "How to choose",
          list: [
            "1 to 4 people with normal luggage: Avanza or Xenia.",
            "5 to 6 people: Avanza or Xenia, or the APV if you carry more bags.",
            "6 to 7 people or lots of luggage: APV or Innova.",
            "8 to 14 people: Hiace.",
          ],
          p: [
            "Not sure? Tell us your group size and we will recommend a car. Rates are the same across the Avanza, Xenia and APV for the with driver options listed on the site. The Innova and Hiace have their own full day rates.",
          ],
        },
      ],
    },
  ],
};

const id: BlogContent = {
  labels: {
    title: "Panduan & Tips Sewa Mobil Bali",
    description:
      "Panduan praktis sewa mobil di Bali: lepas kunci atau dengan sopir, SIM untuk turis asing, waktu tempuh dari bandara, itinerary 3 hari, dan memilih Avanza, Xenia atau APV.",
    home: "Beranda",
    breadcrumb: "Remah roti",
    read: "Baca artikel",
    published: "Diterbitkan",
    cta: "Siap sewa mobil dengan sopir di Bali?",
    ctaButton: "Chat via WhatsApp",
    ctaMessage: "Halo, saya membaca panduan Bali Anda dan ingin memesan mobil",
    cars: "Mobil yang dibahas",
    more: "Panduan lainnya",
  },
  posts: [
    {
      key: "self-drive-vs-driver",
      slug: "lepas-kunci-atau-dengan-sopir-di-bali",
      title: "Sewa Mobil Bali: Lepas Kunci atau Dengan Sopir, Mana yang Cocok?",
      description:
        "Bandingkan sewa mobil Bali lepas kunci dan dengan sopir/supir: biaya, kebebasan, macet, parkir, dan cocok untuk siapa.",
      date: DATE,
      cars: ["avanza", "xenia", "apv"],
      sections: [
        {
          h: "Jawaban singkat",
          p: [
            "Pilih lepas kunci kalau Anda percaya diri menyetir di jalan yang ramai dan sempit serta ingin mengatur jadwal sendiri. Pilih dengan sopir kalau ingin santai, bisa mengunjungi lebih banyak tempat dalam sehari, dan tidak pusing soal arah, parkir, atau aturan lalu lintas.",
            "Keduanya cocok untuk Bali. Pilihan yang tepat tergantung rombongan, pengalaman menyetir, dan seberapa padat rencana Anda.",
          ],
        },
        {
          h: "Perbandingan singkat",
          p: [],
          list: [
            "Biaya: lepas kunci biasanya punya harga harian lebih rendah, tetapi Anda menanggung bensin, parkir, dan kerusakan. Dengan sopir, harga per blok jam dan sopir mengurus sisanya.",
            "Kebebasan: lepas kunci memungkinkan Anda mengubah rencana kapan saja. Dengan sopir, Anda yang menentukan tujuan dan sopir menyesuaikan rutenya.",
            "Macet dan parkir: area ramai seperti Canggu, Seminyak, dan Ubud sering padat. Sopir lokal tahu jalan pintas dan tempat berhenti.",
            "Navigasi: sopir hafal jalan dan bisa menyarankan urutan tempat wisata, jadi lebih hemat waktu.",
            "Istirahat: dengan sopir, semua orang di rombongan bisa menikmati pemandangan, termasuk yang biasanya menyetir.",
            "SIM dan aturan: jika menyetir sendiri, Anda perlu dokumen SIM yang sesuai. Dengan sopir, Anda tidak menyetir sehingga hal ini tidak berlaku.",
          ],
        },
        {
          h: "Kapan dengan sopir lebih baik",
          p: [
            "Dengan sopir biasanya lebih baik untuk jemputan bandara setelah penerbangan panjang, perjalanan sehari penuh ke beberapa tempat yang berjauhan, keluarga dengan anak atau orang tua, dan wisatawan yang baru pertama ke Bali.",
            "Tarif dengan sopir kami tercantum per mobil di situs, misalnya 6, 10, atau 12 jam, sehingga bisa disesuaikan dengan rencana Anda.",
          ],
        },
        {
          h: "Kapan lepas kunci masuk akal",
          p: [
            "Lepas kunci cocok untuk pengemudi berpengalaman yang menginap beberapa hari di satu area, wisatawan yang ingin berkeliling tanpa rute tetap, dan yang mengutamakan privasi. Ingat bahwa di Indonesia kendaraan berjalan di sisi kiri dan sepeda motor ada di mana-mana.",
          ],
        },
        {
          h: "Masih ragu? Tanya kami",
          p: [
            "Sebutkan tanggal, jumlah orang, dan tempat yang ingin dikunjungi, lalu kami sarankan pilihan dan mobil yang pas. Anda bisa menghubungi kami via WhatsApp kapan saja.",
          ],
        },
      ],
    },
    {
      key: "driving-permit",
      slug: "sim-internasional-sewa-mobil-bali",
      title: "Turis Asing Sewa Mobil di Bali: SIM Internasional dan Aturannya",
      description:
        "Yang perlu diketahui wisatawan asing sebelum menyetir di Bali: SIM internasional (IDP), razia polisi, denda, asuransi, dan mengapa banyak yang memilih sopir.",
      date: DATE,
      cars: ["avanza", "xenia"],
      sections: [
        {
          h: "Dokumen SIM yang sebaiknya dibawa",
          p: [
            "Kebanyakan panduan sepakat bahwa wisatawan asing yang menyetir di Indonesia sebaiknya membawa SIM dari negara asal yang masih berlaku dan SIM Internasional (International Driving Permit atau IDP) yang sesuai jenis kendaraan. IDP tidak menggantikan SIM asal, keduanya ditunjukkan bersama.",
            "Aturan bisa berubah dan sumber tidak selalu sama, jadi pastikan ke kedutaan, asosiasi otomotif negara Anda, atau kepolisian Indonesia sebelum berangkat. Anggap halaman ini informasi umum, bukan nasihat hukum.",
          ],
        },
        {
          h: "Urus izinnya sebelum berangkat",
          p: [
            "IDP biasanya diterbitkan oleh negara yang mengeluarkan SIM Anda, sering lewat asosiasi otomotif nasional. Beberapa sumber memperingatkan bahwa mengurus yang resmi saat sudah di Bali sulit, dan sebagian dokumen berbayar yang dijual di sini tidak punya kekuatan hukum.",
          ],
        },
        {
          h: "Razia polisi dan denda",
          p: [
            "Pemeriksaan polisi memang ada di area wisata yang ramai. Sumber publik menyebut denda mengemudi tanpa dokumen yang sesuai berkisar dari beberapa ratus ribu rupiah hingga sekitar Rp 1.000.000, dan ada yang menyebut kendaraan bisa ditahan sampai urusan selesai. Angka pastinya berbeda-beda, jadi anggap sebagai gambaran kasar.",
            "Bawa dokumen asli, karena sebagian petugas tidak menerima foto di ponsel.",
          ],
        },
        {
          h: "Asuransi juga penting",
          p: [
            "Asuransi sewa dan asuransi perjalanan bisa terpengaruh jika Anda menyetir tanpa izin yang benar. Bagi banyak wisatawan, risiko ini lebih besar daripada dendanya. Tanyakan ke perusahaan asuransi Anda apa yang disyaratkan sebelum menyetir.",
          ],
        },
        {
          h: "Alternatif mudah: pakai sopir",
          p: [
            "Kalau belum punya dokumen yang tepat atau tidak ingin repot, sewa mobil dengan sopir lokal. Anda tidak menyetir sehingga urusan izin tidak muncul, dan Anda bisa menikmati perjalanan. Lihat halaman Avanza dan Xenia untuk tarif dengan sopir.",
          ],
        },
      ],
    },
    {
      key: "itinerary",
      slug: "itinerary-bali-3-hari-naik-mobil",
      title:
        "Itinerary Bali 3 Hari Naik Mobil dengan Sopir: Ubud, Uluwatu, Tanah Lot",
      description:
        "Itinerary 3 hari di Bali naik mobil dengan sopir: Ubud dan Tegalalang, pesisir selatan dan sunset Uluwatu, lalu Tanah Lot di perjalanan pulang.",
      date: DATE,
      cars: ["avanza", "xenia", "apv"],
      sections: [
        {
          h: "Cara menyusun harinya",
          p: [
            "Bali tampak kecil di peta, tetapi macet membuat jarak terasa jauh. Sumber publik menyebut pesisir selatan sekitar 60 sampai 90 menit dari Ubud sekali jalan, jadi kelompokkan tempat berdasarkan area dan hindari bolak-balik menyeberangi pulau.",
            "Waktu di bawah adalah perkiraan kasar dari sumber publik, bukan jaminan. Tanyakan ke sopir jam berangkat terbaik di hari itu.",
          ],
        },
        {
          h: "Hari 1: Ubud dan Tegalalang",
          p: [
            "Menginaplah di Ubud. Sawah terasering Tegalalang sekitar 15 sampai 30 menit dari Ubud tergantung lalu lintas, dan sebaiknya datang pagi agar tidak terlalu ramai. Sisa hari bisa dipakai untuk pura, pasar, dan kafe di sekitar Ubud.",
          ],
        },
        {
          h: "Hari 2: Pesisir selatan dan Uluwatu",
          p: [
            "Sisihkan pagi untuk perjalanan ke selatan. Kunjungi pantai dan titik pandang di Bukit, lalu jadwalkan Pura Uluwatu sore hari, umumnya antara pukul 16.00 sampai 17.00, agar sempat melihat matahari terbenam. Cek harga tiket dan jadwal pertunjukan terbaru sebelum pergi.",
          ],
        },
        {
          h: "Hari 3: Tanah Lot di perjalanan pulang",
          p: [
            "Tanah Lot ada di pesisir barat daya, kira-kira satu jam dari area wisata utama tergantung macet. Cocok sebagai perhentian terakhir sebelum bandara atau hotel berikutnya, apalagi untuk sunset.",
          ],
        },
        {
          h: "Kenapa pakai sopir",
          p: [
            "Sopir menunggu di mobil, jadi Anda bisa turun di tiap perhentian tanpa mencari parkir, dan urutan bisa diubah kalau macet. Pilih paket 10 atau 12 jam untuk hari yang panjang. Kirim tanggal Anda dan kami konfirmasi ketersediaan.",
          ],
        },
      ],
    },
    {
      key: "airport-times",
      slug: "bandara-ngurah-rai-ke-ubud-seminyak-canggu",
      title:
        "Bandara Ngurah Rai ke Ubud, Seminyak, Canggu: Waktu Tempuh dan Tips",
      description:
        "Perkiraan waktu tempuh dan jarak dari Bandara Ngurah Rai (DPS) ke Seminyak, Sanur, Canggu, dan Ubud, plus tips dijemput sopir dengan mobil sewa.",
      date: DATE,
      cars: ["avanza", "apv"],
      sections: [
        {
          h: "Perkiraan waktu dari bandara",
          p: [
            "Rentang ini berasal dari panduan transfer publik dan sangat dipengaruhi lalu lintas, jadi pakai hanya untuk perencanaan.",
          ],
          list: [
            "Seminyak: sekitar 10 km, kira-kira 25 sampai 45 menit.",
            "Sanur: sekitar 15 km, kira-kira 20 sampai 45 menit.",
            "Canggu: kira-kira 35 sampai 50 menit.",
            "Ubud: sekitar 36 sampai 40 km, biasanya 1,5 sampai 2 jam dan kadang lebih lama saat macet parah.",
          ],
        },
        {
          h: "Kenapa waktunya berbeda-beda",
          p: [
            "Jalan di sekitar bandara dan Kuta sering padat, dan sore hari lebih lambat daripada pagi. Penerbangan yang mendarat malam biasanya mendapat jalan yang lebih lancar dibanding yang tiba di akhir hari kerja.",
          ],
        },
        {
          h: "Tips dijemput sopir",
          p: [
            "Kirim nomor penerbangan dan jam kedatangan via WhatsApp agar sopir bisa memantau penerbangan Anda. Setelah imigrasi dan bagasi, cari sopir di area kedatangan dan konfirmasikan titik temu terlebih dahulu.",
            "Kalau rombongan membawa banyak bagasi, beri tahu jumlah orang dan koper agar kami pilihkan mobil yang tepat.",
          ],
        },
        {
          h: "Pilih mobil yang pas",
          p: [
            "Avanza kami muat hingga 6 orang dan APV hingga 7 orang. Lihat halaman model untuk tarif dengan sopir.",
          ],
        },
      ],
    },
    {
      key: "which-car",
      slug: "avanza-xenia-atau-apv-untuk-bali",
      title:
        "Avanza, Xenia, atau APV: Mobil Mana yang Cocok untuk Liburan di Bali?",
      description:
        "Bandingkan Toyota Avanza, Daihatsu Xenia, dan Suzuki APV untuk liburan di Bali: kapasitas, ukuran rombongan, dan cocok untuk apa.",
      date: DATE,
      cars: ["avanza", "xenia", "apv", "innova", "hiace"],
      sections: [
        {
          h: "Mobil yang kami sewakan",
          p: [
            "Kami menyewakan mobil keluarga di Bali: Toyota Avanza, Daihatsu Xenia, dan Suzuki APV, plus Toyota Innova dan Toyota Hiace untuk rombongan lebih besar. Semuanya tersedia dengan sopir/supir, dan tarifnya ada di tiap halaman model.",
          ],
        },
        {
          h: "Toyota Avanza",
          p: [
            "Muat hingga 6 orang. Mobil keluarga yang praktis untuk jemputan bandara, wisata, dan perjalanan sehari penuh. Pilihan awal yang baik untuk pasangan, keluarga, dan rombongan kecil.",
          ],
        },
        {
          h: "Daihatsu Xenia",
          p: [
            "Muat hingga 6 orang. Ukuran dan kegunaannya sangat mirip Avanza, jadi pilihan sering ditentukan oleh ketersediaan di tanggal Anda.",
          ],
        },
        {
          h: "Suzuki APV",
          p: [
            "Muat hingga 7 orang. Mobil model van dengan ruang lebih lega, cocok untuk rombongan lebih besar atau saat membawa bagasi tambahan.",
          ],
        },
        {
          h: "Toyota Innova",
          p: [
            "Muat hingga 7 orang. MPV yang lega dan nyaman untuk keluarga atau rombongan yang ingin lebih leluasa di perjalanan panjang. Tersedia dengan sopir untuk sewa full day (maks 10 jam), dan lepas kunci mulai Rp 450.000 per hari.",
          ],
        },
        {
          h: "Toyota Hiace",
          p: [
            "Muat hingga 14 orang. Minibus untuk rombongan besar, seperti keluarga besar atau teman-teman yang berlibur bersama, jadi semua naik dalam satu kendaraan. Tersedia dengan sopir untuk sewa full day (maks 10 jam).",
          ],
        },
        {
          h: "Cara memilih",
          list: [
            "1 sampai 4 orang dengan bagasi biasa: Avanza atau Xenia.",
            "5 sampai 6 orang: Avanza atau Xenia, atau APV kalau bawa lebih banyak tas.",
            "6 sampai 7 orang atau bagasi banyak: APV atau Innova.",
            "8 sampai 14 orang: Hiace.",
          ],
          p: [
            "Masih bingung? Sebutkan jumlah rombongan dan kami rekomendasikan mobilnya. Tarif dengan sopir yang tercantum di situs sama untuk Avanza, Xenia, dan APV. Innova dan Hiace punya tarif full day sendiri.",
          ],
        },
      ],
    },
  ],
};

export const BLOG: Record<Locale, BlogContent> = { en, id };

export const getBlog = (lang: Locale) => BLOG[lang];

export const findPost = (lang: Locale, slug: string) =>
  BLOG[lang].posts.find((p) => p.slug === slug);

export const postSlug = (lang: Locale, key: string) =>
  BLOG[lang].posts.find((p) => p.key === key)!.slug;
