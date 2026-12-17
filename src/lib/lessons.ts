export const PACK_SIZE = 15;
export const PACK_PRICE_USD = 3;

export const LANGUAGES = [
  { code: "he", name: "Hebrew", native: "עברית", flag: "🇮🇱", rtl: true },
  { code: "ar", name: "Arabic", native: "العربية", flag: "🇸🇦", rtl: true },
  { code: "ru", name: "Russian", native: "Русский", flag: "🇷🇺", rtl: false },
  { code: "es", name: "Spanish", native: "Español", flag: "🇪🇸", rtl: false },
  { code: "fr", name: "French", native: "Français", flag: "🇫🇷", rtl: false },
  { code: "de", name: "German", native: "Deutsch", flag: "🇩🇪", rtl: false },
  { code: "pt", name: "Portuguese", native: "Português", flag: "🇧🇷", rtl: false },
  { code: "tr", name: "Turkish", native: "Türkçe", flag: "🇹🇷", rtl: false },
  { code: "zh", name: "Chinese (Mandarin)", native: "中文", flag: "🇨🇳", rtl: false },
  { code: "sw", name: "Swahili", native: "Kiswahili", flag: "🇹🇿", rtl: false },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia", flag: "🇮🇩", rtl: false },
  { code: "ur", name: "Urdu (Pakistan)", native: "اردو", flag: "🇵🇰", rtl: true },
  { code: "ja", name: "Japanese", native: "日本語", flag: "🇯🇵", rtl: false },
] as const;

export type Language = (typeof LANGUAGES)[number];
export type LanguageCode = Language["code"];

export function findLanguage(code: string | undefined): Language | undefined {
  return LANGUAGES.find((l) => l.code === code);
}

/**
 * One sentence: English, then Hebrew, Arabic, Russian, Spanish, French, German, Portuguese, Turkish,
 * Chinese, Swahili, Indonesian, Urdu, Japanese.
 */
type Row = readonly [
  string, string, string, string, string, string, string, string, string,
  string, string, string, string, string,
];

export type Sentence = { en: string; translations: Record<LanguageCode, string> };

export type Pack = {
  id: string;
  topic: string;
  description: string;
  emoji: string;
  /** Name of a color token in src/styles.css. */
  color: string;
  sentences: Sentence[];
};

function sentences(rows: readonly Row[]): Sentence[] {
  return rows.map(([en, he, ar, ru, es, fr, de, pt, tr, zh, sw, id, ur, ja]) => ({
    en,
    translations: { he, ar, ru, es, fr, de, pt, tr, zh, sw, id, ur, ja },
  }));
}

export const PACKS: Pack[] = [
  {
    id: "home",
    topic: "Home conversations",
    description: "Everyday talk with family at home",
    emoji: "🏠",
    color: "pack-coral",
    sentences: sentences([
      ["Good morning!", "בוקר טוב!", "صباح الخير!", "Доброе утро!", "¡Buenos días!", "Bonjour !", "Guten Morgen!", "Bom dia!", "Günaydın!", "早上好！", "Habari ya asubuhi!", "Selamat pagi!", "صبح بخیر!", "おはようございます！"],
      ["Did you sleep well?", "ישנת טוב?", "هل نمت جيداً؟", "Ты хорошо спал?", "¿Dormiste bien?", "Tu as bien dormi ?", "Hast du gut geschlafen?", "Você dormiu bem?", "İyi uyudun mu?", "你睡得好吗？", "Umelala vizuri?", "Apakah tidurmu nyenyak?", "کیا آپ اچھی طرح سوئے؟", "よく眠れましたか？"],
      ["Breakfast is ready.", "ארוחת הבוקר מוכנה.", "الفطور جاهز.", "Завтрак готов.", "El desayuno está listo.", "Le petit-déjeuner est prêt.", "Das Frühstück ist fertig.", "O café da manhã está pronto.", "Kahvaltı hazır.", "早餐准备好了。", "Kifungua kinywa kiko tayari.", "Sarapan sudah siap.", "ناشتہ تیار ہے۔", "朝ごはんができました。"],
      ["What would you like to eat?", "מה תרצה לאכול?", "ماذا تريد أن تأكل؟", "Что ты хочешь поесть?", "¿Qué quieres comer?", "Qu'est-ce que tu veux manger ?", "Was möchtest du essen?", "O que você quer comer?", "Ne yemek istersin?", "你想吃什么？", "Ungependa kula nini?", "Kamu mau makan apa?", "آپ کیا کھانا چاہیں گے؟", "何を食べたいですか？"],
      ["Can you help me, please?", "אתה יכול לעזור לי, בבקשה?", "هل يمكنك مساعدتي من فضلك؟", "Ты можешь мне помочь, пожалуйста?", "¿Puedes ayudarme, por favor?", "Tu peux m'aider, s'il te plaît ?", "Kannst du mir bitte helfen?", "Você pode me ajudar, por favor?", "Bana yardım eder misin, lütfen?", "请问你能帮我吗？", "Unaweza kunisaidia, tafadhali?", "Bisakah kamu membantu saya?", "کیا آپ میری مدد کر سکتے ہیں؟", "手伝ってもらえますか？"],
      ["Where are my keys?", "איפה המפתחות שלי?", "أين مفاتيحي؟", "Где мои ключи?", "¿Dónde están mis llaves?", "Où sont mes clés ?", "Wo sind meine Schlüssel?", "Onde estão as minhas chaves?", "Anahtarlarım nerede?", "我的钥匙在哪里？", "Funguo zangu ziko wapi?", "Di mana kunci saya?", "میری چابیاں کہاں ہیں؟", "私の鍵はどこですか？"],
      ["I am going to the kitchen.", "אני הולך למטבח.", "أنا ذاهب إلى المطبخ.", "Я иду на кухню.", "Voy a la cocina.", "Je vais à la cuisine.", "Ich gehe in die Küche.", "Vou para a cozinha.", "Mutfağa gidiyorum.", "我要去厨房。", "Ninaenda jikoni.", "Saya pergi ke dapur.", "میں باورچی خانے میں جا رہا ہوں۔", "台所に行きます。"],
      ["Please close the door.", "בבקשה סגור את הדלת.", "أغلق الباب من فضلك.", "Пожалуйста, закрой дверь.", "Por favor, cierra la puerta.", "Ferme la porte, s'il te plaît.", "Bitte mach die Tür zu.", "Por favor, feche a porta.", "Lütfen kapıyı kapat.", "请关门。", "Tafadhali funga mlango.", "Tolong tutup pintunya.", "براہِ کرم دروازہ بند کر دیں۔", "ドアを閉めてください。"],
      ["Dinner is at seven o'clock.", "ארוחת הערב בשעה שבע.", "العشاء في الساعة السابعة.", "Ужин в семь часов.", "La cena es a las siete.", "Le dîner est à sept heures.", "Das Abendessen ist um sieben Uhr.", "O jantar é às sete horas.", "Akşam yemeği saat yedide.", "晚饭七点开始。", "Chakula cha jioni ni saa moja usiku.", "Makan malam jam tujuh.", "رات کا کھانا سات بجے ہے۔", "夕食は七時です。"],
      ["I need to clean my room.", "אני צריך לנקות את החדר שלי.", "يجب أن أنظف غرفتي.", "Мне нужно убрать свою комнату.", "Tengo que limpiar mi habitación.", "Je dois ranger ma chambre.", "Ich muss mein Zimmer aufräumen.", "Preciso limpar o meu quarto.", "Odamı temizlemem gerekiyor.", "我需要打扫我的房间。", "Ninahitaji kusafisha chumba changu.", "Saya harus membersihkan kamar saya.", "مجھے اپنا کمرہ صاف کرنا ہے۔", "部屋を掃除しなければなりません。"],
      ["Can you turn off the light?", "אתה יכול לכבות את האור?", "هل يمكنك إطفاء الضوء؟", "Ты можешь выключить свет?", "¿Puedes apagar la luz?", "Tu peux éteindre la lumière ?", "Kannst du das Licht ausmachen?", "Você pode apagar a luz?", "Işığı kapatabilir misin?", "你能把灯关掉吗？", "Unaweza kuzima taa?", "Bisakah kamu mematikan lampu?", "کیا آپ بتی بند کر سکتے ہیں؟", "電気を消してもらえますか？"],
      ["Let's watch a movie together.", "בוא נצפה בסרט ביחד.", "هيا نشاهد فيلماً معاً.", "Давай посмотрим фильм вместе.", "Veamos una película juntos.", "Regardons un film ensemble.", "Lass uns zusammen einen Film schauen.", "Vamos assistir a um filme juntos.", "Hadi birlikte film izleyelim.", "我们一起看电影吧。", "Tutazame filamu pamoja.", "Ayo nonton film bersama.", "آئیں مل کر فلم دیکھتے ہیں۔", "一緒に映画を見ましょう。"],
      ["I am tired today.", "אני עייף היום.", "أنا متعب اليوم.", "Я сегодня устал.", "Hoy estoy cansado.", "Je suis fatigué aujourd'hui.", "Ich bin heute müde.", "Estou cansado hoje.", "Bugün yorgunum.", "我今天很累。", "Nimechoka leo.", "Saya lelah hari ini.", "میں آج تھکا ہوا ہوں۔", "今日は疲れています。"],
      ["Thank you for your help.", "תודה על העזרה.", "شكراً على مساعدتك.", "Спасибо за помощь.", "Gracias por tu ayuda.", "Merci pour ton aide.", "Danke für deine Hilfe.", "Obrigado pela sua ajuda.", "Yardımın için teşekkür ederim.", "谢谢你的帮助。", "Asante kwa msaada wako.", "Terima kasih atas bantuanmu.", "آپ کی مدد کا شکریہ۔", "手伝ってくれてありがとう。"],
      ["Good night, sleep well.", "לילה טוב, שינה ערבה.", "تصبح على خير، نوماً هنيئاً.", "Спокойной ночи, приятных снов.", "Buenas noches, que duermas bien.", "Bonne nuit, dors bien.", "Gute Nacht, schlaf gut.", "Boa noite, durma bem.", "İyi geceler, iyi uykular.", "晚安，睡个好觉。", "Usiku mwema, lala salama.", "Selamat malam, tidur yang nyenyak.", "شب بخیر، اچھی نیند سوئیں۔", "おやすみなさい、ぐっすり眠ってね。"],
    ]),
  },
  {
    id: "business",
    topic: "Business conversations",
    description: "Meetings, emails and working with people",
    emoji: "💼",
    color: "pack-sky",
    sentences: sentences([
      ["Nice to meet you.", "נעים להכיר.", "تشرفت بمعرفتك.", "Приятно познакомиться.", "Encantado de conocerte.", "Enchanté de vous rencontrer.", "Freut mich, Sie kennenzulernen.", "Prazer em conhecê-lo.", "Tanıştığımıza memnun oldum.", "很高兴认识你。", "Nafurahi kukutana nawe.", "Senang bertemu dengan Anda.", "آپ سے مل کر خوشی ہوئی۔", "はじめまして。"],
      ["What do you do for work?", "במה אתה עובד?", "ما هو عملك؟", "Кем вы работаете?", "¿A qué te dedicas?", "Que faites-vous dans la vie ?", "Was machen Sie beruflich?", "Em que você trabalha?", "Ne iş yapıyorsunuz?", "你做什么工作？", "Unafanya kazi gani?", "Apa pekerjaan Anda?", "آپ کیا کام کرتے ہیں؟", "お仕事は何をされていますか？"],
      ["I have a meeting at ten.", "יש לי פגישה בעשר.", "لدي اجتماع في الساعة العاشرة.", "У меня встреча в десять.", "Tengo una reunión a las diez.", "J'ai une réunion à dix heures.", "Ich habe um zehn Uhr ein Meeting.", "Tenho uma reunião às dez.", "Saat onda bir toplantım var.", "我十点有个会议。", "Nina mkutano saa nne asubuhi.", "Saya ada rapat jam sepuluh.", "میری دس بجے میٹنگ ہے۔", "十時に会議があります。"],
      ["Can we schedule a call?", "אפשר לקבוע שיחה?", "هل يمكننا تحديد موعد لمكالمة؟", "Мы можем назначить звонок?", "¿Podemos programar una llamada?", "Pouvons-nous planifier un appel ?", "Können wir ein Telefonat vereinbaren?", "Podemos agendar uma ligação?", "Bir görüşme ayarlayabilir miyiz?", "我们可以约个时间通话吗？", "Tunaweza kupanga muda wa kupigiana simu?", "Bisakah kita menjadwalkan panggilan?", "کیا ہم کال کا وقت طے کر سکتے ہیں؟", "電話の予定を決められますか？"],
      ["Please send me an email.", "בבקשה שלח לי אימייל.", "أرسل لي بريداً إلكترونياً من فضلك.", "Пожалуйста, отправьте мне письмо.", "Por favor, envíame un correo.", "Envoyez-moi un e-mail, s'il vous plaît.", "Bitte schicken Sie mir eine E-Mail.", "Por favor, envie-me um e-mail.", "Lütfen bana bir e-posta gönderin.", "请给我发一封电子邮件。", "Tafadhali nitumie barua pepe.", "Tolong kirimi saya email.", "براہِ کرم مجھے ای میل بھیجیں۔", "メールを送ってください。"],
      ["I will send the report today.", "אשלח את הדוח היום.", "سأرسل التقرير اليوم.", "Я отправлю отчёт сегодня.", "Enviaré el informe hoy.", "J'enverrai le rapport aujourd'hui.", "Ich schicke den Bericht heute.", "Vou enviar o relatório hoje.", "Raporu bugün göndereceğim.", "我今天会把报告发过去。", "Nitatuma ripoti leo.", "Saya akan mengirim laporannya hari ini.", "میں آج رپورٹ بھیج دوں گا۔", "今日、報告書を送ります。"],
      ["What is the deadline?", "מהו המועד האחרון?", "ما هو الموعد النهائي؟", "Какой крайний срок?", "¿Cuál es la fecha límite?", "Quelle est la date limite ?", "Wann ist die Frist?", "Qual é o prazo?", "Son tarih ne zaman?", "截止日期是什么时候？", "Tarehe ya mwisho ni lini?", "Kapan tenggat waktunya?", "آخری تاریخ کیا ہے؟", "締め切りはいつですか？"],
      ["Could you repeat that, please?", "אפשר לחזור על זה, בבקשה?", "هل يمكنك تكرار ذلك من فضلك؟", "Не могли бы вы повторить, пожалуйста?", "¿Podría repetirlo, por favor?", "Pourriez-vous répéter, s'il vous plaît ?", "Könnten Sie das bitte wiederholen?", "Poderia repetir, por favor?", "Tekrar eder misiniz, lütfen?", "请您再说一遍好吗？", "Unaweza kurudia, tafadhali?", "Bisakah Anda mengulanginya?", "کیا آپ دوبارہ کہہ سکتے ہیں؟", "もう一度言っていただけますか？"],
      ["I agree with you.", "אני מסכים איתך.", "أنا أتفق معك.", "Я с вами согласен.", "Estoy de acuerdo contigo.", "Je suis d'accord avec vous.", "Ich stimme Ihnen zu.", "Concordo com você.", "Size katılıyorum.", "我同意你的看法。", "Nakubaliana nawe.", "Saya setuju dengan Anda.", "میں آپ سے متفق ہوں۔", "あなたに賛成です。"],
      ["Let me check and get back to you.", "אבדוק ואחזור אליך.", "سأتحقق وأعود إليك.", "Я проверю и вернусь к вам.", "Déjame revisarlo y te aviso.", "Je vérifie et je reviens vers vous.", "Ich prüfe das und melde mich bei Ihnen.", "Vou verificar e retorno para você.", "Kontrol edip size döneceğim.", "我确认一下再回复你。", "Nitaangalia kisha nitakujulisha.", "Saya periksa dulu, nanti saya kabari.", "میں دیکھ کر آپ کو بتاتا ہوں۔", "確認して、また連絡します。"],
      ["How much does it cost?", "כמה זה עולה?", "كم يكلف هذا؟", "Сколько это стоит?", "¿Cuánto cuesta?", "Combien ça coûte ?", "Wie viel kostet das?", "Quanto custa?", "Ne kadar tutuyor?", "这个多少钱？", "Inagharimu kiasi gani?", "Berapa harganya?", "اس کی قیمت کتنی ہے؟", "いくらですか？"],
      ["We need more time.", "אנחנו צריכים עוד זמן.", "نحتاج إلى وقت أكثر.", "Нам нужно больше времени.", "Necesitamos más tiempo.", "Nous avons besoin de plus de temps.", "Wir brauchen mehr Zeit.", "Precisamos de mais tempo.", "Daha fazla zamana ihtiyacımız var.", "我们需要更多时间。", "Tunahitaji muda zaidi.", "Kami butuh lebih banyak waktu.", "ہمیں مزید وقت چاہیے۔", "もっと時間が必要です。"],
      ["That is a great idea.", "זה רעיון מצוין.", "هذه فكرة رائعة.", "Это отличная идея.", "Es una gran idea.", "C'est une excellente idée.", "Das ist eine tolle Idee.", "É uma ótima ideia.", "Bu harika bir fikir.", "这是个好主意。", "Hilo ni wazo zuri sana.", "Itu ide yang bagus.", "یہ بہت اچھا خیال ہے۔", "それはいい考えですね。"],
      ["Thank you for your time.", "תודה על הזמן שלך.", "شكراً على وقتك.", "Спасибо за ваше время.", "Gracias por su tiempo.", "Merci pour votre temps.", "Danke für Ihre Zeit.", "Obrigado pelo seu tempo.", "Zaman ayırdığınız için teşekkür ederim.", "感谢您抽出时间。", "Asante kwa muda wako.", "Terima kasih atas waktu Anda.", "آپ کے وقت کا شکریہ۔", "お時間をいただきありがとうございます。"],
      ["I look forward to working with you.", "אני מצפה לעבוד איתך.", "أتطلع إلى العمل معك.", "С нетерпением жду работы с вами.", "Espero trabajar contigo pronto.", "J'ai hâte de travailler avec vous.", "Ich freue mich auf die Zusammenarbeit mit Ihnen.", "Estou ansioso para trabalhar com você.", "Sizinle çalışmayı dört gözle bekliyorum.", "期待与您合作。", "Natarajia kufanya kazi nawe.", "Saya menantikan kerja sama dengan Anda.", "میں آپ کے ساتھ کام کرنے کا منتظر ہوں۔", "ご一緒にお仕事できるのを楽しみにしています。"],
    ]),
  },
  {
    id: "travel",
    topic: "Travel conversations",
    description: "Stations, hotels and finding your way",
    emoji: "✈️",
    color: "pack-teal",
    sentences: sentences([
      ["Where is the train station?", "איפה תחנת הרכבת?", "أين محطة القطار؟", "Где вокзал?", "¿Dónde está la estación de tren?", "Où est la gare ?", "Wo ist der Bahnhof?", "Onde fica a estação de trem?", "Tren istasyonu nerede?", "火车站在哪里？", "Kituo cha treni kiko wapi?", "Di mana stasiun kereta?", "ریلوے اسٹیشن کہاں ہے؟", "駅はどこですか？"],
      ["I would like a ticket, please.", "אני רוצה כרטיס, בבקשה.", "أريد تذكرة من فضلك.", "Мне нужен билет, пожалуйста.", "Quisiera un billete, por favor.", "Je voudrais un billet, s'il vous plaît.", "Ich hätte gern eine Fahrkarte, bitte.", "Eu queria uma passagem, por favor.", "Bir bilet istiyorum, lütfen.", "我想买一张票。", "Ningependa tiketi, tafadhali.", "Saya mau beli satu tiket.", "مجھے ایک ٹکٹ چاہیے۔", "切符を一枚ください。"],
      ["How do I get to the airport?", "איך מגיעים לשדה התעופה?", "كيف أصل إلى المطار؟", "Как добраться до аэропорта?", "¿Cómo llego al aeropuerto?", "Comment aller à l'aéroport ?", "Wie komme ich zum Flughafen?", "Como chego ao aeroporto?", "Havalimanına nasıl gidebilirim?", "去机场怎么走？", "Nitafikaje uwanja wa ndege?", "Bagaimana cara ke bandara?", "میں ہوائی اڈے کیسے پہنچوں؟", "空港へはどう行けばいいですか？"],
      ["Is it far from here?", "זה רחוק מכאן?", "هل هو بعيد من هنا؟", "Это далеко отсюда?", "¿Está lejos de aquí?", "C'est loin d'ici ?", "Ist es weit von hier?", "Fica longe daqui?", "Buradan uzak mı?", "离这里远吗？", "Ni mbali kutoka hapa?", "Apakah jauh dari sini?", "کیا یہ یہاں سے دور ہے؟", "ここから遠いですか？"],
      ["I have a reservation.", "יש לי הזמנה.", "لدي حجز.", "У меня бронь.", "Tengo una reserva.", "J'ai une réservation.", "Ich habe eine Reservierung.", "Tenho uma reserva.", "Rezervasyonum var.", "我有预订。", "Nimeweka nafasi.", "Saya punya reservasi.", "میری بکنگ ہے۔", "予約があります。"],
      ["What time does the bus leave?", "באיזו שעה האוטובוס יוצא?", "متى تغادر الحافلة؟", "Во сколько отправляется автобус?", "¿A qué hora sale el autobús?", "À quelle heure part le bus ?", "Wann fährt der Bus ab?", "A que horas sai o ônibus?", "Otobüs saat kaçta kalkıyor?", "公交车几点出发？", "Basi linaondoka saa ngapi?", "Jam berapa busnya berangkat?", "بس کتنے بجے روانہ ہوتی ہے؟", "バスは何時に出発しますか？"],
      ["Can you show me on the map?", "אתה יכול להראות לי במפה?", "هل يمكنك أن تريني على الخريطة؟", "Вы можете показать мне на карте?", "¿Puede mostrármelo en el mapa?", "Pouvez-vous me montrer sur la carte ?", "Können Sie es mir auf der Karte zeigen?", "Pode me mostrar no mapa?", "Haritada gösterebilir misiniz?", "你能在地图上指给我看吗？", "Unaweza kunionyesha kwenye ramani?", "Bisakah Anda tunjukkan di peta?", "کیا آپ مجھے نقشے پر دکھا سکتے ہیں؟", "地図で教えてもらえますか？"],
      ["I am lost.", "הלכתי לאיבוד.", "لقد ضللت الطريق.", "Я заблудился.", "Estoy perdido.", "Je suis perdu.", "Ich habe mich verlaufen.", "Estou perdido.", "Kayboldum.", "我迷路了。", "Nimepotea.", "Saya tersesat.", "میں راستہ بھول گیا ہوں۔", "道に迷いました。"],
      ["Turn left at the corner.", "פנה שמאלה בפינה.", "انعطف يساراً عند الزاوية.", "Поверните налево на углу.", "Gire a la izquierda en la esquina.", "Tournez à gauche au coin.", "Biegen Sie an der Ecke links ab.", "Vire à esquerda na esquina.", "Köşeden sola dönün.", "在拐角处向左转。", "Pinda kushoto kwenye kona.", "Belok kiri di tikungan.", "موڑ پر بائیں مڑیں۔", "角を左に曲がってください。"],
      ["Where can I find a taxi?", "איפה אפשר למצוא מונית?", "أين أجد سيارة أجرة؟", "Где можно найти такси?", "¿Dónde puedo encontrar un taxi?", "Où puis-je trouver un taxi ?", "Wo finde ich ein Taxi?", "Onde posso encontrar um táxi?", "Nerede taksi bulabilirim?", "哪里可以打到出租车？", "Naweza kupata teksi wapi?", "Di mana saya bisa mendapatkan taksi?", "مجھے ٹیکسی کہاں ملے گی؟", "タクシーはどこで拾えますか？"],
      ["Here is my passport.", "הנה הדרכון שלי.", "هذا جواز سفري.", "Вот мой паспорт.", "Aquí está mi pasaporte.", "Voici mon passeport.", "Hier ist mein Reisepass.", "Aqui está o meu passaporte.", "İşte pasaportum.", "这是我的护照。", "Hii hapa pasipoti yangu.", "Ini paspor saya.", "یہ میرا پاسپورٹ ہے۔", "これが私のパスポートです。"],
      ["Do you speak English?", "אתה מדבר אנגלית?", "هل تتحدث الإنجليزية؟", "Вы говорите по-английски?", "¿Habla inglés?", "Parlez-vous anglais ?", "Sprechen Sie Englisch?", "Você fala inglês?", "İngilizce biliyor musunuz?", "你会说英语吗？", "Unazungumza Kiingereza?", "Apakah Anda bisa bahasa Inggris?", "کیا آپ انگریزی بولتے ہیں؟", "英語を話せますか？"],
      ["I need a room for two nights.", "אני צריך חדר לשני לילות.", "أحتاج غرفة لليلتين.", "Мне нужен номер на две ночи.", "Necesito una habitación para dos noches.", "J'ai besoin d'une chambre pour deux nuits.", "Ich brauche ein Zimmer für zwei Nächte.", "Preciso de um quarto para duas noites.", "İki gecelik bir odaya ihtiyacım var.", "我需要一个房间，住两晚。", "Ninahitaji chumba kwa usiku mbili.", "Saya butuh kamar untuk dua malam.", "مجھے دو راتوں کے لیے کمرہ چاہیے۔", "二泊で部屋をお願いします。"],
      ["Is breakfast included?", "ארוחת הבוקר כלולה?", "هل الفطور مشمول؟", "Завтрак включён?", "¿El desayuno está incluido?", "Le petit-déjeuner est-il inclus ?", "Ist das Frühstück inklusive?", "O café da manhã está incluído?", "Kahvaltı dahil mi?", "包含早餐吗？", "Je, kifungua kinywa kimejumuishwa?", "Apakah sudah termasuk sarapan?", "کیا ناشتہ شامل ہے؟", "朝食は付いていますか？"],
      ["Have a nice trip!", "נסיעה טובה!", "رحلة سعيدة!", "Счастливого пути!", "¡Buen viaje!", "Bon voyage !", "Gute Reise!", "Boa viagem!", "İyi yolculuklar!", "旅途愉快！", "Safari njema!", "Selamat jalan!", "سفر بخیر!", "よい旅を！"],
    ]),
  },
  {
    id: "food",
    topic: "Restaurant conversations",
    description: "Ordering food and drinks with confidence",
    emoji: "🍽️",
    color: "pack-sun",
    sentences: sentences([
      ["A table for two, please.", "שולחן לשניים, בבקשה.", "طاولة لشخصين من فضلك.", "Столик на двоих, пожалуйста.", "Una mesa para dos, por favor.", "Une table pour deux, s'il vous plaît.", "Einen Tisch für zwei, bitte.", "Uma mesa para dois, por favor.", "İki kişilik bir masa, lütfen.", "请给我们一张两人桌。", "Meza ya watu wawili, tafadhali.", "Meja untuk dua orang.", "دو افراد کے لیے میز چاہیے۔", "二人用のテーブルをお願いします。"],
      ["Can I see the menu?", "אפשר לראות את התפריט?", "هل يمكنني رؤية القائمة؟", "Можно посмотреть меню?", "¿Puedo ver el menú?", "Puis-je voir le menu ?", "Kann ich die Speisekarte sehen?", "Posso ver o cardápio?", "Menüyü görebilir miyim?", "我可以看看菜单吗？", "Naweza kuona menyu?", "Boleh saya lihat menunya?", "کیا میں مینو دیکھ سکتا ہوں؟", "メニューを見せてもらえますか？"],
      ["What do you recommend?", "על מה אתה ממליץ?", "بماذا تنصحني؟", "Что вы посоветуете?", "¿Qué me recomienda?", "Que recommandez-vous ?", "Was empfehlen Sie?", "O que você recomenda?", "Ne önerirsiniz?", "你推荐什么？", "Unapendekeza nini?", "Apa yang Anda rekomendasikan?", "آپ کیا تجویز کرتے ہیں؟", "おすすめは何ですか？"],
      ["I would like a coffee, please.", "אני רוצה קפה, בבקשה.", "أريد قهوة من فضلك.", "Мне кофе, пожалуйста.", "Quisiera un café, por favor.", "Je voudrais un café, s'il vous plaît.", "Ich hätte gern einen Kaffee, bitte.", "Eu queria um café, por favor.", "Bir kahve istiyorum, lütfen.", "请给我一杯咖啡。", "Ningependa kahawa, tafadhali.", "Saya mau kopi.", "مجھے ایک کافی چاہیے۔", "コーヒーをお願いします。"],
      ["I am vegetarian.", "אני צמחוני.", "أنا نباتي.", "Я вегетарианец.", "Soy vegetariano.", "Je suis végétarien.", "Ich bin Vegetarier.", "Sou vegetariano.", "Ben vejetaryenim.", "我吃素。", "Mimi sili nyama.", "Saya vegetarian.", "میں سبزی خور ہوں۔", "私はベジタリアンです。"],
      ["Water without ice, please.", "מים בלי קרח, בבקשה.", "ماء بدون ثلج من فضلك.", "Воду без льда, пожалуйста.", "Agua sin hielo, por favor.", "De l'eau sans glaçons, s'il vous plaît.", "Wasser ohne Eis, bitte.", "Água sem gelo, por favor.", "Buzsuz su, lütfen.", "请给我不加冰的水。", "Maji bila barafu, tafadhali.", "Air putih tanpa es.", "بغیر برف کے پانی دیجیے۔", "氷なしの水をお願いします。"],
      ["This is delicious!", "זה טעים מאוד!", "هذا لذيذ جداً!", "Это очень вкусно!", "¡Esto está delicioso!", "C'est délicieux !", "Das ist köstlich!", "Isto está delicioso!", "Bu çok lezzetli!", "这个真好吃！", "Hiki ni kitamu sana!", "Ini enak sekali!", "یہ بہت مزیدار ہے!", "これはおいしいです！"],
      ["Can I have the bill, please?", "אפשר לקבל את החשבון, בבקשה?", "الحساب من فضلك.", "Можно счёт, пожалуйста?", "¿Me trae la cuenta, por favor?", "L'addition, s'il vous plaît.", "Die Rechnung, bitte.", "A conta, por favor.", "Hesabı alabilir miyim, lütfen?", "请结账。", "Naomba bili, tafadhali.", "Minta bonnya.", "بل لے آئیے۔", "お会計をお願いします。"],
      ["Do you accept credit cards?", "אתם מקבלים כרטיס אשראי?", "هل تقبلون بطاقات الائتمان؟", "Вы принимаете кредитные карты?", "¿Aceptan tarjetas de crédito?", "Acceptez-vous les cartes de crédit ?", "Nehmen Sie Kreditkarten?", "Vocês aceitam cartão de crédito?", "Kredi kartı kabul ediyor musunuz?", "可以刷信用卡吗？", "Mnakubali kadi za benki?", "Apakah bisa bayar dengan kartu kredit?", "کیا آپ کریڈٹ کارڈ قبول کرتے ہیں؟", "クレジットカードは使えますか？"],
      ["I am allergic to nuts.", "אני אלרגי לאגוזים.", "لدي حساسية من المكسرات.", "У меня аллергия на орехи.", "Soy alérgico a los frutos secos.", "Je suis allergique aux noix.", "Ich bin allergisch gegen Nüsse.", "Sou alérgico a nozes.", "Kuruyemişe alerjim var.", "我对坚果过敏。", "Nina mzio wa karanga.", "Saya alergi kacang.", "مجھے خشک میوے سے الرجی ہے۔", "ナッツアレルギーがあります。"],
      ["Is this dish spicy?", "המנה הזאת חריפה?", "هل هذا الطبق حار؟", "Это блюдо острое?", "¿Este plato es picante?", "Ce plat est-il épicé ?", "Ist dieses Gericht scharf?", "Este prato é apimentado?", "Bu yemek acı mı?", "这道菜辣吗？", "Je, chakula hiki kina pilipili?", "Apakah makanan ini pedas?", "کیا یہ کھانا تیکھا ہے؟", "この料理は辛いですか？"],
      ["I would like to order now.", "אני רוצה להזמין עכשיו.", "أريد أن أطلب الآن.", "Я хочу сделать заказ.", "Quisiera pedir ahora.", "Je voudrais commander maintenant.", "Ich möchte jetzt bestellen.", "Eu gostaria de pedir agora.", "Şimdi sipariş vermek istiyorum.", "我现在想点菜。", "Ningependa kuagiza sasa.", "Saya mau pesan sekarang.", "میں اب آرڈر دینا چاہتا ہوں۔", "注文をお願いします。"],
      ["Can I have some more bread?", "אפשר לקבל עוד לחם?", "هل يمكنني الحصول على المزيد من الخبز؟", "Можно ещё хлеба?", "¿Me trae más pan?", "Puis-je avoir encore du pain ?", "Kann ich noch etwas Brot haben?", "Pode trazer mais pão?", "Biraz daha ekmek alabilir miyim?", "可以再给我一些面包吗？", "Naweza kupata mkate zaidi?", "Boleh minta roti lagi?", "کیا مجھے کچھ اور روٹی مل سکتی ہے؟", "パンをもう少しもらえますか？"],
      ["Keep the change.", "תשאיר את העודף.", "احتفظ بالباقي.", "Сдачи не надо.", "Quédese con el cambio.", "Gardez la monnaie.", "Stimmt so.", "Fique com o troco.", "Üstü kalsın.", "不用找了。", "Baki na chenji.", "Ambil saja kembaliannya.", "باقی پیسے رکھ لیں۔", "おつりは結構です。"],
      ["Everything was perfect, thank you.", "הכול היה מושלם, תודה.", "كل شيء كان ممتازاً، شكراً.", "Всё было прекрасно, спасибо.", "Todo estuvo perfecto, gracias.", "Tout était parfait, merci.", "Alles war perfekt, danke.", "Estava tudo perfeito, obrigado.", "Her şey mükemmeldi, teşekkürler.", "一切都很好，谢谢。", "Kila kitu kilikuwa kizuri sana, asante.", "Semuanya sempurna, terima kasih.", "سب کچھ بہترین تھا، شکریہ۔", "すべて素晴らしかったです、ありがとうございます。"],
    ]),
  },
  {
    id: "friends",
    topic: "Friendly small talk",
    description: "Meeting people and making friends",
    emoji: "💬",
    color: "pack-pink",
    sentences: sentences([
      ["How are you today?", "מה שלומך היום?", "كيف حالك اليوم؟", "Как дела сегодня?", "¿Cómo estás hoy?", "Comment vas-tu aujourd'hui ?", "Wie geht es dir heute?", "Como você está hoje?", "Bugün nasılsın?", "你今天好吗？", "Habari yako leo?", "Apa kabar hari ini?", "آج آپ کیسے ہیں؟", "今日は元気ですか？"],
      ["What is your name?", "איך קוראים לך?", "ما اسمك؟", "Как тебя зовут?", "¿Cómo te llamas?", "Comment tu t'appelles ?", "Wie heißt du?", "Qual é o seu nome?", "Adın ne?", "你叫什么名字？", "Jina lako ni nani?", "Siapa namamu?", "آپ کا نام کیا ہے؟", "お名前は何ですか？"],
      ["Where are you from?", "מאיפה אתה?", "من أين أنت؟", "Откуда ты?", "¿De dónde eres?", "D'où viens-tu ?", "Woher kommst du?", "De onde você é?", "Nerelisin?", "你来自哪里？", "Unatoka wapi?", "Kamu berasal dari mana?", "آپ کہاں سے ہیں؟", "どちらの出身ですか？"],
      ["What do you like to do?", "מה אתה אוהב לעשות?", "ماذا تحب أن تفعل؟", "Чем ты любишь заниматься?", "¿Qué te gusta hacer?", "Qu'est-ce que tu aimes faire ?", "Was machst du gern?", "O que você gosta de fazer?", "Ne yapmayı seversin?", "你喜欢做什么？", "Unapenda kufanya nini?", "Kamu suka melakukan apa?", "آپ کو کیا کرنا پسند ہے؟", "何をするのが好きですか？"],
      ["I love listening to music.", "אני אוהב להקשיב למוזיקה.", "أحب الاستماع إلى الموسيقى.", "Я люблю слушать музыку.", "Me encanta escuchar música.", "J'adore écouter de la musique.", "Ich höre sehr gern Musik.", "Adoro ouvir música.", "Müzik dinlemeyi çok severim.", "我喜欢听音乐。", "Ninapenda kusikiliza muziki.", "Saya suka sekali mendengarkan musik.", "مجھے موسیقی سننا بہت پسند ہے۔", "音楽を聴くのが大好きです。"],
      ["Do you have any brothers or sisters?", "יש לך אחים או אחיות?", "هل لديك إخوة أو أخوات؟", "У тебя есть братья или сёстры?", "¿Tienes hermanos o hermanas?", "Tu as des frères et sœurs ?", "Hast du Geschwister?", "Você tem irmãos ou irmãs?", "Kardeşin var mı?", "你有兄弟姐妹吗？", "Una kaka au dada?", "Apakah kamu punya saudara?", "کیا آپ کے بہن بھائی ہیں؟", "兄弟や姉妹はいますか？"],
      ["The weather is beautiful today.", "מזג האוויר יפה היום.", "الطقس جميل اليوم.", "Сегодня прекрасная погода.", "Hoy hace un tiempo precioso.", "Il fait très beau aujourd'hui.", "Das Wetter ist heute schön.", "O tempo está lindo hoje.", "Bugün hava çok güzel.", "今天天气真好。", "Hali ya hewa ni nzuri leo.", "Cuacanya indah hari ini.", "آج موسم بہت اچھا ہے۔", "今日はいい天気ですね。"],
      ["Would you like to get a coffee?", "רוצה לשתות קפה?", "هل تود أن نشرب قهوة؟", "Хочешь выпить кофе?", "¿Te gustaría tomar un café?", "Tu veux prendre un café ?", "Möchtest du einen Kaffee trinken gehen?", "Quer tomar um café?", "Bir kahve içmek ister misin?", "你想去喝杯咖啡吗？", "Ungependa kwenda kunywa kahawa?", "Mau minum kopi bersama?", "کیا آپ کافی پینا چاہیں گے؟", "コーヒーを飲みに行きませんか？"],
      ["What are you doing this weekend?", "מה אתה עושה בסוף השבוע?", "ماذا ستفعل في عطلة نهاية الأسبوع؟", "Что ты делаешь на выходных?", "¿Qué haces este fin de semana?", "Que fais-tu ce week-end ?", "Was machst du am Wochenende?", "O que você vai fazer neste fim de semana?", "Bu hafta sonu ne yapıyorsun?", "这个周末你打算做什么？", "Unafanya nini wikendi hii?", "Apa rencanamu akhir pekan ini?", "اس ہفتے کے آخر میں آپ کیا کر رہے ہیں؟", "今週末は何をしますか？"],
      ["That sounds like fun!", "זה נשמע כיף!", "يبدو ذلك ممتعاً!", "Звучит весело!", "¡Suena divertido!", "Ça a l'air amusant !", "Das klingt nach Spaß!", "Parece divertido!", "Kulağa eğlenceli geliyor!", "听起来很有趣！", "Inaonekana itakuwa ya kufurahisha!", "Kedengarannya seru!", "یہ تو مزے کی بات لگتی ہے!", "楽しそうですね！"],
      ["I am learning English.", "אני לומד אנגלית.", "أنا أتعلم الإنجليزية.", "Я учу английский.", "Estoy aprendiendo inglés.", "J'apprends l'anglais.", "Ich lerne Englisch.", "Estou aprendendo inglês.", "İngilizce öğreniyorum.", "我在学英语。", "Ninajifunza Kiingereza.", "Saya sedang belajar bahasa Inggris.", "میں انگریزی سیکھ رہا ہوں۔", "英語を勉強しています。"],
      ["Can you speak more slowly, please?", "אתה יכול לדבר לאט יותר, בבקשה?", "هل يمكنك التحدث ببطء أكثر من فضلك؟", "Говорите, пожалуйста, помедленнее.", "¿Puedes hablar más despacio, por favor?", "Tu peux parler plus lentement, s'il te plaît ?", "Kannst du bitte langsamer sprechen?", "Pode falar mais devagar, por favor?", "Daha yavaş konuşabilir misin, lütfen?", "请你说慢一点好吗？", "Unaweza kuzungumza polepole zaidi, tafadhali?", "Bisakah kamu bicara lebih pelan?", "کیا آپ ذرا آہستہ بول سکتے ہیں؟", "もう少しゆっくり話してもらえますか？"],
      ["I had a great time.", "נהניתי מאוד.", "قضيت وقتاً رائعاً.", "Я отлично провёл время.", "Lo pasé muy bien.", "J'ai passé un très bon moment.", "Ich hatte eine tolle Zeit.", "Eu me diverti muito.", "Çok güzel vakit geçirdim.", "我玩得很开心。", "Nilifurahi sana.", "Saya sangat menikmatinya.", "مجھے بہت مزہ آیا۔", "とても楽しかったです。"],
      ["Let's keep in touch.", "בוא נשמור על קשר.", "لنبقَ على تواصل.", "Давай оставаться на связи.", "Sigamos en contacto.", "Restons en contact.", "Lass uns in Kontakt bleiben.", "Vamos manter contato.", "İletişimde kalalım.", "我们保持联系吧。", "Tuendelee kuwasiliana.", "Ayo tetap berhubungan.", "رابطے میں رہیں گے۔", "これからも連絡を取り合いましょう。"],
      ["See you tomorrow!", "נתראה מחר!", "أراك غداً!", "Увидимся завтра!", "¡Hasta mañana!", "À demain !", "Bis morgen!", "Até amanhã!", "Yarın görüşürüz!", "明天见！", "Tuonane kesho!", "Sampai jumpa besok!", "کل ملتے ہیں!", "また明日！"],
    ]),
  },
  {
    id: "shopping",
    topic: "Shopping conversations",
    description: "Prices, sizes and paying in a shop",
    emoji: "🛍️",
    color: "pack-coral",
    sentences: sentences([
      ["How much is this?", "כמה זה עולה?", "كم سعر هذا؟", "Сколько это стоит?", "¿Cuánto cuesta esto?", "Combien ça coûte ?", "Wie viel kostet das?", "Quanto custa isto?", "Bu ne kadar?", "这个多少钱？", "Hii ni bei gani?", "Berapa harganya?", "یہ کتنے کا ہے؟", "これはいくらですか？"],
      ["I am just looking, thank you.", "אני רק מסתכל, תודה.", "أنا أتفرج فقط، شكراً.", "Я просто смотрю, спасибо.", "Solo estoy mirando, gracias.", "Je regarde seulement, merci.", "Ich schaue mich nur um, danke.", "Estou só olhando, obrigado.", "Sadece bakıyorum, teşekkürler.", "我只是看看，谢谢。", "Ninaangalia tu, asante.", "Saya hanya melihat-lihat, terima kasih.", "میں صرف دیکھ رہا ہوں، شکریہ۔", "見ているだけです、ありがとう。"],
      ["Do you have this in a bigger size?", "יש לכם את זה במידה גדולה יותר?", "هل لديكم مقاس أكبر من هذا؟", "У вас есть это большего размера?", "¿Tiene esto en una talla más grande?", "Avez-vous ceci dans une taille plus grande ?", "Haben Sie das eine Nummer größer?", "Você tem isto em um tamanho maior?", "Bunun daha büyük bedeni var mı?", "这个有大一点的尺码吗？", "Mna hii kwa saizi kubwa zaidi?", "Apakah ada ukuran yang lebih besar?", "کیا یہ بڑے سائز میں ہے؟", "これの大きいサイズはありますか？"],
      ["Can I try this on?", "אפשר למדוד את זה?", "هل يمكنني تجربة هذا؟", "Можно это примерить?", "¿Puedo probarme esto?", "Puis-je l'essayer ?", "Kann ich das anprobieren?", "Posso experimentar isto?", "Bunu deneyebilir miyim?", "我可以试穿吗？", "Naweza kujaribu hii?", "Boleh saya coba ini?", "کیا میں یہ پہن کر دیکھ سکتا ہوں؟", "試着してもいいですか？"],
      ["It is too expensive.", "זה יקר מדי.", "هذا غالٍ جداً.", "Это слишком дорого.", "Es demasiado caro.", "C'est trop cher.", "Das ist zu teuer.", "É caro demais.", "Bu çok pahalı.", "太贵了。", "Ni ghali sana.", "Ini terlalu mahal.", "یہ بہت مہنگا ہے۔", "高すぎます。"],
      ["Do you have a cheaper one?", "יש לכם משהו זול יותר?", "هل لديكم شيء أرخص؟", "У вас есть что-нибудь подешевле?", "¿Tiene uno más barato?", "Avez-vous quelque chose de moins cher ?", "Haben Sie etwas Günstigeres?", "Você tem um mais barato?", "Daha ucuzu var mı?", "有便宜一点的吗？", "Mna ya bei nafuu zaidi?", "Apakah ada yang lebih murah?", "کیا کوئی سستا والا ہے؟", "もっと安いものはありますか？"],
      ["I will take it.", "אני אקח את זה.", "سآخذه.", "Я это возьму.", "Me lo llevo.", "Je le prends.", "Ich nehme es.", "Vou levar.", "Bunu alıyorum.", "我买了。", "Nitaichukua.", "Saya ambil yang ini.", "میں یہ لے لوں گا۔", "これをください。"],
      ["Where is the fitting room?", "איפה תא המדידה?", "أين غرفة القياس؟", "Где примерочная?", "¿Dónde está el probador?", "Où est la cabine d'essayage ?", "Wo ist die Umkleidekabine?", "Onde fica o provador?", "Deneme kabini nerede?", "试衣间在哪里？", "Chumba cha kujaribia nguo kiko wapi?", "Di mana kamar pasnya?", "ٹرائل روم کہاں ہے؟", "試着室はどこですか？"],
      ["Can I pay by card?", "אפשר לשלם בכרטיס?", "هل يمكنني الدفع بالبطاقة؟", "Можно заплатить картой?", "¿Puedo pagar con tarjeta?", "Puis-je payer par carte ?", "Kann ich mit Karte zahlen?", "Posso pagar com cartão?", "Kartla ödeyebilir miyim?", "可以刷卡吗？", "Naweza kulipa kwa kadi?", "Bisa bayar pakai kartu?", "کیا میں کارڈ سے ادائیگی کر سکتا ہوں؟", "カードで払えますか？"],
      ["Do you have another color?", "יש לכם צבע אחר?", "هل لديكم لون آخر؟", "У вас есть другой цвет?", "¿Tiene otro color?", "Avez-vous une autre couleur ?", "Haben Sie eine andere Farbe?", "Você tem outra cor?", "Başka rengi var mı?", "有别的颜色吗？", "Mna rangi nyingine?", "Apakah ada warna lain?", "کیا کوئی اور رنگ ہے؟", "他の色はありますか？"],
      ["I need a bag, please.", "אני צריך שקית, בבקשה.", "أحتاج إلى كيس من فضلك.", "Мне нужен пакет, пожалуйста.", "Necesito una bolsa, por favor.", "J'ai besoin d'un sac, s'il vous plaît.", "Ich brauche eine Tüte, bitte.", "Preciso de uma sacola, por favor.", "Bir poşet lütfen.", "请给我一个袋子。", "Nahitaji mfuko, tafadhali.", "Saya minta kantong.", "مجھے ایک تھیلا چاہیے۔", "袋をお願いします。"],
      ["Is this on sale?", "זה במבצע?", "هل هذا عليه تخفيض؟", "Это со скидкой?", "¿Esto está en oferta?", "Est-ce en promotion ?", "Ist das im Angebot?", "Isto está em promoção?", "Bu indirimde mi?", "这个打折吗？", "Je, hii ina punguzo?", "Apakah ini sedang diskon?", "کیا اس پر رعایت ہے؟", "これはセール中ですか？"],
      ["Can I return this?", "אפשר להחזיר את זה?", "هل يمكنني إرجاع هذا؟", "Можно это вернуть?", "¿Puedo devolver esto?", "Puis-je le retourner ?", "Kann ich das zurückgeben?", "Posso devolver isto?", "Bunu iade edebilir miyim?", "这个可以退货吗？", "Naweza kurudisha hii?", "Bisakah saya mengembalikan ini?", "کیا میں یہ واپس کر سکتا ہوں؟", "返品できますか？"],
      ["What time do you close?", "באיזו שעה אתם סוגרים?", "متى تغلقون؟", "Во сколько вы закрываетесь?", "¿A qué hora cierran?", "À quelle heure fermez-vous ?", "Wann schließen Sie?", "A que horas vocês fecham?", "Saat kaçta kapatıyorsunuz?", "你们几点关门？", "Mnafunga saa ngapi?", "Jam berapa tutup?", "آپ کس وقت بند کرتے ہیں؟", "何時に閉まりますか？"],
      ["Can I have a receipt, please?", "אפשר לקבל קבלה, בבקשה?", "هل يمكنني الحصول على إيصال من فضلك؟", "Можно чек, пожалуйста?", "¿Me da el recibo, por favor?", "Puis-je avoir un reçu, s'il vous plaît ?", "Kann ich bitte eine Quittung haben?", "Pode me dar o recibo, por favor?", "Fiş alabilir miyim, lütfen?", "请给我收据。", "Naomba risiti, tafadhali.", "Boleh minta struknya?", "رسید دے دیجیے۔", "レシートをお願いします。"],
    ]),
  },
  {
    id: "health",
    topic: "Health conversations",
    description: "At the doctor and the pharmacy",
    emoji: "🩺",
    color: "pack-sky",
    sentences: sentences([
      ["I do not feel well.", "אני לא מרגיש טוב.", "لا أشعر أنني بخير.", "Я плохо себя чувствую.", "No me siento bien.", "Je ne me sens pas bien.", "Ich fühle mich nicht gut.", "Não me sinto bem.", "Kendimi iyi hissetmiyorum.", "我不舒服。", "Sijisikii vizuri.", "Saya merasa tidak enak badan.", "میری طبیعت ٹھیک نہیں ہے۔", "気分がよくありません。"],
      ["I need to see a doctor.", "אני צריך לראות רופא.", "أحتاج إلى زيارة الطبيب.", "Мне нужно к врачу.", "Necesito ver a un médico.", "J'ai besoin de voir un médecin.", "Ich muss zum Arzt.", "Preciso ir ao médico.", "Doktora gitmem gerekiyor.", "我需要看医生。", "Nahitaji kumwona daktari.", "Saya perlu ke dokter.", "مجھے ڈاکٹر کو دکھانا ہے۔", "医者に診てもらいたいです。"],
      ["I have a headache.", "כואב לי הראש.", "عندي صداع.", "У меня болит голова.", "Me duele la cabeza.", "J'ai mal à la tête.", "Ich habe Kopfschmerzen.", "Estou com dor de cabeça.", "Başım ağrıyor.", "我头疼。", "Ninaumwa na kichwa.", "Saya sakit kepala.", "میرے سر میں درد ہے۔", "頭が痛いです。"],
      ["My stomach hurts.", "כואבת לי הבטן.", "معدتي تؤلمني.", "У меня болит живот.", "Me duele el estómago.", "J'ai mal au ventre.", "Ich habe Bauchschmerzen.", "Estou com dor de barriga.", "Karnım ağrıyor.", "我肚子疼。", "Ninaumwa na tumbo.", "Perut saya sakit.", "میرے پیٹ میں درد ہے۔", "おなかが痛いです。"],
      ["I have a fever.", "יש לי חום.", "عندي حمى.", "У меня температура.", "Tengo fiebre.", "J'ai de la fièvre.", "Ich habe Fieber.", "Estou com febre.", "Ateşim var.", "我发烧了。", "Nina homa.", "Saya demam.", "مجھے بخار ہے۔", "熱があります。"],
      ["Where is the pharmacy?", "איפה בית המרקחת?", "أين الصيدلية؟", "Где аптека?", "¿Dónde está la farmacia?", "Où est la pharmacie ?", "Wo ist die Apotheke?", "Onde fica a farmácia?", "Eczane nerede?", "药店在哪里？", "Duka la dawa liko wapi?", "Di mana apoteknya?", "دوا خانہ کہاں ہے؟", "薬局はどこですか？"],
      ["I need this medicine.", "אני צריך את התרופה הזאת.", "أحتاج إلى هذا الدواء.", "Мне нужно это лекарство.", "Necesito este medicamento.", "J'ai besoin de ce médicament.", "Ich brauche dieses Medikament.", "Preciso deste remédio.", "Bu ilaca ihtiyacım var.", "我需要这种药。", "Nahitaji dawa hii.", "Saya perlu obat ini.", "مجھے یہ دوا چاہیے۔", "この薬が必要です。"],
      ["How often should I take it?", "כל כמה זמן צריך לקחת את זה?", "كم مرة يجب أن آخذه؟", "Как часто его нужно принимать?", "¿Cada cuánto debo tomarlo?", "Combien de fois dois-je le prendre ?", "Wie oft soll ich es nehmen?", "Com que frequência devo tomar?", "Ne sıklıkla almalıyım?", "我应该多久吃一次？", "Ninywe mara ngapi?", "Seberapa sering saya harus meminumnya?", "یہ کتنی بار لینی ہے؟", "一日に何回飲めばいいですか？"],
      ["I have a cough.", "יש לי שיעול.", "عندي سعال.", "У меня кашель.", "Tengo tos.", "Je tousse.", "Ich habe Husten.", "Estou com tosse.", "Öksürüğüm var.", "我咳嗽。", "Nina kikohozi.", "Saya batuk.", "مجھے کھانسی ہے۔", "せきが出ます。"],
      ["Does it hurt here?", "כואב לך כאן?", "هل يؤلمك هنا؟", "Здесь болит?", "¿Le duele aquí?", "Ça fait mal ici ?", "Tut es hier weh?", "Dói aqui?", "Burası ağrıyor mu?", "这里疼吗？", "Je, panauma hapa?", "Apakah di sini sakit?", "کیا یہاں درد ہوتا ہے؟", "ここは痛いですか？"],
      ["Please call an ambulance.", "בבקשה תזמינו אמבולנס.", "اتصل بالإسعاف من فضلك.", "Пожалуйста, вызовите скорую.", "Por favor, llame a una ambulancia.", "Appelez une ambulance, s'il vous plaît.", "Bitte rufen Sie einen Krankenwagen.", "Por favor, chame uma ambulância.", "Lütfen ambulans çağırın.", "请叫救护车。", "Tafadhali ita gari la wagonjwa.", "Tolong panggil ambulans.", "براہِ کرم ایمبولینس بلائیں۔", "救急車を呼んでください。"],
      ["I need to rest.", "אני צריך לנוח.", "أحتاج إلى الراحة.", "Мне нужно отдохнуть.", "Necesito descansar.", "J'ai besoin de me reposer.", "Ich muss mich ausruhen.", "Preciso descansar.", "Dinlenmem gerekiyor.", "我需要休息。", "Nahitaji kupumzika.", "Saya perlu istirahat.", "مجھے آرام کی ضرورت ہے۔", "休む必要があります。"],
      ["Drink a lot of water.", "תשתה הרבה מים.", "اشرب الكثير من الماء.", "Пей много воды.", "Bebe mucha agua.", "Bois beaucoup d'eau.", "Trink viel Wasser.", "Beba bastante água.", "Bol su iç.", "多喝水。", "Kunywa maji mengi.", "Minumlah banyak air.", "بہت سا پانی پئیں۔", "水をたくさん飲んでください。"],
      ["I feel better now.", "אני מרגיש טוב יותר עכשיו.", "أشعر بتحسن الآن.", "Мне уже лучше.", "Ya me siento mejor.", "Je me sens mieux maintenant.", "Mir geht es jetzt besser.", "Já me sinto melhor.", "Şimdi daha iyiyim.", "我现在好多了。", "Najisikia nafuu sasa.", "Saya sudah merasa lebih baik.", "اب میں بہتر محسوس کر رہا ہوں۔", "もうよくなりました。"],
      ["Get well soon!", "רפואה שלמה!", "أتمنى لك الشفاء العاجل!", "Выздоравливай скорее!", "¡Que te mejores pronto!", "Bon rétablissement !", "Gute Besserung!", "Melhoras!", "Geçmiş olsun!", "祝你早日康复！", "Pona haraka!", "Semoga cepat sembuh!", "جلدی ٹھیک ہو جائیں!", "お大事に！"],
    ]),
  },
  {
    id: "family",
    topic: "Family conversations",
    description: "Talking about the people you love",
    emoji: "👨‍👩‍👧",
    color: "pack-teal",
    sentences: sentences([
      ["This is my family.", "זאת המשפחה שלי.", "هذه عائلتي.", "Это моя семья.", "Esta es mi familia.", "Voici ma famille.", "Das ist meine Familie.", "Esta é a minha família.", "Bu benim ailem.", "这是我的家人。", "Hii ni familia yangu.", "Ini keluarga saya.", "یہ میرا خاندان ہے۔", "これは私の家族です。"],
      ["I have two children.", "יש לי שני ילדים.", "عندي طفلان.", "У меня двое детей.", "Tengo dos hijos.", "J'ai deux enfants.", "Ich habe zwei Kinder.", "Tenho dois filhos.", "İki çocuğum var.", "我有两个孩子。", "Nina watoto wawili.", "Saya punya dua anak.", "میرے دو بچے ہیں۔", "子どもが二人います。"],
      ["My mother is a teacher.", "אמא שלי מורה.", "أمي معلمة.", "Моя мама — учительница.", "Mi madre es maestra.", "Ma mère est professeure.", "Meine Mutter ist Lehrerin.", "Minha mãe é professora.", "Annem öğretmen.", "我妈妈是老师。", "Mama yangu ni mwalimu.", "Ibu saya seorang guru.", "میری والدہ استانی ہیں۔", "母は先生です。"],
      ["My father works in an office.", "אבא שלי עובד במשרד.", "أبي يعمل في مكتب.", "Мой папа работает в офисе.", "Mi padre trabaja en una oficina.", "Mon père travaille dans un bureau.", "Mein Vater arbeitet in einem Büro.", "Meu pai trabalha em um escritório.", "Babam bir ofiste çalışıyor.", "我爸爸在办公室工作。", "Baba yangu anafanya kazi ofisini.", "Ayah saya bekerja di kantor.", "میرے والد دفتر میں کام کرتے ہیں۔", "父は会社で働いています。"],
      ["How old is your son?", "בן כמה הבן שלך?", "كم عمر ابنك؟", "Сколько лет твоему сыну?", "¿Cuántos años tiene tu hijo?", "Quel âge a ton fils ?", "Wie alt ist dein Sohn?", "Quantos anos tem o seu filho?", "Oğlun kaç yaşında?", "你儿子几岁了？", "Mwanao ana miaka mingapi?", "Berapa umur anak laki-lakimu?", "آپ کے بیٹے کی عمر کتنی ہے؟", "息子さんは何歳ですか？"],
      ["My daughter is five years old.", "הבת שלי בת חמש.", "ابنتي عمرها خمس سنوات.", "Моей дочке пять лет.", "Mi hija tiene cinco años.", "Ma fille a cinq ans.", "Meine Tochter ist fünf Jahre alt.", "Minha filha tem cinco anos.", "Kızım beş yaşında.", "我女儿五岁。", "Binti yangu ana miaka mitano.", "Anak perempuan saya berumur lima tahun.", "میری بیٹی پانچ سال کی ہے۔", "娘は五歳です。"],
      ["I live with my parents.", "אני גר עם ההורים שלי.", "أعيش مع والديّ.", "Я живу с родителями.", "Vivo con mis padres.", "J'habite avec mes parents.", "Ich wohne bei meinen Eltern.", "Moro com os meus pais.", "Ailemle yaşıyorum.", "我和父母住在一起。", "Ninaishi na wazazi wangu.", "Saya tinggal bersama orang tua saya.", "میں اپنے والدین کے ساتھ رہتا ہوں۔", "両親と一緒に住んでいます。"],
      ["My grandmother cooks very well.", "סבתא שלי מבשלת טוב מאוד.", "جدتي تطبخ جيداً جداً.", "Моя бабушка очень хорошо готовит.", "Mi abuela cocina muy bien.", "Ma grand-mère cuisine très bien.", "Meine Großmutter kocht sehr gut.", "Minha avó cozinha muito bem.", "Büyükannem çok güzel yemek yapar.", "我奶奶做饭很好吃。", "Bibi yangu anapika vizuri sana.", "Nenek saya pandai memasak.", "میری دادی بہت اچھا کھانا پکاتی ہیں۔", "祖母は料理がとても上手です。"],
      ["Are you married?", "אתה נשוי?", "هل أنت متزوج؟", "Ты женат?", "¿Estás casado?", "Tu es marié ?", "Bist du verheiratet?", "Você é casado?", "Evli misin?", "你结婚了吗？", "Je, umeoa?", "Apakah kamu sudah menikah?", "کیا آپ شادی شدہ ہیں؟", "結婚していますか？"],
      ["This is my husband.", "זה בעלי.", "هذا زوجي.", "Это мой муж.", "Este es mi marido.", "Voici mon mari.", "Das ist mein Mann.", "Este é o meu marido.", "Bu benim kocam.", "这是我丈夫。", "Huyu ni mume wangu.", "Ini suami saya.", "یہ میرے شوہر ہیں۔", "こちらは夫です。"],
      ["This is my wife.", "זאת אשתי.", "هذه زوجتي.", "Это моя жена.", "Esta es mi esposa.", "Voici ma femme.", "Das ist meine Frau.", "Esta é a minha esposa.", "Bu benim eşim.", "这是我妻子。", "Huyu ni mke wangu.", "Ini istri saya.", "یہ میری بیوی ہیں۔", "こちらは妻です。"],
      ["My brother is older than me.", "אחי גדול ממני.", "أخي أكبر مني.", "Мой брат старше меня.", "Mi hermano es mayor que yo.", "Mon frère est plus âgé que moi.", "Mein Bruder ist älter als ich.", "Meu irmão é mais velho do que eu.", "Erkek kardeşim benden büyük.", "我哥哥比我大。", "Kaka yangu ni mkubwa kuliko mimi.", "Kakak laki-laki saya lebih tua dari saya.", "میرا بھائی مجھ سے بڑا ہے۔", "兄は私より年上です。"],
      ["We eat dinner together every evening.", "אנחנו אוכלים ארוחת ערב יחד כל ערב.", "نتناول العشاء معاً كل مساء.", "Мы ужинаем вместе каждый вечер.", "Cenamos juntos todas las noches.", "Nous dînons ensemble tous les soirs.", "Wir essen jeden Abend zusammen.", "Jantamos juntos todas as noites.", "Her akşam birlikte yemek yeriz.", "我们每天晚上一起吃晚饭。", "Tunakula chakula cha jioni pamoja kila siku.", "Kami makan malam bersama setiap malam.", "ہم ہر شام اکٹھے کھانا کھاتے ہیں۔", "毎晩一緒に夕食を食べます。"],
      ["I miss my family.", "אני מתגעגע למשפחה שלי.", "أشتاق إلى عائلتي.", "Я скучаю по своей семье.", "Echo de menos a mi familia.", "Ma famille me manque.", "Ich vermisse meine Familie.", "Sinto falta da minha família.", "Ailemi özlüyorum.", "我想念我的家人。", "Ninaikumbuka familia yangu.", "Saya rindu keluarga saya.", "مجھے اپنے گھر والوں کی یاد آتی ہے۔", "家族に会いたいです。"],
      ["I love you.", "אני אוהב אותך.", "أحبك.", "Я тебя люблю.", "Te quiero.", "Je t'aime.", "Ich liebe dich.", "Eu te amo.", "Seni seviyorum.", "我爱你。", "Nakupenda.", "Aku sayang kamu.", "میں آپ سے محبت کرتا ہوں۔", "愛しています。"],
    ]),
  },
  {
    id: "school",
    topic: "School conversations",
    description: "Asking questions and learning in class",
    emoji: "🎒",
    color: "pack-sun",
    sentences: sentences([
      ["I have a question.", "יש לי שאלה.", "عندي سؤال.", "У меня есть вопрос.", "Tengo una pregunta.", "J'ai une question.", "Ich habe eine Frage.", "Tenho uma pergunta.", "Bir sorum var.", "我有一个问题。", "Nina swali.", "Saya punya pertanyaan.", "میرا ایک سوال ہے۔", "質問があります。"],
      ["I do not understand.", "אני לא מבין.", "لا أفهم.", "Я не понимаю.", "No entiendo.", "Je ne comprends pas.", "Ich verstehe nicht.", "Não entendo.", "Anlamıyorum.", "我不明白。", "Sielewi.", "Saya tidak mengerti.", "مجھے سمجھ نہیں آیا۔", "わかりません。"],
      ["What does this word mean?", "מה פירוש המילה הזאת?", "ماذا تعني هذه الكلمة؟", "Что значит это слово?", "¿Qué significa esta palabra?", "Que veut dire ce mot ?", "Was bedeutet dieses Wort?", "O que significa esta palavra?", "Bu kelime ne demek?", "这个词是什么意思？", "Neno hili lina maana gani?", "Apa arti kata ini?", "اس لفظ کا کیا مطلب ہے؟", "この言葉はどういう意味ですか？"],
      ["How do you say this in English?", "איך אומרים את זה באנגלית?", "كيف تقول هذا بالإنجليزية؟", "Как это сказать по-английски?", "¿Cómo se dice esto en inglés?", "Comment dit-on cela en anglais ?", "Wie sagt man das auf Englisch?", "Como se diz isto em inglês?", "Bu İngilizcede nasıl söylenir?", "这个用英语怎么说？", "Unasemaje hii kwa Kiingereza?", "Bagaimana mengatakan ini dalam bahasa Inggris?", "اسے انگریزی میں کیسے کہتے ہیں؟", "これは英語で何と言いますか？"],
      ["How do you spell it?", "איך מאייתים את זה?", "كيف تتهجاها؟", "Как это пишется?", "¿Cómo se escribe?", "Comment ça s'écrit ?", "Wie schreibt man das?", "Como se escreve?", "Nasıl yazılır?", "怎么拼写？", "Inaandikwaje?", "Bagaimana ejaannya?", "اس کے ہجے کیا ہیں؟", "つづりを教えてください。"],
      ["Can you explain it again?", "אתה יכול להסביר את זה שוב?", "هل يمكنك شرح ذلك مرة أخرى؟", "Можете объяснить ещё раз?", "¿Puede explicarlo otra vez?", "Pouvez-vous l'expliquer encore une fois ?", "Können Sie das noch einmal erklären?", "Pode explicar de novo?", "Tekrar açıklar mısınız?", "你能再解释一遍吗？", "Unaweza kuelezea tena?", "Bisakah Anda menjelaskannya lagi?", "کیا آپ دوبارہ سمجھا سکتے ہیں؟", "もう一度説明してもらえますか？"],
      ["Please open your books.", "בבקשה פתחו את הספרים.", "افتحوا كتبكم من فضلكم.", "Откройте, пожалуйста, книги.", "Abran sus libros, por favor.", "Ouvrez vos livres, s'il vous plaît.", "Bitte öffnet eure Bücher.", "Abram os livros, por favor.", "Lütfen kitaplarınızı açın.", "请打开书。", "Tafadhali fungueni vitabu vyenu.", "Tolong buka buku kalian.", "اپنی کتابیں کھولیں۔", "本を開いてください。"],
      ["I forgot my homework.", "שכחתי את שיעורי הבית.", "نسيت واجبي المنزلي.", "Я забыл домашнее задание.", "Olvidé mis deberes.", "J'ai oublié mes devoirs.", "Ich habe meine Hausaufgaben vergessen.", "Esqueci o meu dever de casa.", "Ödevimi unuttum.", "我忘了带作业。", "Nimesahau kazi yangu ya nyumbani.", "Saya lupa membawa PR.", "میں اپنا ہوم ورک بھول گیا۔", "宿題を忘れました。"],
      ["May I go to the bathroom?", "אפשר ללכת לשירותים?", "هل يمكنني الذهاب إلى الحمام؟", "Можно выйти в туалет?", "¿Puedo ir al baño?", "Puis-je aller aux toilettes ?", "Darf ich auf die Toilette gehen?", "Posso ir ao banheiro?", "Tuvalete gidebilir miyim?", "我可以去洗手间吗？", "Naomba kwenda chooni?", "Boleh saya ke kamar kecil?", "کیا میں واش روم جا سکتا ہوں؟", "トイレに行ってもいいですか？"],
      ["The lesson starts at nine.", "השיעור מתחיל בתשע.", "الدرس يبدأ في الساعة التاسعة.", "Урок начинается в девять.", "La clase empieza a las nueve.", "Le cours commence à neuf heures.", "Der Unterricht beginnt um neun.", "A aula começa às nove.", "Ders dokuzda başlıyor.", "九点开始上课。", "Somo linaanza saa tatu.", "Pelajaran dimulai jam sembilan.", "سبق نو بجے شروع ہوتا ہے۔", "授業は九時に始まります。"],
      ["I need a pen.", "אני צריך עט.", "أحتاج إلى قلم.", "Мне нужна ручка.", "Necesito un bolígrafo.", "J'ai besoin d'un stylo.", "Ich brauche einen Stift.", "Preciso de uma caneta.", "Bir kaleme ihtiyacım var.", "我需要一支笔。", "Nahitaji kalamu.", "Saya perlu pulpen.", "مجھے ایک قلم چاہیے۔", "ペンが必要です。"],
      ["Is this correct?", "זה נכון?", "هل هذا صحيح؟", "Это правильно?", "¿Está bien esto?", "Est-ce que c'est correct ?", "Ist das richtig?", "Isto está certo?", "Bu doğru mu?", "这样对吗？", "Je, hii ni sahihi?", "Apakah ini benar?", "کیا یہ درست ہے؟", "これは合っていますか？"],
      ["Let's practice together.", "בוא נתרגל יחד.", "لنتدرب معاً.", "Давай потренируемся вместе.", "Practiquemos juntos.", "Entraînons-nous ensemble.", "Lass uns zusammen üben.", "Vamos praticar juntos.", "Birlikte pratik yapalım.", "我们一起练习吧。", "Tufanye mazoezi pamoja.", "Ayo berlatih bersama.", "آئیں مل کر مشق کریں۔", "一緒に練習しましょう。"],
      ["I passed the exam!", "עברתי את המבחן!", "نجحت في الامتحان!", "Я сдал экзамен!", "¡Aprobé el examen!", "J'ai réussi l'examen !", "Ich habe die Prüfung bestanden!", "Passei na prova!", "Sınavı geçtim!", "我考试通过了！", "Nimefaulu mtihani!", "Saya lulus ujian!", "میں امتحان میں پاس ہو گیا!", "試験に合格しました！"],
      ["I want to learn more.", "אני רוצה ללמוד עוד.", "أريد أن أتعلم أكثر.", "Я хочу узнать больше.", "Quiero aprender más.", "Je veux apprendre davantage.", "Ich möchte mehr lernen.", "Quero aprender mais.", "Daha fazla öğrenmek istiyorum.", "我想学更多。", "Nataka kujifunza zaidi.", "Saya ingin belajar lebih banyak.", "میں مزید سیکھنا چاہتا ہوں۔", "もっと学びたいです。"],
    ]),
  },
  {
    id: "phone",
    topic: "Phone conversations",
    description: "Calling, answering and leaving messages",
    emoji: "📞",
    color: "pack-pink",
    sentences: sentences([
      ["Hello, who is speaking?", "שלום, מי מדבר?", "مرحباً، من يتكلم؟", "Алло, кто говорит?", "Hola, ¿quién habla?", "Allô, qui est à l'appareil ?", "Hallo, wer spricht da?", "Alô, quem fala?", "Alo, kiminle görüşüyorum?", "喂，请问是哪位？", "Halo, nani anaongea?", "Halo, dengan siapa saya berbicara?", "ہیلو، کون بات کر رہا ہے؟", "もしもし、どちら様ですか？"],
      ["May I speak to Anna, please?", "אפשר לדבר עם אנה, בבקשה?", "هل يمكنني التحدث مع آنا من فضلك؟", "Можно поговорить с Анной?", "¿Puedo hablar con Anna, por favor?", "Puis-je parler à Anna, s'il vous plaît ?", "Kann ich bitte mit Anna sprechen?", "Posso falar com a Anna, por favor?", "Anna ile görüşebilir miyim, lütfen?", "请问我可以和安娜通话吗？", "Naweza kuongea na Anna, tafadhali?", "Bisa bicara dengan Anna?", "کیا میں اینا سے بات کر سکتا ہوں؟", "アンナさんをお願いします。"],
      ["Just a moment, please.", "רק רגע, בבקשה.", "لحظة من فضلك.", "Одну минуту, пожалуйста.", "Un momento, por favor.", "Un instant, s'il vous plaît.", "Einen Moment, bitte.", "Um momento, por favor.", "Bir dakika, lütfen.", "请稍等。", "Subiri kidogo, tafadhali.", "Mohon tunggu sebentar.", "ایک منٹ ٹھہریں۔", "少々お待ちください。"],
      ["She is not here right now.", "היא לא כאן כרגע.", "هي ليست هنا الآن.", "Её сейчас нет.", "Ella no está aquí ahora.", "Elle n'est pas là pour le moment.", "Sie ist gerade nicht da.", "Ela não está aqui agora.", "Şu anda burada değil.", "她现在不在。", "Hayupo hapa sasa hivi.", "Dia sedang tidak ada di sini.", "وہ اس وقت یہاں نہیں ہیں۔", "彼女は今いません。"],
      ["Can I leave a message?", "אפשר להשאיר הודעה?", "هل يمكنني ترك رسالة؟", "Можно оставить сообщение?", "¿Puedo dejar un mensaje?", "Puis-je laisser un message ?", "Kann ich eine Nachricht hinterlassen?", "Posso deixar um recado?", "Mesaj bırakabilir miyim?", "我可以留言吗？", "Naweza kuacha ujumbe?", "Boleh saya titip pesan?", "کیا میں پیغام چھوڑ سکتا ہوں؟", "伝言をお願いできますか？"],
      ["Please call me back.", "בבקשה תחזור אליי.", "اتصل بي لاحقاً من فضلك.", "Перезвоните мне, пожалуйста.", "Por favor, devuélveme la llamada.", "Rappelez-moi, s'il vous plaît.", "Bitte rufen Sie mich zurück.", "Por favor, me ligue de volta.", "Lütfen beni geri arayın.", "请给我回电话。", "Tafadhali nipigie tena.", "Tolong telepon saya kembali.", "براہِ کرم مجھے واپس کال کریں۔", "折り返し電話をください。"],
      ["What is your phone number?", "מה מספר הטלפון שלך?", "ما رقم هاتفك؟", "Какой у тебя номер телефона?", "¿Cuál es tu número de teléfono?", "Quel est ton numéro de téléphone ?", "Wie ist deine Telefonnummer?", "Qual é o seu número de telefone?", "Telefon numaran ne?", "你的电话号码是多少？", "Namba yako ya simu ni ipi?", "Berapa nomor teleponmu?", "آپ کا فون نمبر کیا ہے؟", "電話番号は何番ですか？"],
      ["I cannot hear you.", "אני לא שומע אותך.", "لا أستطيع سماعك.", "Я тебя не слышу.", "No te oigo.", "Je ne t'entends pas.", "Ich kann dich nicht hören.", "Não consigo te ouvir.", "Seni duyamıyorum.", "我听不见你说话。", "Sikusikii.", "Saya tidak bisa mendengar kamu.", "مجھے آپ کی آواز نہیں آ رہی۔", "聞こえません。"],
      ["The line is busy.", "הקו תפוס.", "الخط مشغول.", "Линия занята.", "La línea está ocupada.", "La ligne est occupée.", "Die Leitung ist besetzt.", "A linha está ocupada.", "Hat meşgul.", "电话占线。", "Simu inatumika.", "Salurannya sibuk.", "لائن مصروف ہے۔", "話し中です。"],
      ["I will call you later.", "אתקשר אליך אחר כך.", "سأتصل بك لاحقاً.", "Я позвоню тебе позже.", "Te llamo más tarde.", "Je t'appelle plus tard.", "Ich rufe dich später an.", "Eu te ligo mais tarde.", "Seni sonra ararım.", "我晚点给你打电话。", "Nitakupigia baadaye.", "Saya akan telepon kamu nanti.", "میں آپ کو بعد میں کال کروں گا۔", "後で電話します。"],
      ["Sorry, I have the wrong number.", "סליחה, טעיתי במספר.", "آسف، الرقم خطأ.", "Извините, я ошибся номером.", "Perdón, me equivoqué de número.", "Désolé, j'ai fait un faux numéro.", "Entschuldigung, ich habe mich verwählt.", "Desculpe, liguei para o número errado.", "Pardon, yanlış numara.", "对不起，我打错了。", "Samahani, nimekosea namba.", "Maaf, saya salah sambung.", "معاف کیجیے، غلط نمبر لگ گیا۔", "すみません、番号を間違えました。"],
      ["Please send me a message.", "בבקשה שלח לי הודעה.", "أرسل لي رسالة من فضلك.", "Пожалуйста, напиши мне сообщение.", "Por favor, envíame un mensaje.", "Envoie-moi un message, s'il te plaît.", "Bitte schick mir eine Nachricht.", "Por favor, me mande uma mensagem.", "Lütfen bana mesaj gönder.", "请给我发消息。", "Tafadhali nitumie ujumbe.", "Tolong kirimi saya pesan.", "براہِ کرم مجھے میسج بھیج دیں۔", "メッセージを送ってください。"],
      ["My battery is low.", "הסוללה שלי חלשה.", "بطاريتي ضعيفة.", "У меня садится батарея.", "Tengo poca batería.", "Ma batterie est faible.", "Mein Akku ist fast leer.", "Minha bateria está fraca.", "Şarjım az.", "我的手机快没电了。", "Betri yangu inaisha.", "Baterai saya hampir habis.", "میری بیٹری کم ہے۔", "電池が少なくなっています。"],
      ["Thank you for calling.", "תודה שהתקשרת.", "شكراً على اتصالك.", "Спасибо за звонок.", "Gracias por llamar.", "Merci d'avoir appelé.", "Danke für Ihren Anruf.", "Obrigado por ligar.", "Aradığınız için teşekkürler.", "谢谢你的来电。", "Asante kwa kupiga simu.", "Terima kasih sudah menelepon.", "کال کرنے کا شکریہ۔", "お電話ありがとうございます。"],
      ["Talk to you soon!", "נדבר בקרוב!", "نتحدث قريباً!", "До связи!", "¡Hablamos pronto!", "À bientôt !", "Bis bald!", "Até logo, a gente se fala!", "Yakında konuşuruz!", "回头聊！", "Tutaongea hivi karibuni!", "Sampai bicara lagi!", "جلد بات ہوگی!", "また話しましょう！"],
    ]),
  },
  {
    id: "city",
    topic: "City conversations",
    description: "Asking the way and getting around town",
    emoji: "🏙️",
    color: "pack-coral",
    sentences: sentences([
      ["Excuse me, where is the bank?", "סליחה, איפה הבנק?", "عفواً، أين البنك؟", "Извините, где банк?", "Disculpe, ¿dónde está el banco?", "Excusez-moi, où est la banque ?", "Entschuldigung, wo ist die Bank?", "Com licença, onde fica o banco?", "Affedersiniz, banka nerede?", "请问，银行在哪里？", "Samahani, benki iko wapi?", "Permisi, di mana banknya?", "معاف کیجیے، بینک کہاں ہے؟", "すみません、銀行はどこですか？"],
      ["Go straight ahead.", "לך ישר.", "اذهب مباشرة إلى الأمام.", "Идите прямо.", "Siga todo recto.", "Allez tout droit.", "Gehen Sie geradeaus.", "Siga em frente.", "Dümdüz gidin.", "一直往前走。", "Nenda moja kwa moja.", "Jalan lurus saja.", "سیدھے چلتے جائیں۔", "まっすぐ行ってください。"],
      ["Turn right at the traffic light.", "פנה ימינה ברמזור.", "انعطف يميناً عند إشارة المرور.", "Поверните направо на светофоре.", "Gire a la derecha en el semáforo.", "Tournez à droite au feu.", "Biegen Sie an der Ampel rechts ab.", "Vire à direita no semáforo.", "Trafik ışığından sağa dönün.", "在红绿灯处右转。", "Pinda kulia kwenye taa za barabarani.", "Belok kanan di lampu lalu lintas.", "ٹریفک سگنل سے دائیں مڑیں۔", "信号を右に曲がってください。"],
      ["It is next to the supermarket.", "זה ליד הסופרמרקט.", "إنه بجانب السوبرماركت.", "Это рядом с супермаркетом.", "Está al lado del supermercado.", "C'est à côté du supermarché.", "Es ist neben dem Supermarkt.", "Fica ao lado do supermercado.", "Süpermarketin yanında.", "它在超市旁边。", "Iko karibu na duka kuu.", "Letaknya di sebelah supermarket.", "یہ سپر مارکیٹ کے ساتھ ہے۔", "スーパーの隣です。"],
      ["It is across the street.", "זה מעבר לרחוב.", "إنه في الجهة المقابلة من الشارع.", "Это через дорогу.", "Está al otro lado de la calle.", "C'est de l'autre côté de la rue.", "Es ist auf der anderen Straßenseite.", "Fica do outro lado da rua.", "Caddenin karşısında.", "它在马路对面。", "Iko ng'ambo ya barabara.", "Letaknya di seberang jalan.", "یہ سڑک کے اس پار ہے۔", "道の向こう側です。"],
      ["How long does it take to walk?", "כמה זמן לוקח ללכת ברגל?", "كم يستغرق المشي؟", "Сколько идти пешком?", "¿Cuánto se tarda andando?", "Combien de temps faut-il à pied ?", "Wie lange dauert es zu Fuß?", "Quanto tempo leva a pé?", "Yürüyerek ne kadar sürer?", "走路要多长时间？", "Inachukua muda gani kwa miguu?", "Berapa lama kalau jalan kaki?", "پیدل کتنا وقت لگتا ہے؟", "歩いてどのくらいかかりますか？"],
      ["Is there a bus stop near here?", "יש תחנת אוטובוס קרוב לכאן?", "هل يوجد موقف حافلات قريب من هنا؟", "Здесь рядом есть автобусная остановка?", "¿Hay una parada de autobús cerca de aquí?", "Y a-t-il un arrêt de bus près d'ici ?", "Gibt es hier in der Nähe eine Bushaltestelle?", "Tem um ponto de ônibus aqui perto?", "Buralarda otobüs durağı var mı?", "这附近有公交车站吗？", "Je, kuna kituo cha basi karibu na hapa?", "Apakah ada halte bus di dekat sini?", "کیا یہاں قریب کوئی بس اسٹاپ ہے؟", "この近くにバス停はありますか？"],
      ["Which bus goes to the city center?", "איזה אוטובוס נוסע למרכז העיר?", "أي حافلة تذهب إلى وسط المدينة؟", "Какой автобус идёт в центр города?", "¿Qué autobús va al centro de la ciudad?", "Quel bus va au centre-ville ?", "Welcher Bus fährt ins Stadtzentrum?", "Qual ônibus vai para o centro da cidade?", "Hangi otobüs şehir merkezine gidiyor?", "哪路公交车去市中心？", "Basi lipi linaenda katikati ya mji?", "Bus mana yang ke pusat kota?", "کون سی بس شہر کے مرکز جاتی ہے؟", "どのバスが市内中心部に行きますか？"],
      ["Where can I buy a ticket?", "איפה אפשר לקנות כרטיס?", "أين يمكنني شراء تذكرة؟", "Где можно купить билет?", "¿Dónde puedo comprar un billete?", "Où puis-je acheter un billet ?", "Wo kann ich eine Fahrkarte kaufen?", "Onde posso comprar uma passagem?", "Nereden bilet alabilirim?", "我在哪里可以买票？", "Naweza kununua tiketi wapi?", "Di mana saya bisa membeli tiket?", "میں ٹکٹ کہاں سے خرید سکتا ہوں؟", "切符はどこで買えますか？"],
      ["I am looking for this address.", "אני מחפש את הכתובת הזאת.", "أبحث عن هذا العنوان.", "Я ищу этот адрес.", "Estoy buscando esta dirección.", "Je cherche cette adresse.", "Ich suche diese Adresse.", "Estou procurando este endereço.", "Bu adresi arıyorum.", "我在找这个地址。", "Ninatafuta anwani hii.", "Saya sedang mencari alamat ini.", "میں یہ پتا ڈھونڈ رہا ہوں۔", "この住所を探しています。"],
      ["Is it open today?", "זה פתוח היום?", "هل هو مفتوح اليوم؟", "Сегодня открыто?", "¿Está abierto hoy?", "Est-ce ouvert aujourd'hui ?", "Ist es heute geöffnet?", "Está aberto hoje?", "Bugün açık mı?", "今天开门吗？", "Je, pamefunguliwa leo?", "Apakah hari ini buka?", "کیا یہ آج کھلا ہے؟", "今日は開いていますか？"],
      ["Where is the nearest toilet?", "איפה השירותים הקרובים?", "أين أقرب حمام؟", "Где ближайший туалет?", "¿Dónde está el baño más cercano?", "Où sont les toilettes les plus proches ?", "Wo ist die nächste Toilette?", "Onde fica o banheiro mais próximo?", "En yakın tuvalet nerede?", "最近的洗手间在哪里？", "Choo cha karibu kiko wapi?", "Di mana toilet terdekat?", "قریب ترین ٹوائلٹ کہاں ہے؟", "一番近いトイレはどこですか？"],
      ["It is five minutes from here.", "זה חמש דקות מכאן.", "إنه على بعد خمس دقائق من هنا.", "Это в пяти минутах отсюда.", "Está a cinco minutos de aquí.", "C'est à cinq minutes d'ici.", "Es ist fünf Minuten von hier.", "Fica a cinco minutos daqui.", "Buradan beş dakika uzaklıkta.", "离这里五分钟。", "Ni dakika tano kutoka hapa.", "Lima menit dari sini.", "یہ یہاں سے پانچ منٹ کے فاصلے پر ہے۔", "ここから五分です。"],
      ["Can I park here?", "אפשר לחנות כאן?", "هل يمكنني ركن السيارة هنا؟", "Здесь можно припарковаться?", "¿Puedo aparcar aquí?", "Puis-je me garer ici ?", "Kann ich hier parken?", "Posso estacionar aqui?", "Buraya park edebilir miyim?", "我可以在这里停车吗？", "Naweza kuegesha gari hapa?", "Boleh saya parkir di sini?", "کیا میں یہاں گاڑی کھڑی کر سکتا ہوں؟", "ここに駐車してもいいですか？"],
      ["Thank you for the directions.", "תודה על ההכוונה.", "شكراً على الإرشادات.", "Спасибо, что подсказали дорогу.", "Gracias por las indicaciones.", "Merci pour les indications.", "Danke für die Wegbeschreibung.", "Obrigado pelas indicações.", "Yol tarifi için teşekkürler.", "谢谢你给我指路。", "Asante kwa kunielekeza.", "Terima kasih atas petunjuknya.", "راستہ بتانے کا شکریہ۔", "道を教えてくれてありがとう。"],
    ]),
  },
  {
    id: "time",
    topic: "Time conversations",
    description: "Hours, days and making plans",
    emoji: "⏰",
    color: "pack-sky",
    sentences: sentences([
      ["What time is it?", "מה השעה?", "كم الساعة؟", "Который час?", "¿Qué hora es?", "Quelle heure est-il ?", "Wie spät ist es?", "Que horas são?", "Saat kaç?", "现在几点了？", "Ni saa ngapi?", "Jam berapa sekarang?", "کیا وقت ہوا ہے؟", "今何時ですか？"],
      ["It is half past three.", "השעה שלוש וחצי.", "الساعة الثالثة والنصف.", "Сейчас половина четвёртого.", "Son las tres y media.", "Il est trois heures et demie.", "Es ist halb vier.", "São três e meia.", "Saat üç buçuk.", "现在三点半。", "Ni saa tisa na nusu.", "Sekarang jam setengah empat.", "ساڑھے تین بجے ہیں۔", "三時半です。"],
      ["What day is it today?", "איזה יום היום?", "ما اليوم؟", "Какой сегодня день?", "¿Qué día es hoy?", "Quel jour sommes-nous ?", "Welcher Tag ist heute?", "Que dia é hoje?", "Bugün günlerden ne?", "今天星期几？", "Leo ni siku gani?", "Hari ini hari apa?", "آج کون سا دن ہے؟", "今日は何曜日ですか？"],
      ["Today is Monday.", "היום יום שני.", "اليوم هو الاثنين.", "Сегодня понедельник.", "Hoy es lunes.", "Aujourd'hui, c'est lundi.", "Heute ist Montag.", "Hoje é segunda-feira.", "Bugün pazartesi.", "今天是星期一。", "Leo ni Jumatatu.", "Hari ini hari Senin.", "آج پیر ہے۔", "今日は月曜日です。"],
      ["See you next week.", "נתראה בשבוע הבא.", "أراك الأسبوع القادم.", "Увидимся на следующей неделе.", "Nos vemos la semana que viene.", "À la semaine prochaine.", "Bis nächste Woche.", "Até a semana que vem.", "Gelecek hafta görüşürüz.", "下周见。", "Tuonane wiki ijayo.", "Sampai jumpa minggu depan.", "اگلے ہفتے ملتے ہیں۔", "また来週。"],
      ["I am late, sorry.", "אני מאחר, סליחה.", "أنا متأخر، آسف.", "Извините, я опоздал.", "Llego tarde, lo siento.", "Je suis en retard, désolé.", "Ich bin spät dran, Entschuldigung.", "Estou atrasado, desculpe.", "Geç kaldım, özür dilerim.", "对不起，我迟到了。", "Nimechelewa, samahani.", "Maaf, saya terlambat.", "معاف کیجیے، مجھے دیر ہو گئی۔", "遅れてすみません。"],
      ["I wake up at six o'clock.", "אני מתעורר בשש.", "أستيقظ في الساعة السادسة.", "Я просыпаюсь в шесть часов.", "Me despierto a las seis.", "Je me réveille à six heures.", "Ich wache um sechs Uhr auf.", "Eu acordo às seis horas.", "Saat altıda uyanırım.", "我六点起床。", "Ninaamka saa kumi na mbili asubuhi.", "Saya bangun jam enam.", "میں چھ بجے اٹھتا ہوں۔", "六時に起きます。"],
      ["When is your birthday?", "מתי יום ההולדת שלך?", "متى عيد ميلادك؟", "Когда у тебя день рождения?", "¿Cuándo es tu cumpleaños?", "C'est quand, ton anniversaire ?", "Wann hast du Geburtstag?", "Quando é o seu aniversário?", "Doğum günün ne zaman?", "你的生日是什么时候？", "Siku yako ya kuzaliwa ni lini?", "Kapan ulang tahunmu?", "آپ کی سالگرہ کب ہے؟", "誕生日はいつですか？"],
      ["My birthday is in May.", "יום ההולדת שלי בחודש מאי.", "عيد ميلادي في شهر مايو.", "Мой день рождения в мае.", "Mi cumpleaños es en mayo.", "Mon anniversaire est en mai.", "Ich habe im Mai Geburtstag.", "Meu aniversário é em maio.", "Doğum günüm mayısta.", "我的生日在五月。", "Siku yangu ya kuzaliwa ni mwezi Mei.", "Ulang tahun saya di bulan Mei.", "میری سالگرہ مئی میں ہے۔", "私の誕生日は五月です。"],
      ["The shop opens at nine.", "החנות נפתחת בתשע.", "المتجر يفتح في الساعة التاسعة.", "Магазин открывается в девять.", "La tienda abre a las nueve.", "Le magasin ouvre à neuf heures.", "Das Geschäft öffnet um neun.", "A loja abre às nove.", "Dükkân dokuzda açılıyor.", "商店九点开门。", "Duka linafunguliwa saa tatu.", "Tokonya buka jam sembilan.", "دکان نو بجے کھلتی ہے۔", "店は九時に開きます。"],
      ["I will be there in ten minutes.", "אהיה שם בעוד עשר דקות.", "سأكون هناك خلال عشر دقائق.", "Я буду там через десять минут.", "Estaré allí en diez minutos.", "J'y serai dans dix minutes.", "Ich bin in zehn Minuten da.", "Estarei aí em dez minutos.", "On dakika içinde orada olurum.", "我十分钟后到。", "Nitafika baada ya dakika kumi.", "Saya akan tiba dalam sepuluh menit.", "میں دس منٹ میں پہنچ جاؤں گا۔", "十分で着きます。"],
      ["We met yesterday.", "נפגשנו אתמול.", "التقينا أمس.", "Мы встречались вчера.", "Nos conocimos ayer.", "Nous nous sommes rencontrés hier.", "Wir haben uns gestern getroffen.", "Nós nos encontramos ontem.", "Dün tanıştık.", "我们昨天见过面。", "Tulikutana jana.", "Kami bertemu kemarin.", "ہم کل ملے تھے۔", "昨日会いました。"],
      ["I am free tomorrow afternoon.", "אני פנוי מחר אחר הצהריים.", "أنا متفرغ غداً بعد الظهر.", "Я свободен завтра после обеда.", "Estoy libre mañana por la tarde.", "Je suis libre demain après-midi.", "Ich habe morgen Nachmittag Zeit.", "Estou livre amanhã à tarde.", "Yarın öğleden sonra müsaitim.", "我明天下午有空。", "Nina nafasi kesho mchana.", "Saya ada waktu besok sore.", "میں کل دوپہر فارغ ہوں۔", "明日の午後は空いています。"],
      ["How long will it take?", "כמה זמן זה ייקח?", "كم سيستغرق ذلك؟", "Сколько времени это займёт?", "¿Cuánto tiempo tardará?", "Combien de temps ça va prendre ?", "Wie lange wird es dauern?", "Quanto tempo vai levar?", "Ne kadar sürecek?", "需要多长时间？", "Itachukua muda gani?", "Berapa lama waktunya?", "اس میں کتنا وقت لگے گا؟", "どのくらいかかりますか？"],
      ["It is time to go.", "הגיע הזמן ללכת.", "حان وقت الذهاب.", "Пора идти.", "Es hora de irse.", "Il est temps de partir.", "Es ist Zeit zu gehen.", "Está na hora de ir.", "Gitme zamanı geldi.", "该走了。", "Ni wakati wa kuondoka.", "Sudah waktunya pergi.", "جانے کا وقت ہو گیا ہے۔", "もう行く時間です。"],
    ]),
  },
  {
    id: "weather",
    topic: "Weather conversations",
    description: "Sun, rain and the four seasons",
    emoji: "🌦️",
    color: "pack-teal",
    sentences: sentences([
      ["What is the weather like today?", "איך מזג האוויר היום?", "كيف الطقس اليوم؟", "Какая сегодня погода?", "¿Qué tiempo hace hoy?", "Quel temps fait-il aujourd'hui ?", "Wie ist das Wetter heute?", "Como está o tempo hoje?", "Bugün hava nasıl?", "今天天气怎么样？", "Hali ya hewa ikoje leo?", "Bagaimana cuaca hari ini?", "آج موسم کیسا ہے؟", "今日の天気はどうですか？"],
      ["It is very hot.", "חם מאוד.", "الجو حار جداً.", "Очень жарко.", "Hace mucho calor.", "Il fait très chaud.", "Es ist sehr heiß.", "Está muito quente.", "Hava çok sıcak.", "天气很热。", "Kuna joto sana.", "Cuacanya sangat panas.", "بہت گرمی ہے۔", "とても暑いです。"],
      ["It is cold outside.", "קר בחוץ.", "الجو بارد في الخارج.", "На улице холодно.", "Hace frío afuera.", "Il fait froid dehors.", "Draußen ist es kalt.", "Está frio lá fora.", "Dışarısı soğuk.", "外面很冷。", "Kuna baridi nje.", "Di luar dingin.", "باہر سردی ہے۔", "外は寒いです。"],
      ["It is raining.", "יורד גשם.", "إنها تمطر.", "Идёт дождь.", "Está lloviendo.", "Il pleut.", "Es regnet.", "Está chovendo.", "Yağmur yağıyor.", "下雨了。", "Mvua inanyesha.", "Sedang hujan.", "بارش ہو رہی ہے۔", "雨が降っています。"],
      ["Take an umbrella.", "קח מטרייה.", "خذ مظلة.", "Возьми зонт.", "Lleva un paraguas.", "Prends un parapluie.", "Nimm einen Regenschirm mit.", "Leve um guarda-chuva.", "Şemsiye al.", "带把伞吧。", "Chukua mwavuli.", "Bawalah payung.", "چھتری لے لیں۔", "傘を持って行ってください。"],
      ["It is snowing.", "יורד שלג.", "الثلج يتساقط.", "Идёт снег.", "Está nevando.", "Il neige.", "Es schneit.", "Está nevando.", "Kar yağıyor.", "下雪了。", "Theluji inaanguka.", "Sedang turun salju.", "برف باری ہو رہی ہے۔", "雪が降っています。"],
      ["The sun is shining.", "השמש זורחת.", "الشمس مشرقة.", "Светит солнце.", "Brilla el sol.", "Le soleil brille.", "Die Sonne scheint.", "O sol está brilhando.", "Güneş parlıyor.", "阳光明媚。", "Jua linawaka.", "Matahari bersinar.", "سورج چمک رہا ہے۔", "太陽が輝いています。"],
      ["It is windy today.", "יש רוח היום.", "الجو عاصف اليوم.", "Сегодня ветрено.", "Hoy hace viento.", "Il y a du vent aujourd'hui.", "Heute ist es windig.", "Está ventando hoje.", "Bugün hava rüzgârlı.", "今天风很大。", "Kuna upepo leo.", "Hari ini berangin.", "آج ہوا چل رہی ہے۔", "今日は風が強いです。"],
      ["I like summer.", "אני אוהב את הקיץ.", "أحب الصيف.", "Я люблю лето.", "Me gusta el verano.", "J'aime l'été.", "Ich mag den Sommer.", "Eu gosto do verão.", "Yazı severim.", "我喜欢夏天。", "Ninapenda majira ya joto.", "Saya suka musim panas.", "مجھے گرمیاں پسند ہیں۔", "夏が好きです。"],
      ["Winter is my favorite season.", "החורף הוא העונה האהובה עליי.", "الشتاء هو فصلي المفضل.", "Зима — моё любимое время года.", "El invierno es mi estación favorita.", "L'hiver est ma saison préférée.", "Der Winter ist meine Lieblingsjahreszeit.", "O inverno é a minha estação favorita.", "Kış en sevdiğim mevsim.", "冬天是我最喜欢的季节。", "Majira ya baridi ndiyo ninayoyapenda zaidi.", "Musim dingin adalah musim favorit saya.", "سردی میرا پسندیدہ موسم ہے۔", "冬は一番好きな季節です。"],
      ["It will rain tomorrow.", "מחר ירד גשם.", "ستمطر غداً.", "Завтра будет дождь.", "Mañana va a llover.", "Il va pleuvoir demain.", "Morgen wird es regnen.", "Vai chover amanhã.", "Yarın yağmur yağacak.", "明天会下雨。", "Kesho mvua itanyesha.", "Besok akan hujan.", "کل بارش ہوگی۔", "明日は雨が降ります。"],
      ["Put on a warm coat.", "תלבש מעיל חם.", "البس معطفاً دافئاً.", "Надень тёплое пальто.", "Ponte un abrigo.", "Mets un manteau chaud.", "Zieh einen warmen Mantel an.", "Vista um casaco quente.", "Kalın bir mont giy.", "穿上暖和的外套。", "Vaa koti la joto.", "Pakailah jaket yang hangat.", "گرم کوٹ پہن لیں۔", "暖かいコートを着てください。"],
      ["The sky is cloudy.", "השמיים מעוננים.", "السماء غائمة.", "Небо облачное.", "El cielo está nublado.", "Le ciel est nuageux.", "Der Himmel ist bewölkt.", "O céu está nublado.", "Gökyüzü bulutlu.", "天空多云。", "Anga lina mawingu.", "Langitnya berawan.", "آسمان پر بادل ہیں۔", "空は曇っています。"],
      ["What a beautiful day!", "איזה יום יפה!", "يا له من يوم جميل!", "Какой прекрасный день!", "¡Qué día tan bonito!", "Quelle belle journée !", "Was für ein schöner Tag!", "Que dia lindo!", "Ne güzel bir gün!", "多么美好的一天！", "Siku nzuri kama nini!", "Hari yang indah sekali!", "کتنا خوبصورت دن ہے!", "なんていい日でしょう！"],
      ["Spring is coming.", "האביב מגיע.", "الربيع قادم.", "Скоро весна.", "Ya viene la primavera.", "Le printemps arrive.", "Der Frühling kommt.", "A primavera está chegando.", "Bahar geliyor.", "春天快到了。", "Majira ya kuchipua yanakuja.", "Musim semi akan tiba.", "بہار آ رہی ہے۔", "春が来ます。"],
    ]),
  },
  {
    id: "hobbies",
    topic: "Hobbies conversations",
    description: "Sports, music and free time",
    emoji: "⚽",
    color: "pack-sun",
    sentences: sentences([
      ["What is your hobby?", "מה התחביב שלך?", "ما هي هوايتك؟", "Какое у тебя хобби?", "¿Cuál es tu pasatiempo?", "Quel est ton passe-temps ?", "Was ist dein Hobby?", "Qual é o seu hobby?", "Hobin ne?", "你的爱好是什么？", "Unapenda kufanya nini wakati wa mapumziko?", "Apa hobimu?", "آپ کا مشغلہ کیا ہے؟", "趣味は何ですか？"],
      ["I like playing football.", "אני אוהב לשחק כדורגל.", "أحب لعب كرة القدم.", "Я люблю играть в футбол.", "Me gusta jugar al fútbol.", "J'aime jouer au football.", "Ich spiele gern Fußball.", "Gosto de jogar futebol.", "Futbol oynamayı severim.", "我喜欢踢足球。", "Ninapenda kucheza mpira wa miguu.", "Saya suka bermain sepak bola.", "مجھے فٹ بال کھیلنا پسند ہے۔", "サッカーをするのが好きです。"],
      ["I go running every morning.", "אני רץ כל בוקר.", "أركض كل صباح.", "Я бегаю каждое утро.", "Salgo a correr todas las mañanas.", "Je cours tous les matins.", "Ich gehe jeden Morgen laufen.", "Eu corro todas as manhãs.", "Her sabah koşuya çıkarım.", "我每天早上跑步。", "Ninakimbia kila asubuhi.", "Saya lari setiap pagi.", "میں ہر صبح دوڑنے جاتا ہوں۔", "毎朝走っています。"],
      ["Do you play any sports?", "אתה עוסק בספורט?", "هل تمارس أي رياضة؟", "Ты занимаешься спортом?", "¿Practicas algún deporte?", "Tu fais du sport ?", "Treibst du Sport?", "Você pratica algum esporte?", "Spor yapıyor musun?", "你做什么运动吗？", "Je, unacheza mchezo wowote?", "Apakah kamu berolahraga?", "کیا آپ کوئی کھیل کھیلتے ہیں؟", "何かスポーツをしますか？"],
      ["I like reading books.", "אני אוהב לקרוא ספרים.", "أحب قراءة الكتب.", "Я люблю читать книги.", "Me gusta leer libros.", "J'aime lire des livres.", "Ich lese gern Bücher.", "Gosto de ler livros.", "Kitap okumayı severim.", "我喜欢看书。", "Ninapenda kusoma vitabu.", "Saya suka membaca buku.", "مجھے کتابیں پڑھنا پسند ہے۔", "本を読むのが好きです。"],
      ["I can swim.", "אני יודע לשחות.", "أستطيع السباحة.", "Я умею плавать.", "Sé nadar.", "Je sais nager.", "Ich kann schwimmen.", "Eu sei nadar.", "Yüzme biliyorum.", "我会游泳。", "Ninaweza kuogelea.", "Saya bisa berenang.", "مجھے تیرنا آتا ہے۔", "泳げます。"],
      ["Let's go for a walk.", "בוא נצא לטיול.", "لنذهب في نزهة.", "Пойдём погуляем.", "Vamos a dar un paseo.", "Allons nous promener.", "Lass uns spazieren gehen.", "Vamos dar um passeio.", "Hadi yürüyüşe çıkalım.", "我们去散步吧。", "Twende tukatembee.", "Ayo jalan-jalan.", "آئیں چہل قدمی کرتے ہیں۔", "散歩に行きましょう。"],
      ["I like to cook.", "אני אוהב לבשל.", "أحب الطبخ.", "Я люблю готовить.", "Me gusta cocinar.", "J'aime cuisiner.", "Ich koche gern.", "Gosto de cozinhar.", "Yemek yapmayı severim.", "我喜欢做饭。", "Ninapenda kupika.", "Saya suka memasak.", "مجھے کھانا پکانا پسند ہے۔", "料理が好きです。"],
      ["Who is your favorite singer?", "מי הזמר האהוב עליך?", "من هو مغنيك المفضل؟", "Кто твой любимый певец?", "¿Quién es tu cantante favorito?", "Qui est ton chanteur préféré ?", "Wer ist dein Lieblingssänger?", "Quem é o seu cantor favorito?", "En sevdiğin şarkıcı kim?", "你最喜欢的歌手是谁？", "Mwimbaji unayempenda zaidi ni nani?", "Siapa penyanyi favoritmu?", "آپ کا پسندیدہ گلوکار کون ہے؟", "好きな歌手は誰ですか？"],
      ["I play the guitar.", "אני מנגן בגיטרה.", "أعزف على الجيتار.", "Я играю на гитаре.", "Toco la guitarra.", "Je joue de la guitare.", "Ich spiele Gitarre.", "Eu toco violão.", "Gitar çalıyorum.", "我弹吉他。", "Ninapiga gitaa.", "Saya bermain gitar.", "میں گٹار بجاتا ہوں۔", "ギターを弾きます。"],
      ["Do you want to play with us?", "אתה רוצה לשחק איתנו?", "هل تريد أن تلعب معنا؟", "Хочешь поиграть с нами?", "¿Quieres jugar con nosotros?", "Tu veux jouer avec nous ?", "Willst du mit uns spielen?", "Quer jogar com a gente?", "Bizimle oynamak ister misin?", "你想和我们一起玩吗？", "Unataka kucheza nasi?", "Mau main bersama kami?", "کیا آپ ہمارے ساتھ کھیلنا چاہتے ہیں؟", "一緒に遊びませんか？"],
      ["We won the game!", "ניצחנו במשחק!", "فزنا بالمباراة!", "Мы выиграли игру!", "¡Ganamos el partido!", "Nous avons gagné le match !", "Wir haben das Spiel gewonnen!", "Ganhamos o jogo!", "Maçı kazandık!", "我们赢了比赛！", "Tumeshinda mchezo!", "Kami menang!", "ہم میچ جیت گئے!", "試合に勝ちました！"],
      ["I go to the gym twice a week.", "אני הולך לחדר כושר פעמיים בשבוע.", "أذهب إلى النادي الرياضي مرتين في الأسبوع.", "Я хожу в спортзал два раза в неделю.", "Voy al gimnasio dos veces por semana.", "Je vais à la salle de sport deux fois par semaine.", "Ich gehe zweimal pro Woche ins Fitnessstudio.", "Vou à academia duas vezes por semana.", "Haftada iki kez spor salonuna giderim.", "我每周去两次健身房。", "Ninaenda kwenye mazoezi mara mbili kwa wiki.", "Saya pergi ke gym dua kali seminggu.", "میں ہفتے میں دو بار جم جاتا ہوں۔", "週に二回ジムに行きます。"],
      ["I enjoy taking photos.", "אני נהנה לצלם תמונות.", "أستمتع بالتقاط الصور.", "Мне нравится фотографировать.", "Me gusta hacer fotos.", "J'aime prendre des photos.", "Ich fotografiere gern.", "Gosto de tirar fotos.", "Fotoğraf çekmekten hoşlanırım.", "我喜欢拍照。", "Ninafurahia kupiga picha.", "Saya senang memotret.", "مجھے تصویریں کھینچنا اچھا لگتا ہے۔", "写真を撮るのが好きです。"],
      ["I like to dance.", "אני אוהב לרקוד.", "أحب الرقص.", "Я люблю танцевать.", "Me gusta bailar.", "J'aime danser.", "Ich tanze gern.", "Gosto de dançar.", "Dans etmeyi severim.", "我喜欢跳舞。", "Ninapenda kucheza dansi.", "Saya suka menari.", "مجھے رقص کرنا پسند ہے۔", "踊るのが好きです。"],
    ]),
  },
];

/** The first pack is free; every later pack costs PACK_PRICE_USD. */
export function packPrice(index: number): number {
  return index === 0 ? 0 : PACK_PRICE_USD;
}

export function isPackUnlocked(index: number, purchasedPackIds: readonly string[]): boolean {
  if (packPrice(index) === 0) return true;
  const pack = PACKS[index];
  return pack !== undefined && purchasedPackIds.includes(pack.id);
}

/** The pack shown as a locked card after the sentences of pack `index`, if the next one isn't bought. */
export function nextLockedPack(index: number, purchasedPackIds: readonly string[]): Pack | undefined {
  const next = PACKS[index + 1];
  return next !== undefined && !isPackUnlocked(index + 1, purchasedPackIds) ? next : undefined;
}
