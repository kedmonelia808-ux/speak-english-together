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
