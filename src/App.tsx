import { useEffect, useMemo, useState } from 'react';
import { Atom, BookOpen, FlaskConical, Gamepad2, ClipboardCheck, Trophy, GraduationCap, LayoutDashboard, LogOut, Menu, X, Search, Play, CheckCircle2, ChevronRight, Sparkles, Users, Settings, Plus, Download, Award, Lightbulb, Microscope, Calculator, Wrench } from 'lucide-react';
import './App.css';

type Role = 'Murid' | 'Guru' | 'Admin';
type Tab = 'dashboard' | 'materi' | 'lab' | 'game' | 'kuis' | 'nilai' | 'sertifikat' | 'kelola';
type Lesson = { id:string; title:string; subject:string; level:string; summary:string; content:string; duration:string; videoId?:string; };
type Quiz = { id:string; question:string; options:string[]; answer:number; explanation:string; topic:string; };
const initialLessons:Lesson[] = [
 {id:'e1',title:'My Experience: Recount Text',subject:'Reading & Writing',level:'Unit 1',summary:'Menceritakan pengalaman masa lalu secara runtut.',content:'A recount text retells events or experiences that happened in the past. Its social function is to inform or entertain readers by sharing what happened.\n\nGENERIC STRUCTURE\n1. Orientation: introduces the people, place, and time.\n2. Events: describes activities in chronological order.\n3. Reorientation: gives a closing statement, feeling, or personal comment.\n\nLANGUAGE FEATURES\n• Simple past tense: visited, went, played, saw.\n• Action verbs: walked, watched, helped, bought.\n• Time connectives: yesterday, last week, first, next, after that, finally.\n• Specific participants: I, my family, my classmates.\n\nMODEL TEXT: My School Trip\nLast Friday, my classmates and I visited a local museum. We went there by bus with our teachers. First, we listened to the guide. Then, we observed historical objects and took notes. After that, we worked in groups to complete a worksheet. We felt excited because we learned many new things. It was an unforgettable trip.\n\nSTEM CONNECTION\nAfter a simple classroom experiment, write a recount: explain when and where you did it, list the steps you carried out, record the observations, and share what you learned.\n\nTRY IT: Identify the orientation, underline five past verbs, and arrange the events in order.',duration:'25 menit',videoId:'AIVURLaOwXw'},
 {id:'e2',title:'Narrative Text: A Wonderful Story',subject:'Reading',level:'Unit 2',summary:'Memahami cerita, tokoh, konflik, dan pesan moral.',content:'A narrative text tells an imaginative story. Its social function is to entertain readers and sometimes teach a lesson.\n\nGENERIC STRUCTURE\n1. Orientation: introduces characters, setting, and time.\n2. Complication: presents a problem or conflict.\n3. Resolution: explains how the problem is solved.\n4. Coda (optional): states the moral lesson.\n\nLANGUAGE FEATURES\n• Simple past tense: lived, found, decided.\n• Action verbs: ran, opened, helped.\n• Saying verbs: said, asked, replied.\n• Time connectives: once upon a time, one day, suddenly, finally.\n\nSHORT EXAMPLE: The Helpful Deer\nOne day, a deer heard a small bird asking for help. The bird was trapped near a branch. The deer carefully moved the branch, and the bird flew away. The bird thanked the deer. They became friends. The story teaches us to help others.\n\nSTEM CONNECTION\nDesign a different solution for the character. Draw your idea, explain how it works, and present it using simple English.\n\nTRY IT: Identify the setting, the problem, the solution, and the moral value.',duration:'25 menit',videoId:'0NESGqweSwI'},
 {id:'e3',title:'Descriptive Text: People and Places',subject:'Reading & Writing',level:'Unit 3',summary:'Mendeskripsikan orang, hewan, dan tempat.',content:'A descriptive text describes a particular person, animal, place, or thing in detail. Its social function is to help readers imagine the subject.\n\nGENERIC STRUCTURE\n1. Identification: introduces the specific subject.\n2. Description: explains its appearance, qualities, parts, or functions.\n\nLANGUAGE FEATURES\n• Simple present tense: is, has, lives, looks.\n• Adjectives: clean, spacious, friendly, bright.\n• Specific nouns: the school library, my bicycle, Mount Bromo.\n\nMODEL TEXT: Our Science Corner\nOur science corner is a small but interesting place in our classroom. It has a display table, plant pots, and simple learning tools. The area is bright and tidy. Students use it to observe plants and discuss their findings.\n\nSTEM CONNECTION\nDescribe a simple model you designed. Explain its shape, materials, parts, and function.\n\nTRY IT: Find five adjectives and three simple-present verbs in the model text.',duration:'20 menit'},
 {id:'e4',title:'Procedure Text: How to Make Something',subject:'Reading & Writing',level:'Unit 4',summary:'Menjelaskan langkah-langkah melakukan atau membuat sesuatu.',content:'A procedure text explains how to do or make something through clear instructions.\n\nGENERIC STRUCTURE\n1. Goal: tells what we will make or do.\n2. Materials: lists tools and ingredients, when needed.\n3. Steps: gives instructions in the correct order.\n\nLANGUAGE FEATURES\n• Imperative verbs: prepare, cut, mix, pour, place.\n• Sequence words: first, next, then, after that, finally.\n• Adverbs: slowly, carefully, gently.\n\nMODEL: How to Plant a Seed\nMaterials: a small pot, soil, a seed, and water.\nSteps: First, fill the pot with soil. Next, make a small hole. Then, put the seed into the hole and cover it with soil. Finally, water it gently and place the pot in a bright area.\n\nSTEM CONNECTION\nWrite instructions for building a simple model. Make sure every step is clear, safe, and in the correct order.\n\nTRY IT: Highlight the goal, materials, and imperative verbs.',duration:'20 menit'},
 {id:'e5',title:'Simple Past Tense',subject:'Grammar',level:'Unit 5',summary:'Menggunakan kata kerja bentuk lampau untuk pengalaman.',content:'The simple past tense describes actions that started and finished in the past.\n\nPOSITIVE: Subject + Verb 2 + Object. Example: We tested the paper bridge yesterday.\nNEGATIVE: Subject + did not + Verb 1. Example: We did not use glue.\nQUESTION: Did + subject + Verb 1? Example: Did you record the results?\n\nREGULAR VERBS: test-tested, observe-observed, measure-measured, play-played.\nIRREGULAR VERBS: go-went, see-saw, make-made, build-built, write-wrote, take-took.\n\nREMEMBER: After did or did not, use Verb 1, not Verb 2.\n\nSTEM EXAMPLES: We measured the model. They built a tower. She wrote the results.\n\nTRY IT: Change these verbs into past form: design, make, go, measure, write.',duration:'20 menit'},
 {id:'e6',title:'Asking and Giving Opinions',subject:'Speaking',level:'Unit 6',summary:'Meminta dan menyampaikan pendapat dengan santun.',content:'Use these expressions to ask for and give opinions politely.\n\nASKING: What do you think about this design? What is your opinion? Do you agree with this idea?\nGIVING: I think ... In my opinion ... I believe ... From my point of view ...\nAGREEING: I agree with you. That is a good point.\nDISAGREEING POLITELY: I see your point, but ... I am not sure I agree because ...\n\nMODEL DIALOGUE\nA: What do you think about our water-filter design?\nB: I think it is useful because it has three layers.\nA: I agree. We should test it and record the results.\nB: That is a good idea.\n\nSTEM CONNECTION\nWork in a team. Present a problem, explain your design, listen to feedback, and improve your idea.\n\nTRY IT: Record a 30-second presentation using at least two opinion expressions.',duration:'15 menit'}
];
const initialQuizzes:Quiz[] = [
 {id:'q1',topic:'Recount Text',question:'What is the main purpose of a recount text?',options:['To describe how to make something','To retell past experiences or events','To persuade readers to agree','To explain a scientific formula'],answer:1,explanation:'A recount text retells experiences or events that happened in the past.'},
 {id:'q2',topic:'Recount Structure',question:'Which part introduces who, where, and when?',options:['Orientation','Events','Reorientation','Complication'],answer:0,explanation:'Orientation introduces the participants, place, and time.'},
 {id:'q3',topic:'Simple Past Tense',question:'Choose the correct sentence.',options:['We build a model yesterday.','We built a model yesterday.','We building a model yesterday.','We builds a model yesterday.'],answer:1,explanation:'Built is the past form (Verb 2) of build.'},
 {id:'q4',topic:'Narrative Text',question:'What is the complication in a narrative text?',options:['The list of materials','The story title','The problem faced by the characters','The writer’s address'],answer:2,explanation:'Complication presents the problem or conflict in the story.'},
 {id:'q5',topic:'Descriptive Text',question:'Which sentence uses an adjective to describe a place?',options:['The students measured the table.','The library is clean and spacious.','We visited the library yesterday.','Please open the door.'],answer:1,explanation:'Clean and spacious are adjectives describing the library.'},
 {id:'q6',topic:'Procedure Text',question:'Which word is an imperative verb?',options:['Beautiful','Carefully','Pour','Yesterday'],answer:2,explanation:'Pour is an imperative verb used to give an instruction.'},
 {id:'q7',topic:'STEM Vocabulary',question:'What does “measure” mean?',options:['Mengukur','Menggambar','Menceritakan','Menyimpulkan'],answer:0,explanation:'Measure means mengukur. Example: We measured the length of the bridge.'},
 {id:'q8',topic:'Time Connectives',question:'Which phrase signals the final step in a procedure?',options:['At first','Meanwhile','Finally','Last year'],answer:2,explanation:'Finally is used to introduce the last step.'},
 {id:'q9',topic:'Giving Opinions',question:'Which expression gives an opinion?',options:['What time is it?','In my opinion, this design is effective.','Close the window.','Where did you go?'],answer:1,explanation:'In my opinion is an expression for giving an opinion.'},
 {id:'q10',topic:'STEM Reading',question:'A group tests two paper-bridge designs and records the number of coins each can hold. What are they doing?',options:['Collecting and comparing data','Writing a fictional story','Describing a person','Giving directions'],answer:0,explanation:'Testing and recording results is data collection and comparison, a Mathematics connection in STEM.'}
];
const activities = [
 {id:'recount',title:'STEM Experiment Recount',category:'Science + Writing',time:'25 menit',level:'Mudah',desc:'Lakukan pengamatan sederhana, lalu ceritakan proses dan hasilnya dalam recount text.',materials:['Dua jenis kertas dengan bentuk berbeda','Buku sebagai penyangga','Koin atau benda kecil sebagai beban','Lembar pengamatan'],steps:['Prediksi bentuk kertas yang mampu menahan beban lebih banyak.','Uji kertas datar dan kertas yang dilipat dengan beban kecil secara bertahap.','Catat hasil pengamatan dalam tabel sederhana.','Tuliskan pengalaman percobaan dalam tiga bagian: orientation, events, dan reorientation.','Gunakan simple past tense dan time connectives seperti first, next, then, finally.'],concept:'Menggabungkan Science (mengamati), Engineering (menguji rancangan), Mathematics (mencatat dan membandingkan data), serta English (menulis recount text tentang pengalaman eksperimen).'},
 {id:'story',title:'Eco-Engineer Story Challenge',category:'Engineering + Reading',time:'25 menit',level:'Sedang',desc:'Baca cerita tentang masalah lingkungan dan temukan solusi rekayasa yang tepat.',materials:['Teks cerita pendek bertema lingkungan','Kertas catatan','Pensil warna'],steps:['Baca cerita dan identifikasi tokoh serta latarnya.','Temukan masalah lingkungan yang muncul dalam cerita.','Diskusikan solusi teknologi atau rekayasa yang dapat membantu.','Buat sketsa sederhana solusi pilihan kelompok.','Presentasikan solusi dalam 4–5 kalimat Bahasa Inggris.'],concept:'Menggabungkan literasi narrative text dengan Engineering Design Process: identify the problem, imagine, plan, create, and improve.'},
 {id:'procedure',title:'Build a Simple Water Filter Model',category:'Technology + Procedure Writing',time:'30 menit',level:'Sedang',desc:'Pelajari model penyaringan air dan tulis petunjuk pembuatannya dalam Bahasa Inggris.',materials:['Botol plastik bekas yang disiapkan guru','Kapas atau kain bersih','Pasir dan kerikil bersih','Wadah penampung'],steps:['Amati contoh model penyaring air dari guru.','Gambar urutan lapisan bahan pada model.','Susun langkah kerja menggunakan imperative verbs.','Gunakan sequence words: first, next, then, after that, finally.','Jelaskan fungsi setiap lapisan dalam presentasi singkat Bahasa Inggris.'],concept:'Menggabungkan Technology (memahami alat), Science (proses penyaringan), Engineering (menyusun model), dan English (menulis procedure text). Air hasil percobaan tidak boleh diminum.'}
];

const lessonSummaryID:Record<string,string>={
 e1:'Menceritakan kembali pengalaman atau kejadian yang terjadi pada masa lalu secara berurutan.',
 e2:'Memahami teks cerita: tokoh, latar, masalah, penyelesaian, dan pesan moral.',
 e3:'Menggambarkan orang, hewan, tempat, atau benda secara jelas dan terperinci.',
 e4:'Menjelaskan cara melakukan atau membuat sesuatu melalui langkah-langkah yang berurutan.',
 e5:'Menggunakan kata kerja bentuk lampau untuk menceritakan kejadian yang sudah selesai.',
 e6:'Meminta dan menyampaikan pendapat dengan sopan.'
};
const lessonTranslations:Record<string,string[]>={
 e1:[
 'Teks recount menceritakan kembali peristiwa atau pengalaman yang terjadi pada masa lalu. Tujuannya adalah memberi informasi atau menghibur pembaca dengan menceritakan apa yang telah terjadi.',
 'STRUKTUR UMUM',
 '1. Orientation (Pengenalan): memperkenalkan orang, tempat, dan waktu.\n2. Events (Urutan peristiwa): menjelaskan kegiatan secara kronologis.\n3. Reorientation (Penutup): memberikan kalimat penutup, perasaan, atau komentar pribadi.',
 'CIRI KEBAHASAAN',
 '• Simple past tense: kata kerja lampau, seperti visited (mengunjungi), went (pergi), played (bermain), saw (melihat).\n• Action verbs: kata kerja tindakan, seperti walked (berjalan), watched (menonton), helped (membantu), bought (membeli).\n• Time connectives: penghubung waktu, seperti yesterday (kemarin), last week (minggu lalu), first (pertama), next (selanjutnya), finally (akhirnya).\n• Specific participants: pelaku khusus, seperti I (saya), my family (keluarga saya), my classmates (teman sekelas saya).',
 'CONTOH TEKS: Kunjungan Sekolah Saya',
 'Jumat lalu, teman-teman sekelas dan saya mengunjungi museum setempat. Kami pergi ke sana dengan bus bersama guru. Pertama, kami mendengarkan pemandu. Kemudian, kami mengamati benda-benda bersejarah dan mencatat informasi. Setelah itu, kami bekerja dalam kelompok untuk menyelesaikan lembar kerja. Kami merasa senang karena mempelajari banyak hal baru. Kunjungan itu menjadi pengalaman yang tak terlupakan.',
 'HUBUNGAN DENGAN STEM',
 'Setelah melakukan percobaan sederhana di kelas, tulislah teks recount. Jelaskan kapan dan di mana percobaan dilakukan, urutkan langkah-langkahnya, catat hasil pengamatan, dan ceritakan hal yang kamu pelajari.',
 'COBA SEKARANG: Temukan bagian orientation, garis bawahi lima kata kerja lampau, dan susun peristiwa sesuai urutan.'
 ],
 e2:[
 'Teks narrative menceritakan kisah imajinatif. Tujuannya adalah menghibur pembaca dan terkadang menyampaikan pelajaran atau pesan moral.',
 'STRUKTUR UMUM',
 '1. Orientation (Pengenalan): memperkenalkan tokoh, latar tempat, dan waktu.\n2. Complication (Masalah): menyajikan masalah atau konflik.\n3. Resolution (Penyelesaian): menjelaskan bagaimana masalah diselesaikan.\n4. Coda (opsional): menyampaikan pesan moral.',
 'CIRI KEBAHASAAN',
 '• Simple past tense: kata kerja lampau, seperti lived (tinggal), found (menemukan), decided (memutuskan).\n• Action verbs: kata kerja tindakan, seperti ran (berlari), opened (membuka), helped (membantu).\n• Saying verbs: kata kerja ujaran, seperti said (berkata), asked (bertanya), replied (menjawab).\n• Time connectives: penghubung waktu, seperti once upon a time (pada zaman dahulu), one day (suatu hari), suddenly (tiba-tiba), finally (akhirnya).',
 'CONTOH SINGKAT: Rusa yang Suka Menolong',
 'Suatu hari, seekor rusa mendengar burung kecil meminta bantuan. Burung itu terjebak di dekat sebuah ranting. Rusa dengan hati-hati memindahkan ranting tersebut, lalu burung itu terbang. Burung itu berterima kasih kepada rusa. Mereka pun menjadi teman. Cerita ini mengajarkan kita untuk saling menolong.',
 'HUBUNGAN DENGAN STEM',
 'Rancang solusi lain untuk tokoh dalam cerita. Gambarkan idemu, jelaskan cara kerjanya, dan presentasikan dengan Bahasa Inggris sederhana.',
 'COBA SEKARANG: Temukan latar cerita, masalah, solusi, dan pesan moral.'
 ],
 e3:[
 'Teks descriptive menjelaskan orang, hewan, tempat, atau benda tertentu secara terperinci. Tujuannya membantu pembaca membayangkan objek yang dijelaskan.',
 'STRUKTUR UMUM',
 '1. Identification (Identifikasi): memperkenalkan objek tertentu.\n2. Description (Deskripsi): menjelaskan penampilan, sifat, bagian, atau fungsinya.',
 'CIRI KEBAHASAAN',
 '• Simple present tense: is (adalah), has (memiliki), lives (tinggal), looks (terlihat).\n• Adjectives: kata sifat, seperti clean (bersih), spacious (luas), friendly (ramah), bright (terang).\n• Specific nouns: kata benda khusus, seperti the school library (perpustakaan sekolah), my bicycle (sepeda saya), Mount Bromo (Gunung Bromo).',
 'CONTOH TEKS: Pojok Sains Kami',
 'Pojok sains kami adalah tempat kecil tetapi menarik di kelas. Tempat itu memiliki meja pajangan, pot tanaman, dan alat belajar sederhana. Areanya terang dan rapi. Murid menggunakannya untuk mengamati tanaman dan mendiskusikan hasil pengamatan.',
 'HUBUNGAN DENGAN STEM',
 'Deskripsikan model sederhana yang kamu rancang. Jelaskan bentuk, bahan, bagian-bagian, dan fungsinya.',
 'COBA SEKARANG: Temukan lima kata sifat dan tiga kata kerja simple present dalam contoh teks.'
 ],
 e4:[
 'Teks procedure menjelaskan cara melakukan atau membuat sesuatu melalui petunjuk yang jelas.',
 'STRUKTUR UMUM',
 '1. Goal (Tujuan): menjelaskan benda yang akan dibuat atau kegiatan yang akan dilakukan.\n2. Materials (Bahan): mencantumkan alat dan bahan yang diperlukan.\n3. Steps (Langkah-langkah): memberikan instruksi dalam urutan yang benar.',
 'CIRI KEBAHASAAN',
 '• Imperative verbs: kata kerja perintah, seperti prepare (siapkan), cut (potong), mix (campur), pour (tuangkan), place (letakkan).\n• Sequence words: kata urutan, seperti first (pertama), next (selanjutnya), then (kemudian), after that (setelah itu), finally (akhirnya).\n• Adverbs: kata keterangan, seperti slowly (perlahan), carefully (dengan hati-hati), gently (dengan lembut).',
 'CONTOH: Cara Menanam Benih',
 'Bahan: pot kecil, tanah, benih, dan air.\nLangkah-langkah: Pertama, isi pot dengan tanah. Selanjutnya, buat lubang kecil. Kemudian, masukkan benih ke dalam lubang dan tutup dengan tanah. Terakhir, siram perlahan dan letakkan pot di tempat yang terang.',
 'HUBUNGAN DENGAN STEM',
 'Tulislah petunjuk untuk membuat sebuah model sederhana. Pastikan setiap langkah jelas, aman, dan berurutan.',
 'COBA SEKARANG: Tandai bagian tujuan, bahan, dan kata kerja perintah.'
 ],
 e5:[
 'Simple past tense digunakan untuk menjelaskan tindakan yang dimulai dan selesai pada masa lalu.',
 'KALIMAT POSITIF: Subjek + Kata Kerja Bentuk 2 + Objek. Contoh: Kami menguji jembatan kertas kemarin.\nKALIMAT NEGATIF: Subjek + did not + Kata Kerja Bentuk 1. Contoh: Kami tidak menggunakan lem.\nKALIMAT TANYA: Did + subjek + Kata Kerja Bentuk 1? Contoh: Apakah kamu mencatat hasilnya?',
 'KATA KERJA BERATURAN: test-tested (menguji), observe-observed (mengamati), measure-measured (mengukur), play-played (bermain).\nKATA KERJA TIDAK BERATURAN: go-went (pergi), see-saw (melihat), make-made (membuat), build-built (membangun), write-wrote (menulis), take-took (mengambil).',
 'INGAT: Setelah did atau did not, gunakan Kata Kerja Bentuk 1, bukan Bentuk 2.',
 'CONTOH STEM: Kami mengukur model. Mereka membangun menara. Dia menulis hasilnya.',
 'COBA SEKARANG: Ubahlah kata kerja berikut ke bentuk lampau: design (merancang), make (membuat), go (pergi), measure (mengukur), write (menulis).'
 ],
 e6:[
 'Gunakan ungkapan berikut untuk meminta dan menyampaikan pendapat dengan sopan.',
 'MEMINTA PENDAPAT: What do you think about this design? (Bagaimana pendapatmu tentang rancangan ini?) What is your opinion? (Apa pendapatmu?) Do you agree with this idea? (Apakah kamu setuju dengan ide ini?)',
 'MENYAMPAIKAN PENDAPAT: I think ... (Menurut saya ...) In my opinion ... (Menurut pendapat saya ...) I believe ... (Saya percaya ...) From my point of view ... (Dari sudut pandang saya ...)',
 'MENYETUJUI: I agree with you. (Saya setuju denganmu.) That is a good point. (Itu pendapat yang bagus.)',
 'TIDAK SETUJU DENGAN SOPAN: I see your point, but ... (Saya memahami pendapatmu, tetapi ...) I am not sure I agree because ... (Saya belum yakin setuju karena ...)',
 'CONTOH DIALOG',
 'A: Bagaimana pendapatmu tentang rancangan penyaring air kita?\nB: Menurut saya alat ini berguna karena memiliki tiga lapisan.\nA: Saya setuju. Kita sebaiknya mengujinya dan mencatat hasilnya.\nB: Itu ide yang bagus.',
 'HUBUNGAN DENGAN STEM',
 'Bekerjalah dalam tim. Sampaikan masalah, jelaskan rancanganmu, dengarkan masukan, lalu perbaiki idemu.',
 'COBA SEKARANG: Rekam presentasi selama 30 detik dengan menggunakan sedikitnya dua ungkapan untuk menyampaikan pendapat.'
 ]
};
function BilingualLesson({lesson}:{lesson:Lesson}){
 const paragraphs=lesson.content.split('\n\n');
 const translations=lessonTranslations[lesson.id]||[];
 return <div className="bilingual-lesson">{paragraphs.map((p,i)=><div className="lesson-paragraph" key={i}><p className="reading-text">{p}</p>{translations[i]&&<p className="id-translation">{translations[i]}</p>}</div>)}</div>;
}
const gameQuestionID:Record<string,string>={
 word:'Kata Bahasa Inggris manakah yang berarti “mengamati”?',
 detective:'Mia mengunjungi museum pada hari Minggu lalu. Ke mana Mia pergi?',
 grammar:'Pilih kalimat yang benar untuk menceritakan kejadian kemarin.',
 story:'Pilih kalimat pembuka yang paling tepat untuk sebuah cerita.',
 stem:'Sebuah tim menguji dua jembatan kertas dan mencatat jumlah koin yang dapat ditahan. Apa yang sedang mereka lakukan?'
};
const gameOptionID:Record<string,string[]>={
 word:['Mengamati','Menciptakan','Mengukur','Menjelaskan'],
 detective:['Kebun binatang','Museum','Perpustakaan','Pantai'],
 grammar:['Mereka pergi kemarin. (bentuk ini tidak tepat)','Mereka pergi kemarin. (went adalah bentuk lampau)','Mereka sedang pergi kemarin.','Mereka pergi kemarin. (bentuk ini tidak tepat)'],
 story:['Akhirnya, mereka pulang.','Pada zaman dahulu, hiduplah seorang petani.','Masalah itu telah diselesaikan.','Begitulah cara membuat layang-layang.'],
 stem:['Mengumpulkan dan membandingkan data','Menulis cerita dongeng','Mendeskripsikan seseorang','Memberi petunjuk arah']
};
const missionHintID:Record<string,string>={
 tree:'Temukan bibit tanaman dan bantu tanaman itu tumbuh.',
 water:'Pilih tindakan yang menjaga air tetap bersih.',
 animal:'Bantu hewan kembali ke habitat yang aman.'
};


const gameDescID:Record<string,string>={
 word:'Tangkap atau pilih kosakata yang sesuai dengan petunjuk.',
 detective:'Pecahkan petunjuk berdasarkan teks pendek.',
 grammar:'Pilih bentuk kalimat Bahasa Inggris yang benar.',
 story:'Kenali bagian-bagian dan urutan sebuah cerita.',
 stem:'Gunakan Bahasa Inggris untuk menyelesaikan tantangan sains.',
 '3d':'Jelajahi pulau 3D dan selesaikan misi lingkungan.'
};
const quizQuestionID:Record<string,string>={
 q1:'Apa tujuan utama teks recount?',
 q2:'Bagian mana yang memperkenalkan siapa, di mana, dan kapan?',
 q3:'Pilih kalimat yang benar.',
 q4:'Apa yang dimaksud complication dalam narrative text?',
 q5:'Kalimat manakah yang menggunakan kata sifat untuk menggambarkan tempat?',
 q6:'Kata manakah yang merupakan kata kerja perintah?',
 q7:'Apa arti kata “measure”?',
 q8:'Ungkapan manakah yang menunjukkan langkah terakhir dalam teks prosedur?',
 q9:'Ungkapan manakah yang digunakan untuk menyampaikan pendapat?',
 q10:'Sebuah kelompok menguji dua rancangan jembatan kertas dan mencatat jumlah koin yang dapat ditahan. Apa yang mereka lakukan?'
};
const quizOptionID:Record<string,string[]>={
 q1:['Menjelaskan cara membuat sesuatu','Menceritakan kembali pengalaman atau kejadian masa lalu','Membujuk pembaca agar setuju','Menjelaskan rumus ilmiah'],
 q2:['Pengenalan','Urutan peristiwa','Penutup','Masalah'],
 q3:['Kami membangun model kemarin. (tidak tepat)','Kami membangun model kemarin. (built = bentuk lampau)','Kami sedang membangun model kemarin.','Kami membangun model kemarin. (tidak tepat)'],
 q4:['Daftar bahan','Judul cerita','Masalah yang dihadapi tokoh','Alamat penulis'],
 q5:['Murid mengukur meja.','Perpustakaan itu bersih dan luas.','Kami mengunjungi perpustakaan kemarin.','Tolong buka pintu.'],
 q6:['Indah','Dengan hati-hati','Tuangkan','Kemarin'],
 q7:['Mengukur','Menggambar','Menceritakan','Menyimpulkan'],
 q8:['Pada awalnya','Sementara itu','Akhirnya','Tahun lalu'],
 q9:['Jam berapa sekarang?','Menurut pendapat saya, rancangan ini efektif.','Tutup jendela.','Ke mana kamu pergi?'],
 q10:['Mengumpulkan dan membandingkan data','Menulis cerita fiksi','Mendeskripsikan seseorang','Memberi petunjuk arah']
};
const quizExplanationID:Record<string,string>={
 q1:'Teks recount menceritakan kembali pengalaman atau peristiwa yang terjadi pada masa lalu.',
 q2:'Orientation memperkenalkan pelaku, tempat, dan waktu.',
 q3:'Built adalah bentuk lampau (Verb 2) dari build.',
 q4:'Complication menyajikan masalah atau konflik dalam cerita.',
 q5:'Clean (bersih) dan spacious (luas) adalah kata sifat yang menggambarkan perpustakaan.',
 q6:'Pour berarti tuangkan. Kata ini digunakan untuk memberi instruksi.',
 q7:'Measure berarti mengukur. Contoh: We measured the length of the bridge (Kami mengukur panjang jembatan).',
 q8:'Finally digunakan untuk memperkenalkan langkah terakhir.',
 q9:'In my opinion berarti menurut pendapat saya. Ungkapan ini digunakan untuk menyampaikan pendapat.',
 q10:'Menguji dan mencatat hasil merupakan kegiatan mengumpulkan serta membandingkan data, yang berkaitan dengan Matematika dalam STEM.'
};
const actionID:Record<string,string>={Plant:'Menanam',Clean:'Membersihkan',Protect:'Melindungi'};

const readStore=<T,>(key:string,fallback:T):T=>{try{const v=localStorage.getItem(key);return v?JSON.parse(v) as T:fallback;}catch{return fallback;}};
function App(){
 const [user,setUser]=useState<{name:string;role:Role}|null>(()=>readStore('stem-user',null));
 const [tab,setTab]=useState<Tab>(()=>new URLSearchParams(window.location.search).get('tab')==='game'?'game':'dashboard');
 const [mobile,setMobile]=useState(false);
 const [lessons,setLessons]=useState<Lesson[]>(()=>readStore('stem-lessons-v2',initialLessons));
 const [quizzes,setQuizzes]=useState<Quiz[]>(()=>readStore('stem-quizzes-v2',initialQuizzes));
 const [done,setDone]=useState<string[]>(()=>readStore('stem-done',[]));
 const [scores,setScores]=useState<number[]>(()=>readStore('stem-scores',[]));
 const [query,setQuery]=useState('');
 const [selectedLesson,setSelectedLesson]=useState<Lesson|null>(null);
 const [selectedActivity,setSelectedActivity]=useState<typeof activities[number]|null>(null);
 const [step,setStep]=useState(0);
 const [checked,setChecked]=useState<number[]>([]);
 const [quizAnswers,setQuizAnswers]=useState<Record<string,number>>({});
 const [quizSubmitted,setQuizSubmitted]=useState(false);
 const [quizIndex,setQuizIndex]=useState(0);
 const [quizShowFeedback,setQuizShowFeedback]=useState(false);
 const [lessonTitle,setLessonTitle]=useState('');
 const [lessonSubject,setLessonSubject]=useState('Sains');
 const [lessonText,setLessonText]=useState('');
 const [notice,setNotice]=useState('');
 useEffect(()=>{localStorage.setItem('stem-user',JSON.stringify(user));},[user]);
 useEffect(()=>{localStorage.setItem('stem-lessons-v2',JSON.stringify(lessons));},[lessons]);
 useEffect(()=>{localStorage.setItem('stem-quizzes-v2',JSON.stringify(quizzes));},[quizzes]);
 useEffect(()=>{localStorage.setItem('stem-done',JSON.stringify(done));},[done]);
 useEffect(()=>{localStorage.setItem('stem-scores',JSON.stringify(scores));},[scores]);
 const average=useMemo(()=>scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0,[scores]);
 const nav:{id:Tab;label:string;icon:any;roles:Role[]}[]=[
  {id:'dashboard',label:'Dashboard',icon:LayoutDashboard,roles:['Murid','Guru','Admin']},
  {id:'materi',label:'Materi',icon:BookOpen,roles:['Murid','Guru','Admin']},
  {id:'lab',label:'Laboratorium',icon:FlaskConical,roles:['Murid','Guru','Admin']},
  {id:'game',label:'Game STEM',icon:Gamepad2,roles:['Murid','Guru','Admin']},
  {id:'kuis',label:'Kuis & Evaluasi',icon:ClipboardCheck,roles:['Murid','Guru','Admin']},
  {id:'nilai',label:'Hasil Belajar',icon:Trophy,roles:['Murid','Guru','Admin']},
  {id:'sertifikat',label:'Sertifikat',icon:Award,roles:['Murid','Guru','Admin']},
  {id:'kelola',label:'Kelola Konten',icon:Settings,roles:['Guru','Admin']}
 ];
 const go=(t:Tab)=>{setTab(t);setMobile(false);setSelectedLesson(null);setSelectedActivity(null);setNotice('');};
 const completeActivity=()=>{if(selectedActivity&&!done.includes(selectedActivity.id))setDone(v=>[...v,selectedActivity.id]);setStep(99);};
 const submitQuiz=()=>{const score=Math.round(quizzes.filter(q=>quizAnswers[q.id]===q.answer).length/Math.max(quizzes.length,1)*100);setScores(v=>[...v,score]);setQuizSubmitted(true);};
 const chooseQuizAnswer=(index:number)=>{const q=quizzes[quizIndex];if(!q)return;setQuizAnswers(v=>({...v,[q.id]:index}));setQuizShowFeedback(true);};
 const nextQuiz=()=>{if(quizIndex<quizzes.length-1){setQuizIndex(v=>v+1);setQuizShowFeedback(false);}else submitQuiz();};
 const addLesson=()=>{if(!lessonTitle.trim()||!lessonText.trim()){setNotice('Judul dan isi materi wajib diisi.');return;}setLessons(v=>[{id:'custom-'+Date.now(),title:lessonTitle,subject:lessonSubject,level:'Materi guru',summary:lessonText.slice(0,110),content:lessonText,duration:'Sesuai kebutuhan'},...v]);setLessonTitle('');setLessonText('');setNotice('Materi berhasil ditambahkan pada perangkat ini.');};
 const exportCertificate=()=>{const w=window.open('','_blank');if(!w)return;w.document.write('<html><head><title>Sertifikat Ruang STEM English</title><style>body{font-family:Arial;text-align:center;padding:70px;color:#18394a;border:12px double #2c9b89;margin:20px}h1{font-size:38px;color:#168b7d}p{font-size:18px;line-height:1.7}.name{font-size:30px;font-weight:bold;margin:35px}</style></head><body><p>RUANG STEM • SERTIFIKAT PENCAPAIAN</p><h1>SERTIFIKAT</h1><p>Diberikan kepada</p><div class="name">'+(user?.name||'Murid')+'</div><p>Telah menyelesaikan '+done.length+' aktivitas pembelajaran Bahasa Inggris kelas VIII.</p><p>Ruang STEM English</p></body></html>');w.document.close();w.print();};
 if(!user)return <div className="login-screen"><div className="login-card"><div className="brand-mark"><Atom size={30}/></div><span className="eyebrow">SCIENCE • TECHNOLOGY • ENGINEERING • MATHEMATICS</span><h1>Selamat datang di<br/><em>Ruang STEM English</em></h1><p>Belajar Bahasa Inggris kelas VIII dengan pendekatan STEM: membaca, menulis, berdiskusi, merancang, menguji, dan mempresentasikan solusi.</p><label>Nama pengguna</label><input id="user-name" placeholder="Masukkan nama" defaultValue="Murid Ruang STEM English"/><label>Masuk sebagai</label><div className="role-choices">{(['Murid','Guru','Admin'] as Role[]).map(r=><button key={r} onClick={()=>{const n=(document.getElementById('user-name') as HTMLInputElement)?.value.trim()||'Pengguna';setUser({name:n,role:r});}}><GraduationCap size={18}/>{r}<ChevronRight size={16}/></button>)}</div><small>Mode demo: pilihan peran belum memakai autentikasi akun/server.</small></div></div>;
 const progress=Math.round(done.length/activities.length*100);
 return <div className="workspace">
  <aside className={mobile?'sidebar show':'sidebar'}><div className="side-brand"><span className="brand-mark"><Atom/></span><div><b>Ruang STEM English</b><small>English for Grade 8</small></div><button className="close-menu" onClick={()=>setMobile(false)}><X/></button></div><div className="profile-chip"><div className="avatar">{user.name.slice(0,1).toUpperCase()}</div><div><b>{user.name}</b><small>{user.role}</small></div></div><nav>{nav.filter(n=>n.roles.includes(user.role)).map(n=><button key={n.id} className={tab===n.id?'side-link active':'side-link'} onClick={()=>go(n.id)}><n.icon size={18}/>{n.label}</button>)}</nav><div className="side-bottom"><small>STEM-BASED ENGLISH • GRADE VIII</small><button className="side-link" onClick={()=>setUser(null)}><LogOut size={18}/>Keluar</button></div></aside>
  {mobile&&<button className="scrim" onClick={()=>setMobile(false)} aria-label="Tutup menu"/>}
  <main className="main-area"><header className="app-header"><button className="mobile-toggle" onClick={()=>setMobile(true)}><Menu/></button><div><span className="eyebrow">ENGLISH THROUGH STEM</span><h2>{nav.find(n=>n.id===tab)?.label||'Ruang STEM English'}</h2></div><div className="header-user"><span className="status-dot"/> {user.name}<button onClick={()=>setUser(null)} title="Keluar"><LogOut size={17}/></button></div></header>
  {tab==='dashboard'&&<section className="page-content"><div className="welcome-banner"><div><span className="eyebrow light">WELCOME, {user.role.toUpperCase()}!</span><h1>Explore, Create, and Communicate in English!</h1><p>Gunakan Bahasa Inggris untuk memahami sains, mengeksplorasi teknologi, merancang solusi, dan menyampaikan ide.</p><button className="btn-white" onClick={()=>go('materi')}>Mulai belajar <ChevronRight size={17}/></button></div><div className="welcome-art"><div className="stem-3d-cube"><span>SCIENCE</span><span>TECH</span><span>ENGINEERING</span><span>MATH</span></div><Sparkles size={26}/></div></div><div className="stat-grid"><div className="stat-card"><BookOpen/><b>{lessons.length}</b><span>Materi tersedia</span></div><div className="stat-card"><CheckCircle2/><b>{done.length}/{activities.length}</b><span>Aktivitas selesai</span></div><div className="stat-card"><Trophy/><b>{average}</b><span>Rata-rata nilai</span></div><div className="stat-card"><Award/><b>{progress}%</b><span>Progres praktik</span></div></div><div className="section-head"><div><span className="eyebrow">MULAI DARI SINI</span><h3>Jelajahi Ruang STEM English</h3></div></div><div className="quick-grid">{[{t:'STEM English Materials',d:'Baca konsep dan pengetahuan dasar.',i:BookOpen,k:'materi' as Tab},{t:'Laboratorium virtual',d:'Lakukan praktik dan eksperimen.',i:FlaskConical,k:'lab' as Tab},{t:'Game edukasi',d:'Selesaikan misi dan tantangan.',i:Gamepad2,k:'game' as Tab},{t:'Kuis dan evaluasi',d:'Uji pemahamanmu.',i:ClipboardCheck,k:'kuis' as Tab}].map(x=><button className="quick-card" key={x.k} onClick={()=>go(x.k)}><x.i/><b>{x.t}</b><span>{x.d}</span><ChevronRight/></button>)}</div></section>}
  {tab==='materi'&&<section className="page-content"><div className="page-title"><div><span className="eyebrow">ENGLISH MATERIALS</span><h1>STEM English Materials</h1><p>Pelajari konsep Bahasa Inggris melalui konteks sains, teknologi, rekayasa, dan matematika.</p></div><div className="searchbox"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari materi..."/></div></div>{selectedLesson?<article className="reading-card"><button className="back-text" onClick={()=>setSelectedLesson(null)}>← Kembali ke daftar materi</button><span className="eyebrow">{selectedLesson.subject} • {selectedLesson.duration}</span><h1>{selectedLesson.title}</h1><BilingualLesson lesson={selectedLesson}/><div className="lesson-3d-wrap"><div className="lesson-3d-card"><div className="mini-cube"><span>STEM</span><span>ENGLISH</span><span>CREATE</span><span>EXPLORE</span></div></div><div><span className="eyebrow">EXPLORE IN 3D</span><h3>English meets STEM</h3><p>Observe • Explore • Explain • Present</p><small>Putar tampilan dengan menggerakkan kursor atau sentuh kartu.</small></div></div>{selectedLesson.videoId&&<div className="video-section"><span className="eyebrow">VIDEO PEMBELAJARAN</span><h3>Watch and learn</h3><div className="video-frame"><iframe src={'https://www.youtube-nocookie.com/embed/'+selectedLesson.videoId} title={'Video pembelajaran '+selectedLesson.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div><small>Video dari YouTube. Gunakan tombol layar penuh untuk melihat lebih jelas.</small></div>}<div className="tip"><Lightbulb/> Catat satu hal baru yang kamu pelajari dan satu pertanyaan yang masih ingin kamu ketahui.</div><button className="btn-primary" onClick={()=>{if(!done.includes('lesson-'+selectedLesson.id))setDone(v=>[...v,'lesson-'+selectedLesson.id]);setSelectedLesson(null);}}>Tandai sudah dipelajari <CheckCircle2/></button></article>:<div className="lesson-grid">{lessons.filter(l=>(l.title+' '+l.subject+' '+l.summary).toLowerCase().includes(query.toLowerCase())).map(l=><article className="content-card" key={l.id}><div className="card-icon"><BookOpen/></div><span className="eyebrow">{l.subject} • {l.level}</span><h3>{l.title}</h3><p>{l.summary}</p><p className="id-translation">{lessonSummaryID[l.id]||'Pelajari materi ini secara bertahap.'}</p><small>{l.duration}</small><button className="card-action" onClick={()=>setSelectedLesson(l)}>Baca materi <ChevronRight/></button></article>)}</div>}</section>}
  {tab==='lab'&&<section className="page-content"><div className="page-title"><div><span className="eyebrow">ENGLISH PRACTICE</span><h1>Practice Activities</h1><p>Lakukan tantangan STEM, lalu komunikasikan proses dan hasilnya dalam Bahasa Inggris.</p></div></div>{selectedActivity?<article className="reading-card"><button className="back-text" onClick={()=>{setSelectedActivity(null);setStep(0);setChecked([]);}}>← Kembali ke laboratorium</button><span className="eyebrow">{selectedActivity.category} • {selectedActivity.time}</span><h1>{selectedActivity.title}</h1><p>{selectedActivity.desc}</p>{step===0&&<><h3>Alat dan bahan</h3>{selectedActivity.materials.map(m=><p className="material-line"><CheckCircle2/>{m}</p>)}<button className="btn-primary" onClick={()=>setStep(1)}>Mulai langkah kerja <ChevronRight/></button></>}{step===1&&<><h3>Langkah percobaan</h3>{selectedActivity.steps.map((s,i)=><button className={checked.includes(i)?'check-step done':'check-step'} onClick={()=>setChecked(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])}><span>{checked.includes(i)?<CheckCircle2/>:i+1}</span>{s}</button>)}<p>{checked.length} dari {selectedActivity.steps.length} langkah selesai</p><button className="btn-primary" disabled={checked.length!==selectedActivity.steps.length} onClick={()=>setStep(2)}>Lihat konsep STEM <ChevronRight/></button></>}{step===2&&<><div className="tip"><Microscope/><div><b>Konsep yang dipelajari</b><p>{selectedActivity.concept}</p></div></div><h3>Refleksi</h3><p>Apa yang kamu amati? Apakah hasil sesuai dugaan awal? Tuliskan data dan diskusikan dengan guru.</p><button className="btn-primary" onClick={completeActivity}>Selesaikan aktivitas <Trophy/></button></>}{step===99&&<div className="success-panel"><Trophy size={48}/><h2>Aktivitas selesai!</h2><p>Teruslah mencoba, mengamati, dan memperbaiki rancanganmu.</p><button className="btn-primary" onClick={()=>{setSelectedActivity(null);setStep(0);setChecked([]);}}>Pilih aktivitas lain</button></div>}</article>:<div className="activity-grid">{activities.map(a=><article className="content-card activity-tile" key={a.id}><div className={'activity-icon '+a.id}><FlaskConical size={30}/></div><span className="eyebrow">{a.category} • {a.level}</span><h3>{a.title}</h3><p>{a.desc}</p><small>{a.time} {done.includes(a.id)?'• Selesai':''}</small><button className="card-action" onClick={()=>{setSelectedActivity(a);setStep(0);setChecked([]);}}>Mulai praktik <ChevronRight/></button></article>)}</div>}</section>}
  {tab==='game'&&<section className="page-content"><GameHub/></section>}
  {tab==='kuis'&&<section className="page-content"><div className="page-title"><div><span className="eyebrow">INTERACTIVE STEM ENGLISH QUIZ</span><h1>English Quest</h1><p>Jawab satu per satu, dapatkan umpan balik langsung, dan lihat pembahasan setiap soal.</p></div></div><div className="quiz-progress-wrap"><div className="quiz-progress-label"><b>Level {Math.min(quizIndex+1,quizzes.length)} / {quizzes.length}</b><span>{Math.round((quizSubmitted?quizzes.length:quizIndex)/Math.max(quizzes.length,1)*100)}% completed</span></div><div className="quiz-progress"><i style={{width:((quizSubmitted?quizzes.length:quizIndex)/Math.max(quizzes.length,1)*100)+'%'}}/></div></div><div className="quiz-card">{quizSubmitted?<div className="success-panel"><Trophy size={48}/><h2>Quest completed!</h2><p>Nilai kamu: <b>{scores[scores.length-1] ?? 0}/100</b>. {scores[scores.length-1]>=80?'Excellent work!':'Keep practicing. You can try again!'}</p><div className="quiz-review">{quizzes.map((q,i)=><div className="review-row"><b>{i+1}. {q.topic}</b><span>{quizAnswers[q.id]===q.answer?'Benar':'Perlu dipelajari lagi'}</span><small>{q.explanation}</small></div>)}</div><button className="btn-primary" onClick={()=>{setQuizAnswers({});setQuizSubmitted(false);setQuizIndex(0);setQuizShowFeedback(false);}}>Play again <Trophy/></button></div>:quizzes[quizIndex]&&<><div className="quiz-top"><b>{quizzes[quizIndex].topic}</b><span>⭐ {Object.keys(quizAnswers).length} jawaban tersimpan</span></div><div className="question-block active-question"><span className="eyebrow">QUESTION {quizIndex+1}</span><h3>{quizzes[quizIndex].question}</h3><p className="id-translation">{quizQuestionID[quizzes[quizIndex].id]}</p>{quizzes[quizIndex].options.map((o,j)=><button className={quizAnswers[quizzes[quizIndex].id]===j?'answer-choice chosen':'answer-choice'} disabled={quizShowFeedback} onClick={()=>chooseQuizAnswer(j)}><span>{String.fromCharCode(65+j)}</span ><span>{o}</span><small className="id-translation">{quizOptionID[quizzes[quizIndex].id]?.[j]}</small></button>)}{quizShowFeedback&&<div className={quizAnswers[quizzes[quizIndex].id]===quizzes[quizIndex].answer?'instant-feedback correct':'instant-feedback incorrect'}><b>{quizAnswers[quizzes[quizIndex].id]===quizzes[quizIndex].answer?'Correct! Great job.':'Not quite. Learn from the explanation.'}</b><p>{quizzes[quizIndex].explanation}</p><p className="id-translation">{quizExplanationID[quizzes[quizIndex].id]}</p></div>}<div className="quiz-actions"><button className="btn-primary" disabled={!quizShowFeedback} onClick={nextQuiz}>{quizIndex===quizzes.length-1?'Finish quiz':'Next question'} <ChevronRight/></button></div></div></>}</div></section>}{tab==='nilai'&&<section className="page-content"><div className="page-title"><div><span className="eyebrow">REKAM JEJAK BELAJAR</span><h1>Hasil belajar</h1><p>Lihat perkembangan latihan dan hasil kuismu.</p></div></div><div className="stat-grid"><div className="stat-card"><Trophy/><b>{average}</b><span>Rata-rata nilai kuis</span></div><div className="stat-card"><CheckCircle2/><b>{done.length}</b><span>Aktivitas selesai</span></div><div className="stat-card"><BookOpen/><b>{done.filter(x=>x.startsWith('lesson-')).length}</b><span>Materi dipelajari</span></div></div><div className="reading-card"><h3>Riwayat nilai kuis</h3>{scores.length?scores.map((s,i)=><div className="history-row"><span>Kuis ke-{i+1}</span><b>{s}/100</b><div className="mini-track"><i style={{width:s+'%'}}/></div></div>):<p>Belum ada nilai. Kerjakan kuis untuk melihat hasilnya.</p>}</div></section>}
  {tab==='sertifikat'&&<section className="page-content"><div className="page-title"><div><span className="eyebrow">APRESIASI BELAJAR</span><h1>Sertifikat pencapaian</h1><p>Sertifikat partisipasi belajar Bahasa Inggris dapat dicetak setelah menyelesaikan aktivitas.</p></div></div><div className="certificate-preview"><Award size={58}/><span>RUANG STEM</span><h2>Sertifikat Pencapaian</h2><p>Diberikan kepada</p><h3>{user.name}</h3><p>Atas partisipasi dalam pembelajaran Bahasa Inggris berbasis STEM kelas VIII.</p><small>{done.length} aktivitas tercatat selesai</small></div><button className="btn-primary" onClick={exportCertificate}><Download/> Cetak sertifikat</button><p className="subtle-note">Sertifikat ini merupakan bukti partisipasi dari aplikasi demo, bukan sertifikat resmi sekolah.</p></section>}
  {tab==='kelola'&&(user.role==='Guru'||user.role==='Admin')&&<section className="page-content"><div className="page-title"><div><span className="eyebrow">AREA PENGELOLA</span><h1>Kelola konten belajar</h1><p>Tambahkan materi pembelajaran. Data tersimpan pada browser/perangkat ini.</p></div></div><div className="editor-card"><h3><Plus/> Tambah materi baru</h3><label>Judul materi</label><input value={lessonTitle} onChange={e=>setLessonTitle(e.target.value)} placeholder="Contoh: Energi Terbarukan"/><label>Bidang materi</label><select value={lessonSubject} onChange={e=>setLessonSubject(e.target.value)}><option>Sains</option><option>Teknologi</option><option>Rekayasa</option><option>Matematika</option><option>Pengantar STEM</option></select><label>Isi materi</label><textarea value={lessonText} onChange={e=>setLessonText(e.target.value)} rows={6} placeholder="Tuliskan tujuan, penjelasan, dan contoh materi..."/><button className="btn-primary" onClick={addLesson}>Simpan materi <Plus/></button>{notice&&<p className="notice">{notice}</p>}</div><div className="reading-card"><h3>Daftar materi ({lessons.length})</h3>{lessons.map(l=><div className="manage-row"><span><b>{l.title}</b><small>{l.subject}</small></span><button onClick={()=>setLessons(v=>v.filter(x=>x.id!==l.id))} disabled={initialLessons.some(x=>x.id===l.id)}>Hapus</button></div>)}</div></section>}
  <footer className="app-footer">Ruang STEM English • Media pembelajaran interaktif • Dikembangkan oleh Hanum</footer></main>
 </div>;
}
const gameCatalog=[
 {id:'word',title:'Word Hunter',tag:'VOCABULARY',desc:'Tangkap kosakata yang sesuai dengan petunjuk.',icon:'🔎',color:'mint',level:'Easy'},
 {id:'detective',title:'Text Detective',tag:'READING',desc:'Pecahkan petunjuk dari teks pendek.',icon:'🕵️',color:'blue',level:'Medium'},
 {id:'grammar',title:'Grammar Race',tag:'GRAMMAR',desc:'Pilih bentuk kalimat yang tepat.',icon:'⚡',color:'pink',level:'Medium'},
 {id:'story',title:'Story Builder',tag:'CREATIVE WRITING',desc:'Kenali bagian dan alur cerita.',icon:'📚',color:'gold',level:'Easy'},
 {id:'stem',title:'STEM Mission',tag:'STEM CHALLENGE',desc:'Gunakan English untuk menyelesaikan misi sains.',icon:'🧪',color:'mint',level:'Hard'},
 {id:'3d',title:'3D Eco Explorer',tag:'3D ADVENTURE',desc:'Jelajahi pulau 3D dan selesaikan misi lingkungan dalam Bahasa Inggris.',icon:'🌎',color:'blue',level:'Hard'}
];
const gameRounds=[
 {id:'word',question:'Which word means mengamati?',options:['Observe','Create','Measure','Explain'],answer:0,why:'Observe berarti mengamati.'},
 {id:'detective',question:'Mia visited the museum last Sunday. Where did Mia go?',options:['The zoo','The museum','The library','The beach'],answer:1,why:'The text says Mia visited the museum.'},
 {id:'grammar',question:'Choose the correct sentence.',options:['They go yesterday.','They went yesterday.','They going yesterday.','They goes yesterday.'],answer:1,why:'Went adalah bentuk lampau dari go.'},
 {id:'story',question:'Choose the best opening for a narrative story.',options:['Finally, they went home.','Once upon a time, there lived a farmer.','The problem was solved.','That is how to make a kite.'],answer:1,why:'Once upon a time memperkenalkan awal cerita.'},
 {id:'stem',question:'A team tests two paper bridges and records how many coins each holds. What are they doing?',options:['Collecting and comparing data','Writing a fairy tale','Describing a person','Giving directions'],answer:0,why:'Menguji dan mencatat hasil merupakan pengumpulan serta perbandingan data.'}
];
function GameHub(){
 const [selected,setSelected]=useState<string|null>(()=>new URLSearchParams(window.location.search).get('game')==='3d'?'3d':null);
 const [level,setLevel]=useState('All');
 const [answer,setAnswer]=useState<number|null>(null);
 const [checked,setChecked]=useState(false);
 const [points,setPoints]=useState<Record<string,number>>({});
 const [played,setPlayed]=useState<string[]>([]);
 const game=gameCatalog.find(g=>g.id===selected);
 const round=gameRounds.find(g=>g.id===selected);
 const finish=()=>{if(!game||!round||answer===null)return;setChecked(true);setPoints(v=>({...v,[game.id]:answer===round.answer?100:0}));setPlayed(v=>v.includes(game.id)?v:[...v,game.id]);};
 const reset=()=>{setSelected(null);setAnswer(null);setChecked(false);};
 const total=Object.values(points).reduce((a,b)=>a+b,0);
 return <><div className="page-title"><div><span className="eyebrow">ARCADE • LEARN THROUGH PLAY</span><h1>STEM Game Zone</h1><p>Pilih permainan, selesaikan tantangan Bahasa Inggris, kumpulkan poin, dan buka semua misi!</p></div><div className="game-score-pill">🏆 <b>{total}</b><small> TOTAL XP</small></div></div>
 <div className="game-hero"><div><span className="eyebrow light">YOUR NEXT ADVENTURE</span><h2>Ready, Player?</h2><p>Think smart. Play boldly. Learn English!</p><p className="id-translation">(Siap bermain? Berpikirlah cerdas, berani mencoba, dan belajar Bahasa Inggris!)</p><div className="game-hero-tags"><span>⭐ 6 Missions</span><span>🎯 Instant Feedback</span><span>🚀 Earn XP</span></div></div><div className="arcade-orbit"><div>🎮</div><i>✦</i><b>★</b></div></div>
 {selected==='3d'?<ThreeDEcoGame onBack={reset} onComplete={()=>{setPoints(v=>({...v,'3d':100}));setPlayed(v=>v.includes('3d')?v:[...v,'3d']);}}/>:selected&&game&&round?<div className="arcade-play"><button className="back-text" onClick={reset}>← Kembali ke Game Zone</button><div className="arcade-play-head"><span className={'arcade-icon '+game.color}>{game.icon}</span><div><span className="eyebrow">{game.tag} • MISSION</span><h2>{game.title}</h2></div><span className="level-chip">{game.level}</span></div><div className="arcade-question"><span className="eyebrow">CHALLENGE 01 / 01</span><h3>{round.question}</h3><p className="id-translation">{gameQuestionID[game.id]||'Pilih jawaban yang paling tepat.'}</p><div className="arcade-options">{round.options.map((option,i)=><button key={option} disabled={checked} className={answer===i?'arcade-option selected':'arcade-option'} onClick={()=>setAnswer(i)}><b>{String.fromCharCode(65+i)}</b ><span>{option}</span><small className="id-translation">{gameOptionID[game.id]?.[i]||''}</small></button>)}</div>{checked&&<div className={answer===round.answer?'instant-feedback correct':'instant-feedback incorrect'}><b>{answer===round.answer?'🎉 Excellent! +100 XP':'💡 Keep learning!'}</b><p>{round.why}</p><p className="id-translation">{gameQuestionID[game.id]||'Baca kembali pertanyaan dan pilihan jawaban.'}</p></div>}<button className="btn-primary" disabled={answer===null||checked} onClick={finish}>Check Answer <ChevronRight/></button>{checked&&<button className="btn-primary arcade-next" onClick={reset}>Back to missions</button>}</div></div>:<><div className="arcade-toolbar"><div><b>Choose your mission</b><small className="id-translation">Pilih misi permainan.</small><small>Pick a game that matches your learning goal.</small><small className="id-translation">Pilih permainan yang sesuai dengan tujuan belajarmu.</small></div><div className="arcade-filters">{['All','Easy','Medium','Hard'].map(x=><button key={x} className={level===x?'active':''} onClick={()=>setLevel(x)}>{x}</button>)}</div></div><div className="arcade-grid">{gameCatalog.filter(g=>level==='All'||g.level===level).map((g,i)=><article className="arcade-card" key={g.id}><div className={'arcade-card-art '+g.color}><span>{g.icon}</span><small>MISSION 0{i+1}</small></div><div className="arcade-card-body"><div className="arcade-card-meta"><span>{g.tag}</span><b>{g.level}</b></div><h3>{g.title}</h3><p>{g.desc}</p><p className="id-translation">{gameDescID[g.id]}</p><div className="arcade-card-foot"><span>{played.includes(g.id)?(points[g.id]===100?'🏅 100 XP':'🔁 Played'):'⭐ 100 XP reward'}</span><button onClick={()=>{setSelected(g.id);setAnswer(null);setChecked(false);}}>Play now <ChevronRight size={15}/></button></div></div></article>)}</div><div className="arcade-bottom"><span>🌟 <b>{played.length} / 6</b> missions attempted</span><div className="arcade-progress"><i style={{width:(played.length/6*100)+'%'}}/></div><span>Keep exploring!</span></div></>}</>;
}
function ThreeDEcoGame({onBack,onComplete}:{onBack:()=>void;onComplete:()=>void}){
 const missions=[{id:'tree',name:'Plant a Tree',hint:'Find the seedling and help it grow.',emoji:'🌱',answer:'Plant'},{id:'water',name:'Clean the River',hint:'Choose the action that keeps water clean.',emoji:'💧',answer:'Clean'},{id:'animal',name:'Protect Wildlife',hint:'Help the animal return to a safe habitat.',emoji:'🦋',answer:'Protect'}];
 const [done,setDone]=useState<string[]>([]); const [active,setActive]=useState<string|null>(null); const [finished,setFinished]=useState(false);
 const current=missions.find(m=>m.id===active);
 const complete=()=>{if(!active)return;const next=[...done,active];setDone(next);setActive(null);if(next.length===missions.length){setFinished(true);onComplete();}};
 return <div className="arcade-play eco3d-play"><button className="back-text" onClick={onBack}>← Kembali ke Game Zone</button><div className="eco3d-heading"><span className="eyebrow">3D ADVENTURE • ENVIRONMENT QUEST</span><h2>Eco Explorer Island</h2><p>Explore the island! Select the glowing mission objects and complete all three challenges.</p><p className="id-translation">(Jelajahi pulau! Pilih objek misi yang bercahaya dan selesaikan ketiga tantangan.)</p></div>
 <div className="eco3d-scene"><div className="eco3d-sky"><span className="eco3d-cloud cloud-a">☁️</span><span className="eco3d-cloud cloud-b">☁️</span><div className="eco3d-sun">☀️</div></div><div className="eco3d-island"><div className="eco3d-hill hill-back"></div><div className="eco3d-hill hill-front"></div><button className="eco3d-object tree-object" onClick={()=>setActive('tree')}>🌳<small>{done.includes('tree')?'✓ DONE':'01'}</small></button><button className="eco3d-object water-object" onClick={()=>setActive('water')}>💧<small>{done.includes('water')?'✓ DONE':'02'}</small></button><button className="eco3d-object animal-object" onClick={()=>setActive('animal')}>🦋<small>{done.includes('animal')?'✓ DONE':'03'}</small></button><div className="eco3d-rock">🪨</div><div className="eco3d-flower">🌼</div></div></div>
 <div className="eco3d-status"><b>Mission progress</b><small className="id-translation">Progres misi</small><span>{done.length} / 3 completed</span><div className="arcade-progress"><i style={{width:(done.length/3*100)+'%'}}/></div></div>
 {current&&!finished&&<div className="eco3d-mission"><span className="eco3d-mission-icon">{current.emoji}</span><div><span className="eyebrow">YOUR MISSION</span><small className="id-translation">Misi kamu</small><h3>{current.name}</h3><p>{current.hint}</p><small className="id-translation">{missionHintID[current.id]}</small><small>Choose the correct English action:</small><small className="id-translation">Pilih tindakan Bahasa Inggris yang tepat:</small><div className="eco3d-actions">{['Plant','Clean','Protect'].map(x=><button key={x} onClick={()=>{if(x===current.answer)complete();}}><span>{x}</span><small className="id-translation">{actionID[x]}</small></button>)}</div></div></div>}
 {finished&&<div className="success-panel"><div className="eco3d-trophy">🏆</div><h2>Island Saved!</h2><p>Excellent work! You completed all 3 eco missions.</p><p className="id-translation">(Pulau berhasil diselamatkan! Kerja bagus, kamu menyelesaikan ketiga misi lingkungan.)</p><b>+100 XP earned</b><small className="id-translation">Kamu memperoleh 100 poin pengalaman.</small><button className="btn-primary" onClick={onBack}>Back to Game Zone</button></div>}
 {!current&&!finished&&<><p className="eco3d-instruction">👆 Tap the tree, water drop, or butterfly on the 3D island to start a mission.</p><p className="id-translation">(Ketuk pohon, tetesan air, atau kupu-kupu di pulau 3D untuk memulai misi.)</p></>}</div>;
}
function GameQuestion(){const [answer,setAnswer]=useState<number|null>(null);const [show,setShow]=useState(false);const opts=['Identify the main idea of the text','Ignore the title and guess','Choose an answer without reading'];return <div className="game-choices">{opts.map((o,i)=><button className={answer===i?'chosen':''} onClick={()=>{setAnswer(i);setShow(false);}}><span>{String.fromCharCode(65+i)}</span>{o}</button>)}<button className="btn-primary" disabled={answer===null} onClick={()=>setShow(true)}>Periksa jawaban</button>{show&&<p className={answer===0?'game-feedback good':'game-feedback'}>{answer===0?'Correct! Read carefully to understand the text before answering.':'Try again. Read the text carefully and look for supporting information.'}</p>}</div>}
export default App;
