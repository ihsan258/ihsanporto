/* =====================================================
   data.js — SEMUA ISI WEBSITE ADA DI SINI.
   Edit teks, link, dan daftar karya di file ini saja.
   Gambar ada di folder images/ (ganti file dengan nama sama).
   ===================================================== */

const PHOTO = "images/photo.webp";

const IMG = {
  beretta:"images/works/beretta.webp", ventela:"images/works/ventela.webp",
  heroes:"images/works/heroes.webp",   savory:"images/works/savory.webp",
  rekapan:"images/works/rekapan.webp", idul1:"images/works/idul1.webp",
  idul2:"images/works/idul2.webp",     nusantara:"images/works/nusantara.webp",
  porsche:"images/works/porsche.webp", sahur:"images/works/sahur.webp",
  cert:"images/cert.webp"
};

/* Kontak */
const CFG = {
  wa:"6285600194251", waShow:"0856-0019-4251",
  ig:"https://www.instagram.com/ihsnnl._", igShow:"@ihsnnl._",
  email:"ihsanulislami679@gmail.com"
};

/* Kategori galeri (berdasarkan ukuran bingkai) */
const CATS = {
  feed:{name:"Feed",ratio:"4:5",a:"4/5"},
  story:{name:"Story",ratio:"9:16",a:"9/16"},
  land:{name:"Landscape",ratio:"16:9",a:"16/9"}
};

/* Karya — cat: feed | story | land. Urutan di sini = urutan tampil. */
const WORKS = [
 {id:"beretta",cat:"feed",type:"Poster Konsep",title:"Beretta — Golden Precision",desc:"Poster konsep bergaya mewah dengan ornamen emas bertekstur di atas latar kayu yang hangat. Tipografi “BERETTA” diisi tekstur foto, dipadukan aksen kain merah dan tagline “Golden Precision” untuk kesan kuat dan elegan."},
 {id:"ventela",cat:"feed",type:"Poster Produk",title:"Ventela — New Edition",desc:"Poster promosi sepatu dengan palet oranye hangat, tipografi tebal, dan produk yang dibuat melayang diagonal. Dilengkapi harga, akun toko, dan Instagram agar siap dipakai berjualan."},
 {id:"heroes",cat:"feed",type:"Poster Hari Besar",title:"Heroes' Day 2026 — Republik News",desc:"Poster Hari Pahlawan bergaya koran klasik “Republik News”. Foto hitam-putih bersejarah, kertas tua, jam saku, kamera, dan kacamata di atas meja kayu menghadirkan nuansa nostalgia."},
 {id:"savory",cat:"feed",type:"Menu Makanan",title:"Savory Plate — Food Menu",desc:"Poster menu makanan dengan tata letak melingkar dan pita diagonal. Hidangan utama di tengah dikelilingi empat menu lengkap dengan harga, di atas latar merah dengan daun yang melayang."},
 {id:"rekapan",cat:"story",type:"Cover Rekapan",title:"Rekapan DPS Ustuwar",desc:"Cover rekapan karya yang merangkum enam desain pilihan dalam bingkai ponsel, lengkap dengan ikon aplikasi PixelLab dan Canva serta nama pembuatnya."},
 {id:"idul1",cat:"story",type:"Story Hari Raya",title:"Selamat Idul Fitri 1447 H",desc:"Story ucapan Idul Fitri dengan latar biru-hijau bermotif mandala, siluet masjid putih, daun yang melayang, dan tipografi besar berwarna emas."},
 {id:"idul2",cat:"story",type:"Story Hari Raya",title:"Idul Fitri — Ketupat & Masjid",desc:"Story ucapan Idul Fitri versi cerah: pola geometris putih-emas, ketupat, daun, dan menara masjid, dengan logo Focus Squad dan Ihsan Design di bagian atas."},
 {id:"nusantara",cat:"story",type:"UI Design",title:"Nusantara Spice Bowl",desc:"Desain tampilan antarmuka menu makanan bergaya glass dengan gradasi hangat, menu navigasi samping, dan tiga kartu hidangan lengkap dengan harga serta tombol beli."},
 {id:"porsche",cat:"story",type:"Poster Tipografi",title:"Porsche — Show Up Every Day",desc:"Poster bertema mobil sport merah dengan tipografi raksasa berlapis garis tipis, kabut, kilau bintang, dan kutipan motivasi dalam kartu transparan."},
 {id:"sahur",cat:"land",type:"Konten Islami · UI",title:"Sahur itu Berkah",desc:"Desain konten bertema Ramadan yang memuat hadis tentang keberkahan sahur. Bergaya neumorphism cokelat dengan ilustrasi keluarga bersahur, teks Arab, dan navigasi ala aplikasi."}
];
WORKS.forEach(w => w.img = IMG[w.id]);

/* Aplikasi & bahasa — g: edit | code. img = file ikon; tanpa img = badge buatan CSS.
   inv:true = ikon hitam yang dibalik jadi putih saat mode gelap. */
const SOFT = [  /* g = grup */
 {g:"edit",n:"Canva",img:"images/icons/canva.png"},
 {g:"edit",n:"CapCut",img:"images/icons/capcut.png",inv:true},
 {g:"edit",n:"PixelLab",s:"background:#2f9bf3;color:#fff;font-size:22px",t:"P"},
 {g:"edit",n:"PhotoCraft",img:"images/icons/photocraft.png"},
 {g:"code",n:"HTML",img:"images/icons/html.png"},
 {g:"code",n:"CSS",img:"images/icons/css.png"},
 {g:"code",n:"JavaScript",s:"background:#f7df1e;color:#111;font-size:19px",t:"JS"}
];

/* Pengalaman: peran selama mengabdi (ic = ikon svg/teks) */
const ROLES = [
 {t:"Musyrif Tahfidz",d:"Mendampingi santri menghafal dan menjaga hafalan Al-Qur'an secara rutin.",ic:'<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/></svg>'},
 {t:"Musyrif Bahasa Arab",d:"Membimbing santri membiasakan dan melatih bahasa Arab sehari-hari.",ic:'<span style="font-family:serif;font-size:20px;line-height:1">ع</span>'},
 {t:"Musyrif Asrama",d:"Membina kedisiplinan, kebersihan, dan kehidupan santri di asrama.",ic:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/></svg>'},
 {t:"Musyrif Belajar Malam",d:"Mengarahkan santri agar tertib dan fokus saat belajar malam.",ic:'<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>'}
];

/* Riwayat pendidikan (urut dari yang paling awal). now:true = sedang ditempuh */
const EDU = [
 {t:"SD IT Al Muhajirin",s:"Sekolah Dasar",ig:"https://www.instagram.com/sditalmuhajirinsawangan"},
 {t:"PPS Al-Furqon Magelang",s:"SMP – SMA",ig:"https://www.instagram.com/pp_alfurqon_magelang"},
 {t:"Sarjana (S1)",s:"Semester 1",badge:"Sedang ditempuh",now:true,ig:"https://www.instagram.com/maalfurqon_magelang"}
];

/* Kelas editing yang diikuti */
const COURSES = [
 {n:"Kelas DPS",h:"@kelasdps",ig:"https://www.instagram.com/kelasdps"},
 {n:"Ruang Edit",h:"@ruang_edit.id",ig:"https://www.instagram.com/ruang_edit.id"},
 {n:"Askarakmil Design",h:"@askarakmildesign",ig:"https://www.instagram.com/askarakmildesign"}
];

/* Sertifikat */
const CERTS = [
 {id:"focus",title:"Certificate of Participation",by:"Focus Squad · Collaboration Akbar EDC Idulfitri 2026 (Editing)",img:IMG.cert}
];

/* Kalimat bio & hero */
const BIO = "Hai, aku Ihsan. Orang yang suka editing dan programming. Aku membuat poster, konten feed & story, serta tampilan UI menggunakan Canva, CapCut, PixelLab, dan PhotoCraft, sambil terus belajar membuat website dengan HTML, CSS, dan JavaScript.";
const TYPED = ["Poster Designer","Feed & Story Creator","UI Design","Belajar Web Programming"];
