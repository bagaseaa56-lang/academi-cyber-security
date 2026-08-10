/* =====================================
   CYBER SECURITY ACADEMY PRO
   DATA.JS
===================================== */


/* ==========================
   DATA MATERI
========================== */


const materiData = [

{
id:1,
title:"Dasar Cyber Security",
desc:"Konsep dasar keamanan informasi, ancaman digital, dan perlindungan data.",
xp:50
},


{
id:2,
title:"CIA Triad",
desc:"Confidentiality, Integrity, Availability sebagai dasar keamanan informasi.",
xp:75
},


{
id:3,
title:"Password Security",
desc:"Membuat password kuat dan sistem autentikasi.",
xp:50
},


{
id:4,
title:"Firewall",
desc:"Sistem keamanan jaringan untuk menyaring trafik.",
xp:100
},


{
id:5,
title:"VPN",
desc:"Teknologi jaringan privat virtual.",
xp:100
},


{
id:6,
title:"IDS dan IPS",
desc:"Deteksi dan pencegahan serangan jaringan.",
xp:100
},


{
id:7,
title:"Enkripsi",
desc:"Teknik mengamankan data menggunakan algoritma.",
xp:150
},


{
id:8,
title:"Ethical Hacking",
desc:"Pengujian keamanan secara legal.",
xp:150
},


{
id:9,
title:"Digital Forensics",
desc:"Analisis bukti digital setelah insiden keamanan.",
xp:150
},


{
id:10,
title:"Network Security",
desc:"Mengamankan infrastruktur jaringan.",
xp:200
}


];





/* ==========================
   QUIZ DATA 20 SOAL
========================== */


const quizData=[


{
question:"Apa tujuan utama Cyber Security?",
options:[
"Mempercepat internet",
"Melindungi sistem dan data",
"Membuat aplikasi",
"Menghapus jaringan"
],
answer:1
},



{
question:"CIA Triad terdiri dari?",
options:[
"CPU Internet Access",
"Confidentiality Integrity Availability",
"Cyber Information Access",
"Control Internet Application"
],
answer:1
},



{
question:"Firewall berfungsi untuk?",
options:[
"Menyaring trafik jaringan",
"Membuat virus",
"Menghapus RAM",
"Mengedit file"
],
answer:0
},



{
question:"VPN digunakan untuk?",
options:[
"Mengamankan koneksi",
"Menghapus komputer",
"Membuat password",
"Membuka virus"
],
answer:0
},



{
question:"IDS adalah singkatan?",
options:[
"Internet Data System",
"Intrusion Detection System",
"Internal Database Server",
"Internet Defense Security"
],
answer:1
},



{
question:"IPS berfungsi sebagai?",
options:[
"Pencegah serangan",
"Pembuatan website",
"Database",
"Browser"
],
answer:0
},



{
question:"Enkripsi digunakan untuk?",
options:[
"Melindungi data",
"Menghapus file",
"Memperbesar virus",
"Mematikan komputer"
],
answer:0
},



{
question:"Contoh serangan phishing adalah?",
options:[
"Email palsu pencurian data",
"Update sistem",
"Backup data",
"Install antivirus"
],
answer:0
},



{
question:"Password yang baik memiliki?",
options:[
"Nama sendiri",
"Kombinasi karakter kompleks",
"Tanggal lahir",
"Kata sederhana"
],
answer:1
},



{
question:"Malware adalah?",
options:[
"Software berbahaya",
"Hardware baru",
"Jaringan cepat",
"Aplikasi belajar"
],
answer:0
},



{
question:"Antivirus digunakan untuk?",
options:[
"Mendeteksi malware",
"Membuat virus",
"Menghapus internet",
"Mengganti hardware"
],
answer:0
},



{
question:"Ethical Hacker bekerja dengan?",
options:[
"Izin resmi",
"Merusak sistem",
"Mencuri data",
"Membuat malware"
],
answer:0
},



{
question:"Backup data berguna untuk?",
options:[
"Pemulihan data",
"Menghapus sistem",
"Memperlambat komputer",
"Membuat virus"
],
answer:0
},



{
question:"Digital Forensics mempelajari?",
options:[
"Bukti digital",
"Game online",
"Desain grafis",
"Hardware saja"
],
answer:0
},



{
question:"Serangan DDoS bertujuan?",
options:[
"Membanjiri server",
"Membuat backup",
"Enkripsi data",
"Memperbaiki jaringan"
],
answer:0
},



{
question:"Authentication digunakan untuk?",
options:[
"Verifikasi identitas",
"Menghapus akun",
"Membuat virus",
"Mengubah hardware"
],
answer:0
},



{
question:"Two Factor Authentication meningkatkan?",
options:[
"Keamanan login",
"Kecepatan internet",
"Ukuran file",
"Kapasitas RAM"
],
answer:0
},



{
question:"Network Security melindungi?",
options:[
"Infrastruktur jaringan",
"Kamera saja",
"Keyboard",
"Printer"
],
answer:0
},



{
question:"Social Engineering menyerang?",
options:[
"Manusia/pengguna",
"Router saja",
"Kabel",
"Monitor"
],
answer:0
},



{
question:"Zero Day Attack adalah?",
options:[
"Serangan menggunakan celah baru",
"Backup harian",
"Update biasa",
"Password kuat"
],
answer:0
}


];





/* ==========================
   LEVEL SYSTEM
========================== */


const levelData=[

{
level:1,
name:"Cyber Rookie",
xp:0
},

{
level:2,
name:"Security Student",
xp:500
},

{
level:3,
name:"Network Defender",
xp:1000
},

{
level:4,
name:"Ethical Hacker",
xp:2000
},

{
level:5,
name:"Cyber Specialist",
xp:3500
},

{
level:6,
name:"Cyber Expert",
xp:5000
},

{
level:7,
name:"Cyber Master",
xp:7500
}

];





/* ==========================
   BADGE SYSTEM
========================== */


const badgeData=[

{
name:"First Login",
xp:10
},

{
name:"Material Hunter",
xp:200
},

{
name:"Quiz Master",
xp:500
},

{
name:"Network Guardian",
xp:1000
},

{
name:"Cyber Expert",
xp:3000
}

];