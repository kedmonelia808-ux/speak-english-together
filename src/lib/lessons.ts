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
] as const;

export type Language = (typeof LANGUAGES)[number];
export type LanguageCode = Language["code"];

export function findLanguage(code: string | undefined): Language | undefined {
  return LANGUAGES.find((l) => l.code === code);
}

/** One sentence: English, then Hebrew, Arabic, Russian, Spanish, French, German, Portuguese, Turkish. */
type Row = readonly [string, string, string, string, string, string, string, string, string];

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
  return rows.map(([en, he, ar, ru, es, fr, de, pt, tr]) => ({
    en,
    translations: { he, ar, ru, es, fr, de, pt, tr },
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
      ["Good morning!", "בוקר טוב!", "صباح الخير!", "Доброе утро!", "¡Buenos días!", "Bonjour !", "Guten Morgen!", "Bom dia!", "Günaydın!"],
      ["Did you sleep well?", "ישנת טוב?", "هل نمت جيداً؟", "Ты хорошо спал?", "¿Dormiste bien?", "Tu as bien dormi ?", "Hast du gut geschlafen?", "Você dormiu bem?", "İyi uyudun mu?"],
      ["Breakfast is ready.", "ארוחת הבוקר מוכנה.", "الفطور جاهز.", "Завтрак готов.", "El desayuno está listo.", "Le petit-déjeuner est prêt.", "Das Frühstück ist fertig.", "O café da manhã está pronto.", "Kahvaltı hazır."],
      ["What would you like to eat?", "מה תרצה לאכול?", "ماذا تريد أن تأكل؟", "Что ты хочешь поесть?", "¿Qué quieres comer?", "Qu'est-ce que tu veux manger ?", "Was möchtest du essen?", "O que você quer comer?", "Ne yemek istersin?"],
      ["Can you help me, please?", "אתה יכול לעזור לי, בבקשה?", "هل يمكنك مساعدتي من فضلك؟", "Ты можешь мне помочь, пожалуйста?", "¿Puedes ayudarme, por favor?", "Tu peux m'aider, s'il te plaît ?", "Kannst du mir bitte helfen?", "Você pode me ajudar, por favor?", "Bana yardım eder misin, lütfen?"],
      ["Where are my keys?", "איפה המפתחות שלי?", "أين مفاتيحي؟", "Где мои ключи?", "¿Dónde están mis llaves?", "Où sont mes clés ?", "Wo sind meine Schlüssel?", "Onde estão as minhas chaves?", "Anahtarlarım nerede?"],
      ["I am going to the kitchen.", "אני הולך למטבח.", "أنا ذاهب إلى المطبخ.", "Я иду на кухню.", "Voy a la cocina.", "Je vais à la cuisine.", "Ich gehe in die Küche.", "Vou para a cozinha.", "Mutfağa gidiyorum."],
      ["Please close the door.", "בבקשה סגור את הדלת.", "أغلق الباب من فضلك.", "Пожалуйста, закрой дверь.", "Por favor, cierra la puerta.", "Ferme la porte, s'il te plaît.", "Bitte mach die Tür zu.", "Por favor, feche a porta.", "Lütfen kapıyı kapat."],
      ["Dinner is at seven o'clock.", "ארוחת הערב בשעה שבע.", "العشاء في الساعة السابعة.", "Ужин в семь часов.", "La cena es a las siete.", "Le dîner est à sept heures.", "Das Abendessen ist um sieben Uhr.", "O jantar é às sete horas.", "Akşam yemeği saat yedide."],
      ["I need to clean my room.", "אני צריך לנקות את החדר שלי.", "يجب أن أنظف غرفتي.", "Мне нужно убрать свою комнату.", "Tengo que limpiar mi habitación.", "Je dois ranger ma chambre.", "Ich muss mein Zimmer aufräumen.", "Preciso limpar o meu quarto.", "Odamı temizlemem gerekiyor."],
      ["Can you turn off the light?", "אתה יכול לכבות את האור?", "هل يمكنك إطفاء الضوء؟", "Ты можешь выключить свет?", "¿Puedes apagar la luz?", "Tu peux éteindre la lumière ?", "Kannst du das Licht ausmachen?", "Você pode apagar a luz?", "Işığı kapatabilir misin?"],
      ["Let's watch a movie together.", "בוא נצפה בסרט ביחד.", "هيا نشاهد فيلماً معاً.", "Давай посмотрим фильм вместе.", "Veamos una película juntos.", "Regardons un film ensemble.", "Lass uns zusammen einen Film schauen.", "Vamos assistir a um filme juntos.", "Hadi birlikte film izleyelim."],
      ["I am tired today.", "אני עייף היום.", "أنا متعب اليوم.", "Я сегодня устал.", "Hoy estoy cansado.", "Je suis fatigué aujourd'hui.", "Ich bin heute müde.", "Estou cansado hoje.", "Bugün yorgunum."],
      ["Thank you for your help.", "תודה על העזרה.", "شكراً على مساعدتك.", "Спасибо за помощь.", "Gracias por tu ayuda.", "Merci pour ton aide.", "Danke für deine Hilfe.", "Obrigado pela sua ajuda.", "Yardımın için teşekkür ederim."],
      ["Good night, sleep well.", "לילה טוב, שינה ערבה.", "تصبح على خير، نوماً هنيئاً.", "Спокойной ночи, приятных снов.", "Buenas noches, que duermas bien.", "Bonne nuit, dors bien.", "Gute Nacht, schlaf gut.", "Boa noite, durma bem.", "İyi geceler, iyi uykular."],
    ]),
  },
  {
    id: "business",
    topic: "Business conversations",
    description: "Meetings, emails and working with people",
    emoji: "💼",
    color: "pack-sky",
    sentences: sentences([
      ["Nice to meet you.", "נעים להכיר.", "تشرفت بمعرفتك.", "Приятно познакомиться.", "Encantado de conocerte.", "Enchanté de vous rencontrer.", "Freut mich, Sie kennenzulernen.", "Prazer em conhecê-lo.", "Tanıştığımıza memnun oldum."],
      ["What do you do for work?", "במה אתה עובד?", "ما هو عملك؟", "Кем вы работаете?", "¿A qué te dedicas?", "Que faites-vous dans la vie ?", "Was machen Sie beruflich?", "Em que você trabalha?", "Ne iş yapıyorsunuz?"],
      ["I have a meeting at ten.", "יש לי פגישה בעשר.", "لدي اجتماع في الساعة العاشرة.", "У меня встреча в десять.", "Tengo una reunión a las diez.", "J'ai une réunion à dix heures.", "Ich habe um zehn Uhr ein Meeting.", "Tenho uma reunião às dez.", "Saat onda bir toplantım var."],
      ["Can we schedule a call?", "אפשר לקבוע שיחה?", "هل يمكننا تحديد موعد لمكالمة؟", "Мы можем назначить звонок?", "¿Podemos programar una llamada?", "Pouvons-nous planifier un appel ?", "Können wir ein Telefonat vereinbaren?", "Podemos agendar uma ligação?", "Bir görüşme ayarlayabilir miyiz?"],
      ["Please send me an email.", "בבקשה שלח לי אימייל.", "أرسل لي بريداً إلكترونياً من فضلك.", "Пожалуйста, отправьте мне письмо.", "Por favor, envíame un correo.", "Envoyez-moi un e-mail, s'il vous plaît.", "Bitte schicken Sie mir eine E-Mail.", "Por favor, envie-me um e-mail.", "Lütfen bana bir e-posta gönderin."],
      ["I will send the report today.", "אשלח את הדוח היום.", "سأرسل التقرير اليوم.", "Я отправлю отчёт сегодня.", "Enviaré el informe hoy.", "J'enverrai le rapport aujourd'hui.", "Ich schicke den Bericht heute.", "Vou enviar o relatório hoje.", "Raporu bugün göndereceğim."],
      ["What is the deadline?", "מהו המועד האחרון?", "ما هو الموعد النهائي؟", "Какой крайний срок?", "¿Cuál es la fecha límite?", "Quelle est la date limite ?", "Wann ist die Frist?", "Qual é o prazo?", "Son tarih ne zaman?"],
      ["Could you repeat that, please?", "אפשר לחזור על זה, בבקשה?", "هل يمكنك تكرار ذلك من فضلك؟", "Не могли бы вы повторить, пожалуйста?", "¿Podría repetirlo, por favor?", "Pourriez-vous répéter, s'il vous plaît ?", "Könnten Sie das bitte wiederholen?", "Poderia repetir, por favor?", "Tekrar eder misiniz, lütfen?"],
      ["I agree with you.", "אני מסכים איתך.", "أنا أتفق معك.", "Я с вами согласен.", "Estoy de acuerdo contigo.", "Je suis d'accord avec vous.", "Ich stimme Ihnen zu.", "Concordo com você.", "Size katılıyorum."],
      ["Let me check and get back to you.", "אבדוק ואחזור אליך.", "سأتحقق وأعود إليك.", "Я проверю и вернусь к вам.", "Déjame revisarlo y te aviso.", "Je vérifie et je reviens vers vous.", "Ich prüfe das und melde mich bei Ihnen.", "Vou verificar e retorno para você.", "Kontrol edip size döneceğim."],
      ["How much does it cost?", "כמה זה עולה?", "كم يكلف هذا؟", "Сколько это стоит?", "¿Cuánto cuesta?", "Combien ça coûte ?", "Wie viel kostet das?", "Quanto custa?", "Ne kadar tutuyor?"],
      ["We need more time.", "אנחנו צריכים עוד זמן.", "نحتاج إلى وقت أكثر.", "Нам нужно больше времени.", "Necesitamos más tiempo.", "Nous avons besoin de plus de temps.", "Wir brauchen mehr Zeit.", "Precisamos de mais tempo.", "Daha fazla zamana ihtiyacımız var."],
      ["That is a great idea.", "זה רעיון מצוין.", "هذه فكرة رائعة.", "Это отличная идея.", "Es una gran idea.", "C'est une excellente idée.", "Das ist eine tolle Idee.", "É uma ótima ideia.", "Bu harika bir fikir."],
      ["Thank you for your time.", "תודה על הזמן שלך.", "شكراً على وقتك.", "Спасибо за ваше время.", "Gracias por su tiempo.", "Merci pour votre temps.", "Danke für Ihre Zeit.", "Obrigado pelo seu tempo.", "Zaman ayırdığınız için teşekkür ederim."],
      ["I look forward to working with you.", "אני מצפה לעבוד איתך.", "أتطلع إلى العمل معك.", "С нетерпением жду работы с вами.", "Espero trabajar contigo pronto.", "J'ai hâte de travailler avec vous.", "Ich freue mich auf die Zusammenarbeit mit Ihnen.", "Estou ansioso para trabalhar com você.", "Sizinle çalışmayı dört gözle bekliyorum."],
    ]),
  },
  {
    id: "travel",
    topic: "Travel conversations",
    description: "Stations, hotels and finding your way",
    emoji: "✈️",
    color: "pack-teal",
    sentences: sentences([
      ["Where is the train station?", "איפה תחנת הרכבת?", "أين محطة القطار؟", "Где вокзал?", "¿Dónde está la estación de tren?", "Où est la gare ?", "Wo ist der Bahnhof?", "Onde fica a estação de trem?", "Tren istasyonu nerede?"],
      ["I would like a ticket, please.", "אני רוצה כרטיס, בבקשה.", "أريد تذكرة من فضلك.", "Мне нужен билет, пожалуйста.", "Quisiera un billete, por favor.", "Je voudrais un billet, s'il vous plaît.", "Ich hätte gern eine Fahrkarte, bitte.", "Eu queria uma passagem, por favor.", "Bir bilet istiyorum, lütfen."],
      ["How do I get to the airport?", "איך מגיעים לשדה התעופה?", "كيف أصل إلى المطار؟", "Как добраться до аэропорта?", "¿Cómo llego al aeropuerto?", "Comment aller à l'aéroport ?", "Wie komme ich zum Flughafen?", "Como chego ao aeroporto?", "Havalimanına nasıl gidebilirim?"],
      ["Is it far from here?", "זה רחוק מכאן?", "هل هو بعيد من هنا؟", "Это далеко отсюда?", "¿Está lejos de aquí?", "C'est loin d'ici ?", "Ist es weit von hier?", "Fica longe daqui?", "Buradan uzak mı?"],
      ["I have a reservation.", "יש לי הזמנה.", "لدي حجز.", "У меня бронь.", "Tengo una reserva.", "J'ai une réservation.", "Ich habe eine Reservierung.", "Tenho uma reserva.", "Rezervasyonum var."],
      ["What time does the bus leave?", "באיזו שעה האוטובוס יוצא?", "متى تغادر الحافلة؟", "Во сколько отправляется автобус?", "¿A qué hora sale el autobús?", "À quelle heure part le bus ?", "Wann fährt der Bus ab?", "A que horas sai o ônibus?", "Otobüs saat kaçta kalkıyor?"],
      ["Can you show me on the map?", "אתה יכול להראות לי במפה?", "هل يمكنك أن تريني على الخريطة؟", "Вы можете показать мне на карте?", "¿Puede mostrármelo en el mapa?", "Pouvez-vous me montrer sur la carte ?", "Können Sie es mir auf der Karte zeigen?", "Pode me mostrar no mapa?", "Haritada gösterebilir misiniz?"],
      ["I am lost.", "הלכתי לאיבוד.", "لقد ضللت الطريق.", "Я заблудился.", "Estoy perdido.", "Je suis perdu.", "Ich habe mich verlaufen.", "Estou perdido.", "Kayboldum."],
      ["Turn left at the corner.", "פנה שמאלה בפינה.", "انعطف يساراً عند الزاوية.", "Поверните налево на углу.", "Gire a la izquierda en la esquina.", "Tournez à gauche au coin.", "Biegen Sie an der Ecke links ab.", "Vire à esquerda na esquina.", "Köşeden sola dönün."],
      ["Where can I find a taxi?", "איפה אפשר למצוא מונית?", "أين أجد سيارة أجرة؟", "Где можно найти такси?", "¿Dónde puedo encontrar un taxi?", "Où puis-je trouver un taxi ?", "Wo finde ich ein Taxi?", "Onde posso encontrar um táxi?", "Nerede taksi bulabilirim?"],
      ["Here is my passport.", "הנה הדרכון שלי.", "هذا جواز سفري.", "Вот мой паспорт.", "Aquí está mi pasaporte.", "Voici mon passeport.", "Hier ist mein Reisepass.", "Aqui está o meu passaporte.", "İşte pasaportum."],
      ["Do you speak English?", "אתה מדבר אנגלית?", "هل تتحدث الإنجليزية؟", "Вы говорите по-английски?", "¿Habla inglés?", "Parlez-vous anglais ?", "Sprechen Sie Englisch?", "Você fala inglês?", "İngilizce biliyor musunuz?"],
      ["I need a room for two nights.", "אני צריך חדר לשני לילות.", "أحتاج غرفة لليلتين.", "Мне нужен номер на две ночи.", "Necesito una habitación para dos noches.", "J'ai besoin d'une chambre pour deux nuits.", "Ich brauche ein Zimmer für zwei Nächte.", "Preciso de um quarto para duas noites.", "İki gecelik bir odaya ihtiyacım var."],
      ["Is breakfast included?", "ארוחת הבוקר כלולה?", "هل الفطور مشمول؟", "Завтрак включён?", "¿El desayuno está incluido?", "Le petit-déjeuner est-il inclus ?", "Ist das Frühstück inklusive?", "O café da manhã está incluído?", "Kahvaltı dahil mi?"],
      ["Have a nice trip!", "נסיעה טובה!", "رحلة سعيدة!", "Счастливого пути!", "¡Buen viaje!", "Bon voyage !", "Gute Reise!", "Boa viagem!", "İyi yolculuklar!"],
    ]),
  },
  {
    id: "food",
    topic: "Restaurant conversations",
    description: "Ordering food and drinks with confidence",
    emoji: "🍽️",
    color: "pack-sun",
    sentences: sentences([
      ["A table for two, please.", "שולחן לשניים, בבקשה.", "طاولة لشخصين من فضلك.", "Столик на двоих, пожалуйста.", "Una mesa para dos, por favor.", "Une table pour deux, s'il vous plaît.", "Einen Tisch für zwei, bitte.", "Uma mesa para dois, por favor.", "İki kişilik bir masa, lütfen."],
      ["Can I see the menu?", "אפשר לראות את התפריט?", "هل يمكنني رؤية القائمة؟", "Можно посмотреть меню?", "¿Puedo ver el menú?", "Puis-je voir le menu ?", "Kann ich die Speisekarte sehen?", "Posso ver o cardápio?", "Menüyü görebilir miyim?"],
      ["What do you recommend?", "על מה אתה ממליץ?", "بماذا تنصحني؟", "Что вы посоветуете?", "¿Qué me recomienda?", "Que recommandez-vous ?", "Was empfehlen Sie?", "O que você recomenda?", "Ne önerirsiniz?"],
      ["I would like a coffee, please.", "אני רוצה קפה, בבקשה.", "أريد قهوة من فضلك.", "Мне кофе, пожалуйста.", "Quisiera un café, por favor.", "Je voudrais un café, s'il vous plaît.", "Ich hätte gern einen Kaffee, bitte.", "Eu queria um café, por favor.", "Bir kahve istiyorum, lütfen."],
      ["I am vegetarian.", "אני צמחוני.", "أنا نباتي.", "Я вегетарианец.", "Soy vegetariano.", "Je suis végétarien.", "Ich bin Vegetarier.", "Sou vegetariano.", "Ben vejetaryenim."],
      ["Water without ice, please.", "מים בלי קרח, בבקשה.", "ماء بدون ثلج من فضلك.", "Воду без льда, пожалуйста.", "Agua sin hielo, por favor.", "De l'eau sans glaçons, s'il vous plaît.", "Wasser ohne Eis, bitte.", "Água sem gelo, por favor.", "Buzsuz su, lütfen."],
      ["This is delicious!", "זה טעים מאוד!", "هذا لذيذ جداً!", "Это очень вкусно!", "¡Esto está delicioso!", "C'est délicieux !", "Das ist köstlich!", "Isto está delicioso!", "Bu çok lezzetli!"],
      ["Can I have the bill, please?", "אפשר לקבל את החשבון, בבקשה?", "الحساب من فضلك.", "Можно счёт, пожалуйста?", "¿Me trae la cuenta, por favor?", "L'addition, s'il vous plaît.", "Die Rechnung, bitte.", "A conta, por favor.", "Hesabı alabilir miyim, lütfen?"],
      ["Do you accept credit cards?", "אתם מקבלים כרטיס אשראי?", "هل تقبلون بطاقات الائتمان؟", "Вы принимаете кредитные карты?", "¿Aceptan tarjetas de crédito?", "Acceptez-vous les cartes de crédit ?", "Nehmen Sie Kreditkarten?", "Vocês aceitam cartão de crédito?", "Kredi kartı kabul ediyor musunuz?"],
      ["I am allergic to nuts.", "אני אלרגי לאגוזים.", "لدي حساسية من المكسرات.", "У меня аллергия на орехи.", "Soy alérgico a los frutos secos.", "Je suis allergique aux noix.", "Ich bin allergisch gegen Nüsse.", "Sou alérgico a nozes.", "Kuruyemişe alerjim var."],
      ["Is this dish spicy?", "המנה הזאת חריפה?", "هل هذا الطبق حار؟", "Это блюдо острое?", "¿Este plato es picante?", "Ce plat est-il épicé ?", "Ist dieses Gericht scharf?", "Este prato é apimentado?", "Bu yemek acı mı?"],
      ["I would like to order now.", "אני רוצה להזמין עכשיו.", "أريد أن أطلب الآن.", "Я хочу сделать заказ.", "Quisiera pedir ahora.", "Je voudrais commander maintenant.", "Ich möchte jetzt bestellen.", "Eu gostaria de pedir agora.", "Şimdi sipariş vermek istiyorum."],
      ["Can I have some more bread?", "אפשר לקבל עוד לחם?", "هل يمكنني الحصول على المزيد من الخبز؟", "Можно ещё хлеба?", "¿Me trae más pan?", "Puis-je avoir encore du pain ?", "Kann ich noch etwas Brot haben?", "Pode trazer mais pão?", "Biraz daha ekmek alabilir miyim?"],
      ["Keep the change.", "תשאיר את העודף.", "احتفظ بالباقي.", "Сдачи не надо.", "Quédese con el cambio.", "Gardez la monnaie.", "Stimmt so.", "Fique com o troco.", "Üstü kalsın."],
      ["Everything was perfect, thank you.", "הכול היה מושלם, תודה.", "كل شيء كان ممتازاً، شكراً.", "Всё было прекрасно, спасибо.", "Todo estuvo perfecto, gracias.", "Tout était parfait, merci.", "Alles war perfekt, danke.", "Estava tudo perfeito, obrigado.", "Her şey mükemmeldi, teşekkürler."],
    ]),
  },
  {
    id: "friends",
    topic: "Friendly small talk",
    description: "Meeting people and making friends",
    emoji: "💬",
    color: "pack-pink",
    sentences: sentences([
      ["How are you today?", "מה שלומך היום?", "كيف حالك اليوم؟", "Как дела сегодня?", "¿Cómo estás hoy?", "Comment vas-tu aujourd'hui ?", "Wie geht es dir heute?", "Como você está hoje?", "Bugün nasılsın?"],
      ["What is your name?", "איך קוראים לך?", "ما اسمك؟", "Как тебя зовут?", "¿Cómo te llamas?", "Comment tu t'appelles ?", "Wie heißt du?", "Qual é o seu nome?", "Adın ne?"],
      ["Where are you from?", "מאיפה אתה?", "من أين أنت؟", "Откуда ты?", "¿De dónde eres?", "D'où viens-tu ?", "Woher kommst du?", "De onde você é?", "Nerelisin?"],
      ["What do you like to do?", "מה אתה אוהב לעשות?", "ماذا تحب أن تفعل؟", "Чем ты любишь заниматься?", "¿Qué te gusta hacer?", "Qu'est-ce que tu aimes faire ?", "Was machst du gern?", "O que você gosta de fazer?", "Ne yapmayı seversin?"],
      ["I love listening to music.", "אני אוהב להקשיב למוזיקה.", "أحب الاستماع إلى الموسيقى.", "Я люблю слушать музыку.", "Me encanta escuchar música.", "J'adore écouter de la musique.", "Ich höre sehr gern Musik.", "Adoro ouvir música.", "Müzik dinlemeyi çok severim."],
      ["Do you have any brothers or sisters?", "יש לך אחים או אחיות?", "هل لديك إخوة أو أخوات؟", "У тебя есть братья или сёстры?", "¿Tienes hermanos o hermanas?", "Tu as des frères et sœurs ?", "Hast du Geschwister?", "Você tem irmãos ou irmãs?", "Kardeşin var mı?"],
      ["The weather is beautiful today.", "מזג האוויר יפה היום.", "الطقس جميل اليوم.", "Сегодня прекрасная погода.", "Hoy hace un tiempo precioso.", "Il fait très beau aujourd'hui.", "Das Wetter ist heute schön.", "O tempo está lindo hoje.", "Bugün hava çok güzel."],
      ["Would you like to get a coffee?", "רוצה לשתות קפה?", "هل تود أن نشرب قهوة؟", "Хочешь выпить кофе?", "¿Te gustaría tomar un café?", "Tu veux prendre un café ?", "Möchtest du einen Kaffee trinken gehen?", "Quer tomar um café?", "Bir kahve içmek ister misin?"],
      ["What are you doing this weekend?", "מה אתה עושה בסוף השבוע?", "ماذا ستفعل في عطلة نهاية الأسبوع؟", "Что ты делаешь на выходных?", "¿Qué haces este fin de semana?", "Que fais-tu ce week-end ?", "Was machst du am Wochenende?", "O que você vai fazer neste fim de semana?", "Bu hafta sonu ne yapıyorsun?"],
      ["That sounds like fun!", "זה נשמע כיף!", "يبدو ذلك ممتعاً!", "Звучит весело!", "¡Suena divertido!", "Ça a l'air amusant !", "Das klingt nach Spaß!", "Parece divertido!", "Kulağa eğlenceli geliyor!"],
      ["I am learning English.", "אני לומד אנגלית.", "أنا أتعلم الإنجليزية.", "Я учу английский.", "Estoy aprendiendo inglés.", "J'apprends l'anglais.", "Ich lerne Englisch.", "Estou aprendendo inglês.", "İngilizce öğreniyorum."],
      ["Can you speak more slowly, please?", "אתה יכול לדבר לאט יותר, בבקשה?", "هل يمكنك التحدث ببطء أكثر من فضلك؟", "Говорите, пожалуйста, помедленнее.", "¿Puedes hablar más despacio, por favor?", "Tu peux parler plus lentement, s'il te plaît ?", "Kannst du bitte langsamer sprechen?", "Pode falar mais devagar, por favor?", "Daha yavaş konuşabilir misin, lütfen?"],
      ["I had a great time.", "נהניתי מאוד.", "قضيت وقتاً رائعاً.", "Я отлично провёл время.", "Lo pasé muy bien.", "J'ai passé un très bon moment.", "Ich hatte eine tolle Zeit.", "Eu me diverti muito.", "Çok güzel vakit geçirdim."],
      ["Let's keep in touch.", "בוא נשמור על קשר.", "لنبقَ على تواصل.", "Давай оставаться на связи.", "Sigamos en contacto.", "Restons en contact.", "Lass uns in Kontakt bleiben.", "Vamos manter contato.", "İletişimde kalalım."],
      ["See you tomorrow!", "נתראה מחר!", "أراك غداً!", "Увидимся завтра!", "¡Hasta mañana!", "À demain !", "Bis morgen!", "Até amanhã!", "Yarın görüşürüz!"],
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
