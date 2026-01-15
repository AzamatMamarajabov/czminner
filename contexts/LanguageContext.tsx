import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'uz' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any;
}

const translations = {
  uz: {
    nav: {
      stats: "Statistika",
      features: "Afzalliklar",
      pricing: "Narxlar",
      faq: "FAQ",
      buy: "Xarid Qilish"
    },
    hero: {
      badge: "Tasdiqlangan Real Natijalar",
      titleLine1: "Hissiyotlarsiz Savdo.",
      titleLine2: "Aniq Matematika.",
      description: "Professional investorlar uchun MetaTrader 5 roboti. +145.41% o'sish, minimal xavf va temir intizom. CZ MINNER EA bilan bozorni tahlil qilishga vaqt sarflamang.",
      cta_primary: "Natijalarni Ko'rish",
      cta_secondary: "MyFxBook Monitoring",
      stat_growth: "Umumiy O'sish",
      stat_profit: "Sof Foyda",
      stat_withdraw: "Yechib Olingan",
      stat_drawdown: "Max Drawdown"
    },
    stats: {
      badge: "Live System Active",
      title: "Shaffof va Tasdiqlangan",
      titleHighlight: "Natijalar",
      description: "Bizning natijalarimiz taxminlarga emas, balki 100% tasdiqlangan tarixga asoslanadi. MyFxBook — bu Forex olamidagi eng ishonchli mustaqil auditor.",
      growth: "Equity Growth",
      growth_sub: "Doimiy o'sish dinamikasi",
      total_growth: "Jami O'sish",
      balance_label: "Joriy Balans",
      net_profit: "Sof Foyda",
      withdraw_label: "Yechib Olingan",
      withdraw_sub: "Real pul yechish isboti",
      daily_label: "Kunlik O'rtacha",
      monthly_growth: "~34.84% Oylik O'sish",
      abs_gain: "Absolyut Foyda",
      account_type: "Hisob Turi",
      cta_myfxbook: "MyFxBook da jonli kuzatish",
      disclaimer: "*Ma'lumotlar MyFxBook serveridan real vaqt rejimida yangilanadi"
    },
    withdrawals: {
      title: "Biz faqat raqamlarni emas,",
      titleHighlight: "Real Natijani",
      titleEnd: "ko'rsatamiz",
      desc: "Ko'pchilik \"demo\" hisoblarni ko'rsatadi. Biz esa real pul yechib olinganini isbotlaymiz.",
      card_total: "Jami Yechib Olingan",
      card_real: "Real Hisobdan",
      verified: "TASDIQLANGAN",
      subtext: "Broker orqali muvaffaqiyatli yechib olingan mablag'."
    },
    how: {
      title: "Qanday",
      titleHighlight: "Ishlaydi?",
      desc: "Murakkabliklar yo'q. Atigi 3 oddiy qadam.",
      step1_title: "Xarid Qilish va Yuklab Olish",
      step1_desc: "To'lovni amalga oshirgandan so'ng, sizga darhol EA fayli, o'rnatish videosi va qo'llanma yuboriladi.",
      step2_title: "MT5 Platformasiga O'rnatish",
      step2_desc: "Robotni MetaTrader 5 platformasiga o'rnating. Biz bergan 'Set file' (sozlamalar) ni yuklang. Bu 5 daqiqa vaqt oladi.",
      step3_title: "Daromadni Kuzatib Boring",
      step3_desc: "Robot 24/7 rejimda savdo qilishni boshlaydi. Siz natijalarni telefondan kuzatib, foydani yechib olasiz."
    },
    features: {
      title: "Nega",
      titleHighlight: "CZ MINNER EA",
      titleEnd: "Tanlanadi?",
      desc: "Hissiyotlar, charchoq va qo'rquv savdogarning asosiy dushmanidir. Bizning robotimizda bu kamchiliklar yo'q. Faqat sovuqqon mantiq va statistika.",
      f1_title: "100% Avtomatlashtirilgan",
      f1_desc: "Siz dam olayotganingizda yoki asosiy ishingiz bilan band bo'lganingizda robot ishlaydi. Insonsiz omil, faqat algoritm.",
      f2_title: "MetaTrader 5 Optimizatsiyasi",
      f2_desc: "Eng zamonaviy MT5 terminali uchun maxsus yozilgan kod. Yuqori tezlik va aniq order ijrosi.",
      f3_title: "Minimal Drawdown (6.19%)",
      f3_desc: "Kapital xavfsizligi biz uchun 1-o'rinda. Xatarlarni qattiq nazorat qiluvchi intellektual tizim.",
      f4_title: "24/5 Uzluksiz Savdo",
      f4_desc: "Osiyo, Yevropa va Amerika sessiyalarini qamrab oladi. Har bir bozor harakatidan foyda chiqarish imkoniyati.",
      f5_title: "To'liq Mobil Nazorat",
      f5_desc: "Smartfoningiz orqali dunyoning istalgan nuqtasidan hisobingiz va daromadingizni kuzatib boring.",
      f6_title: "Yuqori ROI Potensiali",
      f6_desc: "An'anaviy bank omonatlaridan o'nlab barobar yuqori daromadlilik ko'rsatkichlari."
    },
    risk: {
      badge: "Professional Risk Menejment",
      title: "Xavfsizlik — Bu Tasodif Emas,",
      titleHighlight: "Bu Aniq Strategiya",
      desc: "Bozordagi ko'plab robotlar katta foyda va'da qilib, hisobni \"kuyishiga\" (margin call) olib keladi. CZ MINNER EA strategiyasi esa birinchi navbatda kapitalni saqlashga qaratilgan.",
      item1_title: "Past Drawdown (6.19%)",
      item1_desc: "Tarix davomida maksimal pasayish atigi 6.19% ni tashkil etgan. Bu sizning asablaringiz va kapitalingiz tinchligi demakdir.",
      item2_title: "Qat'iy Stop-Loss Tizimi",
      item2_desc: "Har bir ochilgan bitim himoyalangan. Robot hech qachon \"umid\" bilan savdo qilmaydi, faqat algoritm bo'yicha ishlaydi.",
      item3_title: "Yangiliklar Filtri (News Filter)",
      item3_desc: "Kuchli iqtisodiy yangiliklar paytida bozor oldindan aytib bo'lmaydigan holatga kelganda, robot savdoni to'xtatib turadi.",
      card_dd: "Maksimal Pasayish (DD)",
      card_profit: "Umumiy Foyda",
      safe_capital: "Xavfsiz Kapital",
      at_risk: "Xavf Ostida",
      quote: "Haqiqiy investor uchun birinchi qoida — pul yo'qotmaslik. Ikkinchi qoida — birinchi qoidani unutmaslik."
    },
    audience: {
      title: "Ushbu Robot",
      titleHighlight: "Kimlar Uchun?",
      yes_title: "Sizga mos keladi, agar:",
      yes_items: [
        "Passiv daromad olishni istaysiz",
        "Uzoq muddatli investitsiya (3-6 oy+) rejangiz bor",
        "Forex bozorini tahlil qilishga vaqtingiz yo'q",
        "Minimal $1000 sarmoyaga egasiz",
        "Barqarorlikni yuqori riskdan ustun qo'yasiz"
      ],
      no_title: "Sizga mos EMAS, agar:",
      no_items: [
        "Bugun $100 tikib, ertaga $1000 olmoqchisiz",
        "Qarzga olingan pul bilan savdo qilmoqchisiz",
        "Oxirgi pulingizni tikmoqchisiz",
        "Drawdown (vaqtinchalik minus) ko'rishga toqatingiz yo'q",
        "Qimor o'ynash kayfiyatidasiz"
      ]
    },
    pricing: {
      title: "Moliyaviy Erkinlik Sari Qadam",
      desc: "Bu shunchaki dastur emas, bu sizning shaxsiy moliyaviy yordamchingiz. Bir marta sarmoya kiritib, umrbod foydalanish huquqiga ega bo'ling.",
      features: [
        "CZ MINNER EA fayli (.ex5 format)",
        "To'liq Video Qo'llanma (O'rnatish)",
        "Tasdiqlangan 'Set Files' (Sozlamalar)",
        "Shaxsiy Telegram Yordam (Support)",
        "Bepul Yangilanishlar (Updates)",
        "Ishonchli Brokerlar Tavsiyasi"
      ],
      easy_setup: "Sizga hech qanday maxsus bilim kerak emas. O'rnatish jarayoni atigi 5-10 daqiqa vaqt oladi.",
      badge: "CHEKLANGAN TAKLIF",
      plan_name: "To'liq Litsenziya",
      no_monthly: "Oylik to'lovlar yo'q",
      cta: "Telegram Orqali Sotib Olish",
      download: "To'lovdan so'ng darhol yuklab olish"
    },
    faq: {
      title: "Ko'p Beriladigan Savollar",
      desc: "Barcha savollaringizga shaffof va aniq javoblar.",
      items: [
        {
          question: "Bu real hisob statistikasi?",
          answer: "Ha, mutlaqo. Saytda ko'rsatilgan barcha natijalar va MyFxBook havolasi real ECN hisobiga tegishli. Biz demo hisoblar orqali soxta natija ko'rsatishga qarshimiz. Buni 'Verified' belgisi orqali o'zingiz ham tekshirishingiz mumkin."
        },
        {
          question: "Men pul yo'qotishim mumkinmi?",
          answer: "Forex savdosi har doim moliyaviy xatarlarni o'z ichiga oladi. Hech qanday investitsiya 100% kafolatlanmagan. Biroq, CZ MINNER EA kapitalni himoya qilish uchun qat'iy Stop-Loss va 6.19% maksimal drawdown chegarasiga ega. Biz faqat yo'qotishga tayyor bo'lgan erkin mablag'ni investitsiya qilishni maslahat beramiz."
        },
        {
          question: "Minimal depozit qancha bo'lishi kerak?",
          answer: "Standart (Standard/ECN) hisoblar uchun tavsiya etilgan minimal summa $1000. Agar siz kichikroq summa bilan sinab ko'rmoqchi bo'lsangiz, 'Cent' hisobida $100 (10,000 cent) bilan boshlashingiz mumkin."
        },
        {
          question: "Bu xavfli Martingale strategiyasimi?",
          answer: "Yo'q, biz hisobni tezda yo'q qilishga olib keladigan agressiv Martingale usullarini qo'llamaymiz. Robot intellektual algoritm asosida ishlaydi, har bir bitim himoyalangan va yangiliklar vaqtida (News Filter) savdoni to'xtatib turadi."
        },
        {
          question: "Oyiga qancha daromad kutishim mumkin?",
          answer: "Statistikamizga ko'ra, o'rtacha oylik daromad 34.84% ni tashkil etmoqda. Ammo shuni tushunish kerakki, bozor har doim o'zgaruvchan. Ba'zi oylar ko'proq, ba'zilari kamroq foyda bo'lishi mumkin. O'tmishdagi natijalar kelajak uchun aniq kafolat emas."
        },
        {
          question: "Qaysi platforma kerak: MT4 yoki MT5?",
          answer: "Robot faqat MetaTrader 5 (MT5) platformasi uchun yozilgan. MT5 zamonaviyroq, tezroq va orderlarni aniqroq bajaradi. MT4 versiyasi mavjud emas."
        },
        {
          question: "Sotib olgandan keyin yordam beriladimi?",
          answer: "Albatta. Xariddan so'ng sizga to'liq video qo'llanma, 'Set files' (tasdiqlangan sozlamalar) va shaxsiy Telegram yordam xizmati taqdim etiladi. Biz sizning natijaga erishishingizdan manfaatdormiz."
        }
      ]
    },
    cta: {
      badge: "Cheklangan Litsenziyalar Soni",
      title: "Vaqtni Boy Bermang.",
      titleHighlight: "Bugun Harakat Qiling.",
      desc: "Professional darajada savdo qilish uchun yillar sarflash shart emas. CZ MINNER EA bilan bugunoq natijaga erishishni boshlang.",
      investment: "Bir Martalik Investitsiya",
      lifetime: "Umrbod Litsenziya + Updates",
      btn_buy: "Xarid Qilish",
      btn_tg: "Telegram Orqali Yozish",
      contact: "Savollaringiz bormi? Qo'ng'iroq qiling yoki yozing.",
      risk_title: "Risk Ogohlantirishi:",
      risk_text: "Forex bozorida savdo qilish yuqori darajadagi xavf bilan bog'liq. Bizning robot tarixiy ma'lumotlarda yuqori natija ko'rsatgan bo'lsa-da, kelajakdagi daromad kafolatlanmaydi. CZ MINNER EA dasturiy ta'minot bo'lib, bozor o'zgarishlari uchun javobgarlikni o'z zimmasiga olmaydi. Faqat yo'qotishga tayyor bo'lgan mablag' bilan savdo qiling."
    },
    footer: {
      links: {
        privacy: "Maxfiylik Siyosati",
        terms: "Foydalanish Shartlari",
        contact: "Bog'lanish"
      },
      warning_title: "OGOHLANTIRISH:",
      warning_text: "Forex va CFD savdosi yuqori darajadagi xavfga ega va barcha investorlar uchun mos kelmasligi mumkin. Leverage (kredit yelkasi) sizning foydangizga ham, zararingizga ham ishlashi mumkin. Investitsiya kiritishdan oldin, tajribangiz, maqsadlaringiz va tavakkalchilik darajasini diqqat bilan ko'rib chiqing. O'tmishdagi natijalar kelajakdagi daromadni kafolatlamaydi. Ko'rsatilgan statistika haqiqiy hisobdan olingan, ammo bozor sharoitlari o'zgarishi mumkin. Yo'qotishingiz mumkin bo'lgan mablag'dan ortig'ini xavf ostiga qo'ymang.",
      rights: "Barcha huquqlar himoyalangan."
    }
  },
  ru: {
    nav: {
      stats: "Статистика",
      features: "Преимущества",
      pricing: "Цены",
      faq: "FAQ",
      buy: "Купить"
    },
    hero: {
      badge: "Подтвержденные Результаты",
      titleLine1: "Торговля без эмоций.",
      titleLine2: "Точная математика.",
      description: "Профессиональный робот для MetaTrader 5. Рост +145.41%, минимальный риск и железная дисциплина. Не тратьте время на анализ рынка с CZ MINNER EA.",
      cta_primary: "Смотреть результаты",
      cta_secondary: "Мониторинг MyFxBook",
      stat_growth: "Общий Рост",
      stat_profit: "Чистая Прибыль",
      stat_withdraw: "Выведено",
      stat_drawdown: "Макс. Просадка"
    },
    stats: {
      badge: "Система Активна",
      title: "Прозрачные и Подтвержденные",
      titleHighlight: "Результаты",
      description: "Наши результаты основаны не на догадках, а на 100% подтвержденной истории. MyFxBook — самый надежный независимый аудитор в мире Forex.",
      growth: "Рост Эквити",
      growth_sub: "Динамика постоянного роста",
      total_growth: "Общий Рост",
      balance_label: "Текущий Баланс",
      net_profit: "Чистая Прибыль",
      withdraw_label: "Выведено",
      withdraw_sub: "Доказательство вывода средств",
      daily_label: "Среднее в день",
      monthly_growth: "~34.84% Ежемесячный рост",
      abs_gain: "Абсолютный прирост",
      account_type: "Тип счета",
      cta_myfxbook: "Смотреть вживую на MyFxBook",
      disclaimer: "*Данные обновляются с сервера MyFxBook в реальном времени"
    },
    withdrawals: {
      title: "Мы показываем не просто цифры,",
      titleHighlight: "А Реальный Результат",
      titleEnd: "",
      desc: "Многие показывают демо-счета. Мы доказываем вывод реальных денег.",
      card_total: "Всего Выведено",
      card_real: "С Реального Счета",
      verified: "ПОДТВЕРЖДЕНО",
      subtext: "Средства успешно выведены через брокера."
    },
    how: {
      title: "Как",
      titleHighlight: "Это Работает?",
      desc: "Никаких сложностей. Всего 3 простых шага.",
      step1_title: "Покупка и Скачивание",
      step1_desc: "После оплаты вы сразу получите файл советника, видео по установке и инструкцию.",
      step2_title: "Установка в MetaTrader 5",
      step2_desc: "Установите робота в платформу MT5. Загрузите наш 'Set file' (настройки). Это займет 5 минут.",
      step3_title: "Следите за Доходом",
      step3_desc: "Робот начнет торговать 24/7. Вы следите за результатами с телефона и выводите прибыль."
    },
    features: {
      title: "Почему выбирают",
      titleHighlight: "CZ MINNER EA",
      titleEnd: "?",
      desc: "Эмоции, усталость и страх — главные враги трейдера. У нашего робота нет этих недостатков. Только холодная логика и статистика.",
      f1_title: "100% Автоматизация",
      f1_desc: "Робот работает, пока вы отдыхаете или заняты своими делами. Человеческий фактор исключен, только алгоритм.",
      f2_title: "Оптимизация для MT5",
      f2_desc: "Код написан специально для современного терминала MT5. Высокая скорость и точное исполнение ордеров.",
      f3_title: "Минимальная Просадка (6.19%)",
      f3_desc: "Безопасность капитала для нас на 1-м месте. Интеллектуальная система строгого контроля рисков.",
      f4_title: "Торговля 24/5",
      f4_desc: "Охватывает Азиатскую, Европейскую и Американскую сессии. Возможность извлечь прибыль из каждого движения рынка.",
      f5_title: "Полный Мобильный Контроль",
      f5_desc: "Следите за своим счетом и прибылью из любой точки мира через смартфон.",
      f6_title: "Высокий Потенциал ROI",
      f6_desc: "Показатели доходности в десятки раз превышают традиционные банковские вклады."
    },
    risk: {
      badge: "Профессиональный Риск-менеджмент",
      title: "Безопасность — Это Не Случайность,",
      titleHighlight: "Это Точная Стратегия",
      desc: "Многие роботы на рынке обещают огромную прибыль, но приводят к сливу счета (margin call). Стратегия CZ MINNER EA направлена в первую очередь на сохранение капитала.",
      item1_title: "Низкая Просадка (6.19%)",
      item1_desc: "За всю историю максимальная просадка составила всего 6.19%. Это означает спокойствие за ваши нервы и капитал.",
      item2_title: "Строгая система Stop-Loss",
      item2_desc: "Каждая открытая сделка защищена. Робот никогда не торгует на \"авось\", только по алгоритму.",
      item3_title: "Фильтр Новостей (News Filter)",
      item3_desc: "Во время сильных экономических новостей, когда рынок непредсказуем, робот приостанавливает торговлю.",
      card_dd: "Макс. Просадка (DD)",
      card_profit: "Общая Прибыль",
      safe_capital: "Безопасный Капитал",
      at_risk: "Под Риском",
      quote: "Первое правило инвестирования — не теряй деньги. Второе правило — не забывай первое правило."
    },
    audience: {
      title: "Для Кого",
      titleHighlight: "Этот Робот?",
      yes_title: "Вам подходит, если:",
      yes_items: [
        "Вы хотите получать пассивный доход",
        "Планируете долгосрочные инвестиции (3-6 мес+)",
        "Нет времени на анализ рынка Forex",
        "Есть минимальный капитал от $1000",
        "Ставите стабильность выше высокого риска"
      ],
      no_title: "Вам НЕ подходит, если:",
      no_items: [
        "Хотите поставить $100 сегодня и получить $1000 завтра",
        "Собираетесь торговать на заемные деньги",
        "Рискуете последними средствами",
        "Не готовы видеть просадку (временный минус)",
        "Настроены играть как в казино"
      ]
    },
    pricing: {
      title: "Шаг к Финансовой Свободе",
      desc: "Это не просто программа, это ваш личный финансовый помощник. Инвестируйте один раз и получите пожизненный доступ.",
      features: [
        "Файл CZ MINNER EA (формат .ex5)",
        "Полная Видеоинструкция",
        "Проверенные 'Set Files' (Настройки)",
        "Личная Поддержка в Telegram",
        "Бесплатные Обновления",
        "Рекомендации Надежных Брокеров"
      ],
      easy_setup: "Вам не нужны специальные знания. Процесс установки занимает всего 5-10 минут.",
      badge: "ОГРАНИЧЕННОЕ ПРЕДЛОЖЕНИЕ",
      plan_name: "Полная Лицензия",
      no_monthly: "Без ежемесячных платежей",
      cta: "Купить через Telegram",
      download: "Мгновенное скачивание после оплаты"
    },
    faq: {
      title: "Часто Задаваемые Вопросы",
      desc: "Прозрачные и честные ответы на все ваши вопросы.",
      items: [
        {
          question: "Это статистика реального счета?",
          answer: "Да, абсолютно. Все результаты на сайте и ссылка на MyFxBook относятся к реальному ECN счету. Мы против демонстрации результатов с демо-счетов. Вы можете проверить это сами по значку 'Verified'."
        },
        {
          question: "Могу ли я потерять деньги?",
          answer: "Торговля на Forex всегда сопряжена с финансовыми рисками. Никакие инвестиции не гарантированы на 100%. Однако, CZ MINNER EA имеет строгий Stop-Loss и ограничение просадки 6.19% для защиты капитала. Мы рекомендуем инвестировать только свободные средства, которые вы готовы потерять."
        },
        {
          question: "Какой минимальный депозит?",
          answer: "Для стандартных счетов (Standard/ECN) рекомендуемая минимальная сумма — $1000. Если вы хотите протестировать с меньшей суммой, можно начать со $100 (10,000 центов) на центовом счете."
        },
        {
          question: "Это опасная стратегия Мартингейл?",
          answer: "Нет, мы не используем агрессивные методы Мартингейла, которые приводят к быстрой потере депозита. Робот работает на основе интеллектуального алгоритма, каждая сделка защищена, а во время новостей (News Filter) торговля приостанавливается."
        },
        {
          question: "Сколько я могу заработать в месяц?",
          answer: "Согласно нашей статистике, средний ежемесячный доход составляет 34.84%. Однако стоит понимать, что рынок всегда изменчив. В некоторые месяцы прибыль может быть больше, в другие — меньше. Прошлые результаты не гарантируют будущих."
        },
        {
          question: "Какая платформа нужна: MT4 или MT5?",
          answer: "Робот написан только для платформы MetaTrader 5 (MT5). MT5 современнее, быстрее и точнее исполняет ордера. Версии для MT4 нет."
        },
        {
          question: "Будет ли поддержка после покупки?",
          answer: "Конечно. После покупки вам будут предоставлены полная видеоинструкция, 'Set files' (настройки) и личная поддержка в Telegram. Мы заинтересованы в вашем успехе."
        }
      ]
    },
    cta: {
      badge: "Ограниченное количество лицензий",
      title: "Не теряйте время.",
      titleHighlight: "Действуйте сегодня.",
      desc: "Не нужно тратить годы, чтобы торговать на профессиональном уровне. Начните получать результаты с CZ MINNER EA уже сегодня.",
      investment: "Разовая Инвестиция",
      lifetime: "Пожизненная Лицензия + Обновления",
      btn_buy: "Купить",
      btn_tg: "Написать в Telegram",
      contact: "Есть вопросы? Звоните или пишите.",
      risk_title: "Предупреждение о рисках:",
      risk_text: "Торговля на рынке Forex сопряжена с высоким уровнем риска. Хотя наш робот показал высокие результаты на исторических данных, будущая прибыль не гарантирована. CZ MINNER EA — это программное обеспечение, и мы не несем ответственности за изменения рынка. Торгуйте только на те средства, которые готовы потерять."
    },
    footer: {
      links: {
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
        contact: "Контакты"
      },
      warning_title: "ПРЕДУПРЕЖДЕНИЕ:",
      warning_text: "Торговля Forex и CFD сопряжена с высоким риском и может не подходить для всех инвесторов. Кредитное плечо может работать как в вашу пользу, так и против вас. Перед инвестированием тщательно оцените свой опыт, цели и уровень риска. Прошлые результаты не гарантируют будущую прибыль. Представленная статистика взята с реального счета, но рыночные условия могут меняться. Не рискуйте средствами, которые вы не можете позволить себе потерять.",
      rights: "Все права защищены."
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('uz');

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};