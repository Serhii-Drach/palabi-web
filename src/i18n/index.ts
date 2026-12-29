export type Lang = 'uk' | 'en' | 'es' | 'it';

export type ScreenName = 'home' | 'quiz' | 'answer' | 'capture' | 'word' | 'vocabulary' | 'progress';

export type TryCard = {
  word: string;
  ipa: string;
  translation: string;
  example: string;
  exampleTranslation: string;
};

export type Copy = {
  htmlLang: string;
  meta: { title: string; description: string };
  nav: {
    privacy: string;
    terms: string;
    support: string;
    deleteData: string;
    home: string;
    language: string;
    how: string;
    tryIt: string;
    screens: string;
  };
  hero: { title: string; subtitle: string; chips: [string, string] };
  screens: Record<ScreenName, string>;
  gallery: {
    title: string;
    text: string;
    prev: string;
    next: string;
    items: { screen: ScreenName; title: string; text: string }[];
  };
  tryIt: {
    title: string;
    text: string;
    tap: string;
    again: string;
    good: string;
    done: string;
    doneText: string;
    restart: string;
    counter: string;
    cards: TryCard[];
  };
  steps: { title: string; items: { title: string; text: string }[] };
  features: { title: string; items: { title: string; text: string }[] };
  privacy: { title: string; text: string; link: string };
  cta: { title: string; text: string };
  stores: { appStore: string; googlePlay: string; soon: string; availableOn: string };
  legal: { draftTitle: string; draftText: string; back: string; privacyTitle: string; termsTitle: string };
  support: { title: string; intro: string; supportId: string; email: string; noEmail: string };
  deleteData: { title: string; intro: string; steps: string[]; note: string; other: string };
  notFound: { title: string; text: string; link: string };
  footer: { rights: string };
};

export const langs: Lang[] = ['uk', 'en', 'es', 'it'];
export const defaultLang: Lang = 'en';

export const languageNames: Record<Lang, string> = {
  uk: 'Українська',
  en: 'English',
  es: 'Español',
  it: 'Italiano',
};

export const isLang = (value: string | undefined): value is Lang =>
  langs.includes(value as Lang);

const en: Copy = {
  htmlLang: 'en',
  meta: {
    title: 'Palabi: learn the words you actually meet',
    description:
      'Save words from real texts, photos and shared sentences. Palabi turns them into cards and repeats them at the right time.',
  },
  nav: {
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    support: 'Support',
    deleteData: 'Delete your data',
    home: 'Home',
    language: 'Language',
    how: 'How it works',
    tryIt: 'Try it',
    screens: 'Screens',
  },
  hero: {
    title: 'Learn the words you actually meet',
    subtitle:
      'Take words from real texts: share a sentence, snap a page or paste a paragraph. Palabi makes cards from them and brings each word back just before you forget it.',
    chips: ['Saved from an article', 'Next review: tomorrow'],
  },
  screens: {
    home: 'The Palabi home screen with today\'s reviews and new words',
    quiz: 'A multiple-choice exercise for a word',
    answer: 'The correct answer revealed with rating buttons',
    capture: 'Picking words to save from a shared text',
    word: 'A word card with translations, a definition and your sentence',
    vocabulary: 'The vocabulary list with a status badge on each word',
    progress: 'The progress tab with a streak and an activity chart',
  },
  gallery: {
    title: 'A look inside',
    text: 'Real screens from the app.',
    prev: 'Previous',
    next: 'Next',
    items: [
      { screen: 'home', title: 'Your day at a glance', text: 'See what is due and how many new words are left today, then start a short session.' },
      { screen: 'quiz', title: 'More than flashcards', text: 'Choose, type or recall: exercises are mixed so a word really sticks.' },
      { screen: 'vocabulary', title: 'Every word you saved', text: 'Search your vocabulary, filter by status and see what is still being learned.' },
      { screen: 'progress', title: 'Progress you can see', text: 'A streak, an activity chart and words by status keep you coming back.' },
    ],
  },
  tryIt: {
    title: 'Try a card',
    text: 'This is how a review feels. Tap the card, then say how it went.',
    tap: 'Tap to reveal',
    again: 'Again',
    good: 'Good',
    done: 'All reviewed',
    doneText: 'In Palabi the next review comes right before you would forget the word.',
    restart: 'Play again',
    counter: '{n} of {total}',
    cards: [
      { word: 'confiable', ipa: '/konˈfjaβle/', translation: 'reliable, trustworthy', example: 'Es un amigo muy confiable.', exampleTranslation: 'He is a very reliable friend.' },
      { word: 'plazo', ipa: '/ˈplaθo/', translation: 'deadline, term', example: 'El plazo termina el viernes.', exampleTranslation: 'The deadline ends on Friday.' },
      { word: 'mejorar', ipa: '/mexoˈɾaɾ/', translation: 'to improve', example: 'Quiero mejorar mi español.', exampleTranslation: 'I want to improve my Spanish.' },
      { word: 'horario', ipa: '/oˈɾaɾjo/', translation: 'schedule, timetable', example: 'Revisa el horario primero.', exampleTranslation: 'Check the schedule first.' },
    ],
  },
  steps: {
    title: 'How it works',
    items: [
      {
        title: 'Find a word',
        text: 'Select text in any app and tap Share, take a photo of a page, or paste a text.',
      },
      {
        title: 'Get a card',
        text: 'A translation, an explanation and an example from your own sentence, made for the word you chose.',
      },
      {
        title: 'Remember it',
        text: 'Spaced repetition shows the word again just before you would forget it, in short daily sessions.',
      },
    ],
  },
  features: {
    title: 'Made for real reading',
    items: [
      {
        title: 'Words from context',
        text: 'The sentence you found the word in stays on the card, so you remember how it is used, not just what it means.',
      },
      {
        title: 'AI cards, only if you allow',
        text: 'With your permission a card gets an explanation and an example from AI. Without it, translation happens on your phone.',
      },
      {
        title: 'Repetition that adapts',
        text: 'The FSRS scheduler plans each repetition from how you answered, so you spend time only on what is slipping away.',
      },
      {
        title: 'Your language pair',
        text: 'English for Ukrainian, Spanish and Italian speakers, Spanish for English and Italian speakers, Italian for Ukrainian, English and Spanish speakers. The app speaks your language too.',
      },
    ],
  },
  privacy: {
    title: 'No account, your words stay with you',
    text: 'Your vocabulary and progress live on your phone. Our server knows your device only by a random identifier. No ads, no tracking, no selling of data.',
    link: 'Read the privacy policy',
  },
  cta: {
    title: 'Start with the next text you read',
    text: 'Free to start, with a daily limit of new words. Premium removes the limits.',
  },
  stores: {
    appStore: 'App Store',
    googlePlay: 'Google Play',
    soon: 'Coming soon',
    availableOn: 'Download on',
  },
  legal: {
    draftTitle: 'This document is being finalised',
    draftText:
      'The full text will be published here before the app is released. Questions about your data can be sent to our support.',
    back: 'Back to home',
    privacyTitle: 'Privacy policy',
    termsTitle: 'Terms of use',
  },
  support: {
    title: 'Support',
    intro:
      'Something does not work or you have a question? Write to us and add your support ID, so we can find your device. It does not reveal who you are.',
    supportId: 'Where to find the support ID: Menu → About.',
    email: 'Write to',
    noEmail: 'The contact address will appear here soon.',
  },
  deleteData: {
    title: 'Delete your data',
    intro: 'Palabi has no accounts, so you delete your data from the app itself.',
    steps: [
      'Open Palabi and go to Menu.',
      'Choose “Delete all data”.',
      'Confirm. Your words and progress are erased on your phone, and the record of your device is erased on our server.',
    ],
    note: 'If a promo code gave you Premium, that Premium is lost with the data. A store subscription is not: it belongs to your App Store or Google Play account, and “Restore purchases” brings it back. To delete the purchase records our subscription service (RevenueCat) keeps, or if you can no longer open the app, write to support with your support ID.',
    other: 'Questions about your data',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist.',
    link: 'Go to the home page',
  },
  footer: { rights: 'All rights reserved.' },
};

const uk: Copy = {
  htmlLang: 'uk',
  meta: {
    title: 'Palabi: вчи слова, які справді зустрічаєш',
    description:
      'Зберігай слова з реальних текстів, фото та речень, якими поділився. Palabi робить із них картки й повторює у слушний час.',
  },
  nav: {
    privacy: 'Політика конфіденційності',
    terms: 'Умови використання',
    support: 'Підтримка',
    deleteData: 'Видалення даних',
    home: 'Головна',
    language: 'Мова',
    how: 'Як це працює',
    tryIt: 'Спробуй',
    screens: 'Екрани',
  },
  hero: {
    title: 'Вчи слова, які справді зустрічаєш',
    subtitle:
      'Бери слова з реальних текстів: поділись реченням, сфотографуй сторінку чи встав абзац. Palabi робить із них картки й повертає кожне слово якраз перед тим, як ти його забудеш.',
    chips: ['Збережено зі статті', 'Наступне повторення: завтра'],
  },
  screens: {
    home: 'Головний екран Palabi з повтореннями й новими словами на сьогодні',
    quiz: 'Вправа з вибором відповіді для слова',
    answer: 'Правильна відповідь і кнопки оцінки',
    capture: 'Вибір слів для збереження із тексту, яким поділились',
    word: 'Картка слова з перекладами, визначенням і твоїм реченням',
    vocabulary: 'Словник зі статусом біля кожного слова',
    progress: 'Вкладка прогресу з серією днів і графіком активності',
  },
  gallery: {
    title: 'Загляни всередину',
    text: 'Справжні екрани застосунку.',
    prev: 'Назад',
    next: 'Далі',
    items: [
      { screen: 'home', title: 'Твій день одним поглядом', text: 'Бачиш, що на повторення і скільки нових слів лишилось сьогодні, і починаєш коротку сесію.' },
      { screen: 'quiz', title: 'Більше, ніж картки', text: 'Вибирай, пиши чи згадуй: вправи чергуються, тож слово справді запам’ятовується.' },
      { screen: 'vocabulary', title: 'Кожне збережене слово', text: 'Шукай у словнику, фільтруй за статусом і бач, що ще вчиться.' },
      { screen: 'progress', title: 'Прогрес, який видно', text: 'Серія днів, графік активності й слова за статусами підтримують мотивацію.' },
    ],
  },
  tryIt: {
    title: 'Спробуй картку',
    text: 'Так виглядає повторення. Торкнись картки, а тоді скажи, як вийшло.',
    tap: 'Торкнись, щоб побачити',
    again: 'Ще раз',
    good: 'Добре',
    done: 'Усе повторено',
    doneText: 'У Palabi наступне повторення приходить якраз перед тим, як ти забудеш слово.',
    restart: 'Ще раз з початку',
    counter: '{n} з {total}',
    cards: [
      { word: 'reliable', ipa: '/rɪˈlaɪəbl/', translation: 'надійний, вірний', example: 'The API is reliable.', exampleTranslation: 'Інтерфейс працює без збоїв.' },
      { word: 'deadline', ipa: '/ˈdedlaɪn/', translation: 'крайній термін', example: 'We missed the deadline.', exampleTranslation: 'Ми пропустили крайній термін.' },
      { word: 'improve', ipa: '/ɪmˈpruːv/', translation: 'покращувати', example: 'I want to improve my English.', exampleTranslation: 'Я хочу покращити англійську.' },
      { word: 'schedule', ipa: '/ˈskedʒuːl/', translation: 'розклад', example: 'Check the schedule first.', exampleTranslation: 'Спершу перевір розклад.' },
    ],
  },
  steps: {
    title: 'Як це працює',
    items: [
      {
        title: 'Знайди слово',
        text: 'Виділи текст у будь-якому застосунку й натисни «Поділитися», сфотографуй сторінку або встав текст.',
      },
      {
        title: 'Отримай картку',
        text: 'Переклад, пояснення й приклад із твого власного речення, зроблені саме для обраного слова.',
      },
      {
        title: 'Запам’ятай',
        text: 'Інтервальні повторення показують слово знову якраз перед тим, як ти його забудеш, у коротких щоденних сесіях.',
      },
    ],
  },
  features: {
    title: 'Створено для справжнього читання',
    items: [
      {
        title: 'Слова з контексту',
        text: 'Речення, де ти знайшов слово, лишається на картці, тож ти пам’ятаєш, як воно вживається, а не лише що означає.',
      },
      {
        title: 'AI-картки лише з твоєї згоди',
        text: 'З твоєю згодою картка отримує пояснення й приклад від AI. Без неї переклад відбувається на телефоні.',
      },
      {
        title: 'Повторення, що підлаштовується',
        text: 'Планувальник FSRS розраховує кожне повторення за твоїми відповідями, тож час іде лише на те, що вислизає з памʼяті.',
      },
      {
        title: 'Твоя пара мов',
        text: 'Англійська для україно-, іспано- та італомовних, іспанська для англо- та італомовних, італійська для україно-, англо- та іспаномовних. Застосунок розмовляє й твоєю мовою.',
      },
    ],
  },
  privacy: {
    title: 'Без облікового запису, слова лишаються з тобою',
    text: 'Твій словник і прогрес зберігаються на телефоні. Наш сервер знає пристрій лише за випадковим ідентифікатором. Без реклами, без стеження, без продажу даних.',
    link: 'Читати політику конфіденційності',
  },
  cta: {
    title: 'Почни з наступного тексту, який читаєш',
    text: 'Починати безкоштовно, з добовим лімітом нових слів. Premium знімає обмеження.',
  },
  stores: {
    appStore: 'App Store',
    googlePlay: 'Google Play',
    soon: 'Незабаром',
    availableOn: 'Завантажити в',
  },
  legal: {
    draftTitle: 'Цей документ готується',
    draftText:
      'Повний текст з’явиться тут до виходу застосунку. Питання щодо ваших даних можна надіслати в підтримку.',
    back: 'На головну',
    privacyTitle: 'Політика конфіденційності',
    termsTitle: 'Умови використання',
  },
  support: {
    title: 'Підтримка',
    intro:
      'Щось не працює або є запитання? Напишіть нам і додайте ID для підтримки, щоб ми знайшли ваш пристрій. За ним не видно, хто ви.',
    supportId: 'Де знайти ID для підтримки: Меню → Про застосунок.',
    email: 'Написати на',
    noEmail: 'Контактна адреса скоро з’явиться тут.',
  },
  deleteData: {
    title: 'Видалення даних',
    intro: 'У Palabi немає облікових записів, тому дані видаляються в самому застосунку.',
    steps: [
      'Відкрийте Palabi і перейдіть у Меню.',
      'Виберіть «Видалити всі дані».',
      'Підтвердіть. Слова й прогрес зітруться на телефоні, а запис про ваш пристрій, на нашому сервері.',
    ],
    note: 'Якщо Premium було отримано за промокодом, він пропаде разом із даними. Підписка з магазину — ні: вона належить вашому обліковому запису App Store чи Google Play, і «Відновити покупки» повертає її. Щоб видалити записи покупок, які зберігає наш сервіс підписок (RevenueCat), або якщо застосунок уже не відкривається, напишіть у підтримку з ID для підтримки.',
    other: 'Питання щодо ваших даних',
  },
  notFound: {
    title: 'Сторінку не знайдено',
    text: 'Такої сторінки не існує.',
    link: 'На головну',
  },
  footer: { rights: 'Усі права захищено.' },
};

const es: Copy = {
  htmlLang: 'es',
  meta: {
    title: 'Palabi: aprende las palabras que realmente encuentras',
    description:
      'Guarda palabras de textos reales, fotos y frases compartidas. Palabi las convierte en tarjetas y te las repite en el momento justo.',
  },
  nav: {
    privacy: 'Política de privacidad',
    terms: 'Condiciones de uso',
    support: 'Soporte',
    deleteData: 'Eliminar tus datos',
    home: 'Inicio',
    language: 'Idioma',
    how: 'Cómo funciona',
    tryIt: 'Pruébalo',
    screens: 'Pantallas',
  },
  hero: {
    title: 'Aprende las palabras que realmente encuentras',
    subtitle:
      'Toma palabras de textos reales: comparte una frase, haz una foto de una página o pega un párrafo. Palabi crea tarjetas con ellas y te devuelve cada palabra justo antes de que la olvides.',
    chips: ['Guardado de un artículo', 'Próximo repaso: mañana'],
  },
  screens: {
    home: 'La pantalla de inicio de Palabi con los repasos y las palabras nuevas de hoy',
    quiz: 'Un ejercicio de elección múltiple para una palabra',
    answer: 'La respuesta correcta con los botones de valoración',
    capture: 'Elegir las palabras que guardar de un texto compartido',
    word: 'La ficha de una palabra con traducciones, definición y tu frase',
    vocabulary: 'La lista de vocabulario con el estado de cada palabra',
    progress: 'La pestaña de progreso con la racha y el gráfico de actividad',
  },
  gallery: {
    title: 'Un vistazo por dentro',
    text: 'Pantallas reales de la app.',
    prev: 'Anterior',
    next: 'Siguiente',
    items: [
      { screen: 'home', title: 'Tu día de un vistazo', text: 'Ves qué toca repasar y cuántas palabras nuevas quedan hoy, y empiezas una sesión corta.' },
      { screen: 'quiz', title: 'Más que tarjetas', text: 'Elige, escribe o recuerda: los ejercicios se alternan para que la palabra se quede.' },
      { screen: 'vocabulary', title: 'Cada palabra que guardaste', text: 'Busca en tu vocabulario, filtra por estado y mira qué sigues aprendiendo.' },
      { screen: 'progress', title: 'Un progreso que se ve', text: 'La racha, el gráfico de actividad y las palabras por estado te mantienen en marcha.' },
    ],
  },
  tryIt: {
    title: 'Prueba una tarjeta',
    text: 'Así se siente un repaso. Toca la tarjeta y di cómo te fue.',
    tap: 'Toca para ver',
    again: 'Otra vez',
    good: 'Bien',
    done: 'Todo repasado',
    doneText: 'En Palabi, el siguiente repaso llega justo antes de que olvides la palabra.',
    restart: 'Jugar de nuevo',
    counter: '{n} de {total}',
    cards: [
      { word: 'reliable', ipa: '/rɪˈlaɪəbl/', translation: 'fiable, de confianza', example: 'The API is reliable.', exampleTranslation: 'La API es fiable.' },
      { word: 'deadline', ipa: '/ˈdedlaɪn/', translation: 'plazo, fecha límite', example: 'We missed the deadline.', exampleTranslation: 'Perdimos el plazo.' },
      { word: 'improve', ipa: '/ɪmˈpruːv/', translation: 'mejorar', example: 'I want to improve my English.', exampleTranslation: 'Quiero mejorar mi inglés.' },
      { word: 'schedule', ipa: '/ˈskedʒuːl/', translation: 'horario, calendario', example: 'Check the schedule first.', exampleTranslation: 'Revisa primero el horario.' },
    ],
  },
  steps: {
    title: 'Cómo funciona',
    items: [
      {
        title: 'Encuentra una palabra',
        text: 'Selecciona texto en cualquier app y pulsa Compartir, haz una foto de una página o pega un texto.',
      },
      {
        title: 'Obtén una tarjeta',
        text: 'Una traducción, una explicación y un ejemplo con tu propia frase, hechos para la palabra que elegiste.',
      },
      {
        title: 'Recuérdala',
        text: 'La repetición espaciada te muestra la palabra justo antes de olvidarla, en sesiones diarias cortas.',
      },
    ],
  },
  features: {
    title: 'Hecha para la lectura real',
    items: [
      {
        title: 'Palabras en contexto',
        text: 'La frase donde encontraste la palabra se queda en la tarjeta, así recuerdas cómo se usa y no solo qué significa.',
      },
      {
        title: 'Tarjetas con IA, solo si lo permites',
        text: 'Con tu permiso, la tarjeta recibe una explicación y un ejemplo de la IA. Sin él, la traducción se hace en tu móvil.',
      },
      {
        title: 'Repetición que se adapta',
        text: 'El planificador FSRS programa cada repaso según tus respuestas, y dedicas tiempo solo a lo que se te escapa.',
      },
      {
        title: 'Tu par de idiomas',
        text: 'Inglés para hablantes de ucraniano, español e italiano, español para hablantes de inglés e italiano, e italiano para hablantes de ucraniano, inglés y español. La app también habla tu idioma.',
      },
    ],
  },
  privacy: {
    title: 'Sin cuenta, tus palabras se quedan contigo',
    text: 'Tu vocabulario y tu progreso viven en tu móvil. Nuestro servidor conoce tu dispositivo solo por un identificador aleatorio. Sin anuncios, sin rastreo, sin venta de datos.',
    link: 'Leer la política de privacidad',
  },
  cta: {
    title: 'Empieza con el próximo texto que leas',
    text: 'Empieza gratis, con un límite diario de palabras nuevas. Premium quita los límites.',
  },
  stores: {
    appStore: 'App Store',
    googlePlay: 'Google Play',
    soon: 'Próximamente',
    availableOn: 'Descárgala en',
  },
  legal: {
    draftTitle: 'Este documento se está preparando',
    draftText:
      'El texto completo se publicará aquí antes del lanzamiento de la app. Puedes enviar tus preguntas sobre tus datos a soporte.',
    back: 'Volver al inicio',
    privacyTitle: 'Política de privacidad',
    termsTitle: 'Condiciones de uso',
  },
  support: {
    title: 'Soporte',
    intro:
      '¿Algo no funciona o tienes una pregunta? Escríbenos y añade tu ID de soporte para que podamos encontrar tu dispositivo. No revela quién eres.',
    supportId: 'Dónde encontrar el ID de soporte: Menú → Acerca de.',
    email: 'Escribir a',
    noEmail: 'La dirección de contacto aparecerá aquí pronto.',
  },
  deleteData: {
    title: 'Eliminar tus datos',
    intro: 'Palabi no tiene cuentas, así que tus datos se eliminan desde la propia app.',
    steps: [
      'Abre Palabi y ve al Menú.',
      'Elige «Eliminar todos los datos».',
      'Confirma. Tus palabras y tu progreso se borran en tu móvil, y el registro de tu dispositivo se borra en nuestro servidor.',
    ],
    note: 'Si obtuviste Premium con un código promocional, lo pierdes junto con los datos. Una suscripción de la tienda no: pertenece a tu cuenta de la App Store o de Google Play, y «Restaurar compras» la recupera. Para borrar los registros de compra que guarda nuestro servicio de suscripciones (RevenueCat), o si ya no puedes abrir la app, escribe a soporte con tu ID de soporte.',
    other: 'Preguntas sobre tus datos',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que buscas no existe.',
    link: 'Ir al inicio',
  },
  footer: { rights: 'Todos los derechos reservados.' },
};

const it: Copy = {
  htmlLang: 'it',
  meta: {
    title: 'Palabi: impara le parole che incontri davvero',
    description:
      'Salva parole da testi reali, foto e frasi condivise. Palabi ne crea schede e te le ripropone al momento giusto.',
  },
  nav: {
    privacy: 'Informativa sulla privacy',
    terms: 'Termini di utilizzo',
    support: 'Assistenza',
    deleteData: 'Elimina i tuoi dati',
    home: 'Home',
    language: 'Lingua',
    how: 'Come funziona',
    tryIt: 'Prova',
    screens: 'Schermate',
  },
  hero: {
    title: 'Impara le parole che incontri davvero',
    subtitle:
      'Prendi le parole da testi reali: condividi una frase, fotografa una pagina o incolla un paragrafo. Palabi ne crea schede e ti ripropone ogni parola poco prima che tu la dimentichi.',
    chips: ['Salvata da un articolo', 'Prossimo ripasso: domani'],
  },
  screens: {
    home: 'La schermata principale di Palabi con i ripassi di oggi e le parole nuove',
    quiz: 'Un esercizio a scelta multipla per una parola',
    answer: 'La risposta giusta con i pulsanti di valutazione',
    capture: 'La scelta delle parole da salvare da un testo condiviso',
    word: 'La scheda di una parola con traduzioni, una definizione e la tua frase',
    vocabulary: "L'elenco del vocabolario con lo stato di ogni parola",
    progress: 'La sezione dei progressi con la serie e il grafico delle attività',
  },
  gallery: {
    title: "Uno sguardo all'interno",
    text: "Schermate reali dell'app.",
    prev: 'Precedente',
    next: 'Successiva',
    items: [
      { screen: 'home', title: 'La tua giornata a colpo d’occhio', text: 'Vedi cosa c’è da ripassare e quante parole nuove restano oggi, poi inizia una breve sessione.' },
      { screen: 'quiz', title: 'Più che semplici schede', text: 'Scegli, scrivi o ricorda: gli esercizi si alternano perché la parola resti davvero.' },
      { screen: 'vocabulary', title: 'Tutte le parole che hai salvato', text: 'Cerca nel vocabolario, filtra per stato e guarda cosa stai ancora imparando.' },
      { screen: 'progress', title: 'Progressi che si vedono', text: 'Una serie, un grafico delle attività e le parole per stato ti fanno tornare.' },
    ],
  },
  tryIt: {
    title: 'Prova una scheda',
    text: 'Ecco com’è un ripasso. Tocca la scheda, poi di’ com’è andata.',
    tap: 'Tocca per vedere',
    again: 'Di nuovo',
    good: 'Bene',
    done: 'Tutto ripassato',
    doneText: 'In Palabi il ripasso successivo arriva proprio prima che tu dimentichi la parola.',
    restart: 'Gioca ancora',
    counter: '{n} di {total}',
    cards: [
      { word: 'reliable', ipa: '/rɪˈlaɪəbl/', translation: 'affidabile', example: 'The API is reliable.', exampleTranslation: "L'API è affidabile." },
      { word: 'deadline', ipa: '/ˈdedlaɪn/', translation: 'scadenza, termine', example: 'We missed the deadline.', exampleTranslation: 'Abbiamo mancato la scadenza.' },
      { word: 'improve', ipa: '/ɪmˈpruːv/', translation: 'migliorare', example: 'I want to improve my English.', exampleTranslation: 'Voglio migliorare il mio inglese.' },
      { word: 'schedule', ipa: '/ˈskedʒuːl/', translation: 'orario, programma', example: 'Check the schedule first.', exampleTranslation: "Controlla prima l'orario." },
    ],
  },
  steps: {
    title: 'Come funziona',
    items: [
      {
        title: 'Trova una parola',
        text: 'Seleziona un testo in qualsiasi app e tocca Condividi, fotografa una pagina o incolla un testo.',
      },
      {
        title: 'Ricevi una scheda',
        text: 'Una traduzione, una spiegazione e un esempio dalla tua stessa frase, creati per la parola che hai scelto.',
      },
      {
        title: 'Ricordala',
        text: 'La ripetizione dilazionata ti ripropone la parola poco prima che tu la dimentichi, in brevi sessioni quotidiane.',
      },
    ],
  },
  features: {
    title: 'Pensata per la lettura vera',
    items: [
      {
        title: 'Parole dal contesto',
        text: 'La frase in cui hai trovato la parola resta sulla scheda, così ricordi come si usa, non solo cosa significa.',
      },
      {
        title: 'Schede AI, solo se lo consenti',
        text: 'Con il tuo permesso una scheda riceve una spiegazione e un esempio dall’AI. Senza, la traduzione avviene sul telefono.',
      },
      {
        title: 'Ripetizione che si adatta',
        text: 'Lo scheduler FSRS pianifica ogni ripasso in base a come hai risposto, così dedichi tempo solo a ciò che sta sfuggendo.',
      },
      {
        title: 'La tua coppia di lingue',
        text: 'Inglese per chi parla ucraino, spagnolo e italiano, spagnolo per chi parla inglese e italiano, italiano per chi parla ucraino, inglese e spagnolo. L’app parla anche la tua lingua.',
      },
    ],
  },
  privacy: {
    title: 'Nessun account, le tue parole restano con te',
    text: 'Il tuo vocabolario e i tuoi progressi restano sul telefono. Il nostro server conosce il tuo dispositivo solo tramite un identificatore casuale. Niente pubblicità, niente tracciamento, nessuna vendita di dati.',
    link: 'Leggi l’informativa sulla privacy',
  },
  cta: {
    title: 'Inizia dal prossimo testo che leggi',
    text: 'Gratis per iniziare, con un limite giornaliero di parole nuove. Premium toglie i limiti.',
  },
  stores: {
    appStore: 'App Store',
    googlePlay: 'Google Play',
    soon: 'Prossimamente',
    availableOn: 'Scarica su',
  },
  legal: {
    draftTitle: 'Questo documento è in fase di finalizzazione',
    draftText:
      'Il testo completo sarà pubblicato qui prima del rilascio dell’app. Le domande sui tuoi dati puoi inviarle alla nostra assistenza.',
    back: 'Torna alla home',
    privacyTitle: 'Informativa sulla privacy',
    termsTitle: 'Termini di utilizzo',
  },
  support: {
    title: 'Assistenza',
    intro:
      'Qualcosa non funziona o hai una domanda? Scrivici e aggiungi il tuo ID di assistenza, così possiamo trovare il tuo dispositivo. Non rivela chi sei.',
    supportId: 'Dove trovare l’ID di assistenza: Menu → Informazioni.',
    email: 'Scrivi a',
    noEmail: 'L’indirizzo di contatto apparirà qui a breve.',
  },
  deleteData: {
    title: 'Elimina i tuoi dati',
    intro: 'Palabi non ha account, quindi i tuoi dati si eliminano direttamente dall’app.',
    steps: [
      'Apri Palabi e vai nel Menu.',
      'Scegli «Elimina tutti i dati».',
      'Conferma. Le tue parole e i tuoi progressi vengono cancellati dal telefono, e il record del tuo dispositivo viene cancellato dal nostro server.',
    ],
    note: 'Se hai ottenuto Premium con un codice promozionale, lo perdi insieme ai dati. Un abbonamento dello store no: appartiene al tuo account App Store o Google Play, e «Ripristina acquisti» lo recupera. Per cancellare i dati di acquisto conservati dal nostro servizio di abbonamenti (RevenueCat), o se non riesci più ad aprire l’app, scrivi all’assistenza con il tuo ID di assistenza.',
    other: 'Domande sui tuoi dati',
  },
  notFound: {
    title: 'Pagina non trovata',
    text: 'La pagina che cerchi non esiste.',
    link: 'Vai alla home',
  },
  footer: { rights: 'Tutti i diritti riservati.' },
};

export const copy: Record<Lang, Copy> = { uk, en, es, it };

export const path = (lang: Lang, page = '') => `/${lang}/${page ? `${page}/` : ''}`;
