/* ============ CARS: edit this list ============
   New cars only. origin: kr | cn | us | eu.   body: sedan | suv.
   fuel: ev | phev | erev | hybrid | petrol.  len and wb are in millimetres.
   REAL MEDIA (replaces the 3D demonstration automatically):
     photos:["photos/zeekr/1.jpg", ...]
     spin:["photos/zeekr/spin/01.jpg", ... 24-36 photos taken around the car, in order]
     panorama:"photos/zeekr/interior360.jpg"   (2:1 photo from a 360 camera; the site must be on web hosting) */
const CARS=[
 {slug:"zeekr-7x",name:"Zeekr 7X",origin:"cn",body:"suv",fuel:"ev",year:2026,trim:"Max RWD, 103 kWh",kw:375,drive:"RWD",battery:103,range:"802 km (CLTC)",len:4825,wb:2925,color:"#c9d2dc",src:"https://en.wikipedia.org/wiki/Zeekr_7X"},
 {slug:"li-l7",name:"Li Auto L7",origin:"cn",body:"suv",fuel:"erev",trim:"Max / Ultra, 52.3 kWh",kw:330,drive:"AWD",battery:52.3,erange:"240 km (WLTC)",len:5050,wb:3005,seats:5,color:"#2d6a5c",src:"https://en.wikipedia.org/wiki/Li_L7"},
 {slug:"byd-song-plus",name:"BYD Song Plus DM-i",origin:"cn",body:"suv",fuel:"phev",year:2025,trim:"26.6 kWh",kw:160,battery:26.6,erange:"128 km (CLTC)",len:4775,wb:2765,seats:5,color:"#e9e7e1",src:"https://data.carnewschina.com/database/byd/byd-song-plus-dm-i/2025"},
 {slug:"byd-seal",name:"BYD Seal",origin:"cn",body:"sedan",fuel:"ev",trim:"82.5 kWh RWD (EU)",kw:230,drive:"RWD",battery:82.5,range:"570 km (WLTP)",len:4800,wb:2920,seats:5,color:"#2f6bd8",src:"https://ev-database.org/car/3515/BYD-SEAL-825-kWh-RWD-Design"},
 {slug:"geely-monjaro",name:"Geely Monjaro",origin:"cn",body:"suv",fuel:"petrol",trim:"2.0T, 8AT AWD",kw:177,drive:"AWD",color:"#3c4452",src:"https://en.wikipedia.org/wiki/Geely_Xingyue_L"},
 {slug:"tesla-model-y",name:"Tesla Model Y",origin:"us",body:"suv",fuel:"ev",trim:"Long Range AWD",kw:286,drive:"AWD",len:4790,wb:2890,seats:5,color:"#a3262f",src:"https://en.wikipedia.org/wiki/Tesla_Model_Y"},
 {slug:"toyota-rav4",name:"Toyota RAV4",origin:"us",body:"suv",fuel:"hybrid",year:2026,trim:"2.5 Hybrid AWD",kw:176,drive:"AWD",len:4597,seats:5,color:"#1f3f6e",src:"https://insideevs.com/reviews/794658/2026-toyota-rav4-hybrid-review/"},
 {slug:"toyota-camry",name:"Toyota Camry",origin:"us",body:"sedan",fuel:"hybrid",year:2027,trim:"Hybrid AWD",kw:173,drive:"AWD",color:"#aeb4bd",src:"https://pressroom.toyota.com/?p=121210"},
 {slug:"hyundai-tucson",name:"Hyundai Tucson Hybrid",origin:"us",body:"suv",fuel:"hybrid",year:2026,trim:"SEL AWD",kw:172,drive:"AWD",len:4641,wb:2769,seats:5,color:"#5b6b52",src:"https://www.cars.com/research/hyundai-tucson_hybrid-2026/specs/473878"},
 {slug:"hyundai-santa-fe",name:"Hyundai Santa Fe Hybrid",origin:"kr",body:"suv",fuel:"hybrid",trim:"1.6T Hybrid, 239 PS",kw:176,len:4830,wb:2815,color:"#4f6457",src:"https://dmassets.hyundai.com/is/content/hyundaiautoever/SANTA_FE_HEV_Tech_and_Specpdf"},
 {slug:"kia-sorento",name:"Kia Sorento Hybrid",origin:"kr",body:"suv",fuel:"hybrid",year:2026,trim:"EX FWD (US-market figures)",kw:169,drive:"FWD",len:4816,color:"#dfe2e4",src:"https://www.cars.com/research/kia-sorento_hybrid-2026/specs/480775"},
 {slug:"vw-id4",name:"Volkswagen ID.4",origin:"eu",body:"suv",fuel:"ev",year:2027,trim:"Pro, 77 kWh",kw:210,drive:"RWD",battery:77,range:"up to 574 km (WLTP)",len:4584,wb:2771,seats:5,color:"#5d6470",src:"https://ev-database.org/car/3875/Volkswagen-ID4-Pro-77-kWh"},
 {slug:"skoda-kodiaq",name:"Škoda Kodiaq",origin:"eu",body:"suv",fuel:"petrol",trim:"2.0 TSI 4x4, 204 hp",kw:150,drive:"AWD",len:4758,wb:2791,seats:5,color:"#1d4a43",src:"https://www.auto-data.net/en/skoda-kodiaq-ii-2.0-tsi-204hp-4x4-dsg-49889"}
];
/* Real photos of each model from Wikimedia Commons (free licences; the author and licence are on each file page).
   out = outside, in = interior. Replace with the dealer's own pictures by adding photos / inside to a car above. */
const WIKI={
 "zeekr-7x":{out:["Zeekr 7X 005.jpg","Zeekr 7X 002.jpg","2024 Zeekr 7X front view.png"]},
 "li-l7":{out:["Li Auto L7 001.jpg"]},
 "byd-song-plus":{out:["2023 BYD Song Plus DM-i.jpg","2023 BYD Song Plus DM-i (front).jpg"]},
 "byd-seal":{out:["BYD Seal 2023010703.jpg","BYD Seal 006.jpg"],in:["The interior of BYD SEAL.jpg"]},
 "geely-monjaro":{out:["Geely Monjaro.jpg","Geely Xingyue L 001.jpg"]},
 "tesla-model-y":{out:["Tesla Model Y facelift 001.jpg","Tesla Model Y Juniper Stealth Grey (1).jpg"],in:["Tesla Model Y 2025 interior.jpg"]},
 "toyota-rav4":{out:["Toyota RAV4 2026 20260202.jpg","Japan Mobility Show Kansai 2025 (20) - Toyota RAV4 HEV CORE (XA60).jpg"]},
 "toyota-camry":{out:["2025 Toyota Camry Hybrid XSE AWD (United States) front view.png","2025 Toyota Camry Hybrid LE in Celestial Silver Metallic, front left.jpg"],in:["2025 Toyota Camry Hybrid XSE (United States) interior.png"]},
 "hyundai-tucson":{out:["Hyundai Tucson NX4 1.6 GLS HEV Pine Green Matte - front.jpg","Hyundai Tucson (NX4, SWB) Facelift IMG 2347.jpg"],in:["HYUNDAI TUCSON HYBRID (NX4) CHINA VERSION INTERIOR.jpg"]},
 "hyundai-santa-fe":{out:["2024 Hyundai Santa Fe (MX5) IMG 5295.jpg","2024 Hyundai Santa Fe (MX5) 01.jpg","2024 Hyundai Santa Fe (MX5) 02.jpg"]},
 "kia-sorento":{out:["Kia Sorento Hybrid MQ4 HEV PE Snow White Pearl (5).jpg","Kia Sorento Hybrid MQ4 HEV PE Snow White Pearl (3).jpg"]},
 "vw-id4":{out:["Volkswagen ID.4 IMG 4307.jpg","Volkswagen ID.4 1X7A0360.jpg"]},
 "skoda-kodiaq":{out:["Škoda Kodiaq II IMG 9433.jpg"]}
};
const COMPANY={name:"Royal Auto Import",logoTop:"ROYAL",logoBottom:"AUTO IMPORT",phone:"+374 93 588558",map:"",listing:"https://www.spyur.am/en/companies/royal-auto-import/45208/"};
const FEATURED=["hyundai-santa-fe","zeekr-7x","tesla-model-y"];
const SOURCES=[["PAN.am","https://www.pan.am/en/627511"],["Radar.am","https://radar.am/en/news/social-2788924853/"],["TKS.ru","https://www.tks.ru/autonews/2026/08/07/0013/eek-uvelichila-kvotu-armenii-na-besposhlinnyij-vvoz-elektromobilej/print/"],["Carawon","https://carawon.com/en/import-to-armenia"]];

const T={
en:{hatchback:"Hatchback",wagon:"Wagon",minivan:"Minivan",pickup:"Pickup",diesel:"Diesel",price:"Price",tabPhotos:"Photos",tabInside:"Interior photos",tabOut:"3D outside",tabIn:"3D interior",photoTag:"Photo",photoNote:"Real photo of this model, not of a car in stock. Market version and trim may differ.",credit:"Wikimedia Commons: author and licence",noInside:"We do not have an interior photo of this model yet. Ask us for photos of the actual car.",photoFail:"The photo could not load. Check your internet connection.",prev:"Previous photo",next:"Next photo",swipe:"Swipe for more",catalogNote:"Example models. Photos show the model, not a car in stock. Call {name} to confirm availability, exact specification and price.",faqPic:"Photos are from Wikimedia Commons and show the model, not our stock. The 3D views are demonstrations. Ask us for photos of the actual car.",mHome:"Home",mCars:"Cars",mOrder:"Request",mContacts:"Contacts",mCall:"Call",
 nav:{home:"Home",cars:"New cars",countries:"Countries",order:"How to order",faq:"Questions",about:"About us",contacts:"Contacts",korea:"From South Korea",china:"From China",usa:"From the USA",europe:"From Europe"},
 h1a:"New cars from",h1b:"Korea, China, USA and Europe",lead:"{name} sources cars and delivers them to Armenia, including customs clearance and logistics. View each model in 360°, then call us for price and timing.",
 seeCars:"See new cars",call:"Call",hours:"Opening hours",closes:"11:00–00:00",address:"Address",short:"58/2 Arno Babajanyan St., Yerevan",full:"58/2 Arno Babajanyan St., Yerevan 0064, Armenia (Malatia-Sebastia district)",
 cn:"China",us:"USA",from_cn:"From China",from_us:"From the USA",models:"Models",all:"All",sedan:"Sedan",suv:"SUV",ev:"Electric",phev:"Plug-in hybrid",erev:"Range-extended electric",hybrid:"Hybrid",petrol:"Petrol",
 search:"Search make or model",sort:"Sort",byName:"By name",byPower:"Most powerful first",found:"Found",saved:"Saved",save:"Save",compare:"Compare",selected:"Selected",clear:"Clear",max3:"You can compare up to 3 cars",empty:"No cars match. Change the filters or call us.",reset:"Clear filters",
 onRequest:"Price on request",details:"View car and 360°",detailsPlain:"View car",phoneHint:"Format: +374 91 123456 (8 digits after +374). Start: 33, 43, 91, 96, 99, 41, 44, 55, 95, 49, 77, 93, 94, 98.",nameHint:"Letters only. No numbers or links.",budgetHint:"Numbers only, for example 400.000",demoTag:"3D preview",
 origin:"Sourcing region",body:"Body",fuel:"Powertrain",year:"Model year",version:"Version shown",power:"Power",drive:"Drive",battery:"Battery",range:"Range",erange:"Electric-only range",length:"Length",wheelbase:"Wheelbase",seats:"Seats",specs:"Specifications",source:"Specification source",specNote:"Figures depend on market and trim. Confirm them for the exact car before you order.",askCar:"Ask about this car",similar:"More cars from the same region",
 hintOut:"Drag to turn the car",hintIn:"Drag to look around",demoOut:"3D demonstration. The shape is simplified and is not the real model.",demoIn:"3D demonstration cabin. It is not the interior of this model.",realMedia:"Photos of this car",spinOn:"Auto-rotate",zoomIn:"Zoom in",zoomOut:"Zoom out",fullscreen:"Full screen",colour:"Preview colour",trim:"Seat colour",seatDriver:"Driver seat",seatPass:"Front passenger",seatRear:"Rear seat",noGl:"3D view is not available in this browser.",loading:"Loading 360° photo…",loadFail:"The 360° photo could not be loaded.",
 featured:"Popular models to ask about",allCars:"All new cars",cnShort:"Electric, plug-in and petrol models from Chinese brands.",usShort:"New cars in American-market versions.",
 howTitle:"How ordering works",howLead:"These are the usual steps for bringing in a car. Ask us to confirm terms and timing for your order.",
 steps:[["Choose a model","Pick body type, powertrain, colour and the features you need."],["Get a calculation","Ask for the full price: car, delivery, customs, VAT and registration."],["Agree in writing","Check the contract, the exact specification, payment stages, delivery date and refund terms."],["Delivery","The car travels to Armenia. Ask for the VIN and updates on its location."],["Customs and checks","The car is cleared through customs and passes technical inspection."],["Registration and handover","Inspect the car, receive the documents and register it with the Road Police."]],
 checkTitle:"Check before you pay",checks:["The VIN and that the car is new","The total price with customs and VAT","Warranty: who provides it and where repairs are done","Delivery date and what happens if it is late","Charging connector and adapter for electric cars","Language of the screen and which apps work in Armenia"],
 customsTitle:"Import rules in Armenia",checked:"Checked on 1 December 2026. Rules change, so confirm them before ordering.",
 customs:["The import VAT exemption for electric cars expires on 1 January 2027, according to the Ministry of Economy as reported in November 2026. The standard VAT rate is 20%.","No decision on 2027 customs benefits for electric cars had been adopted at the time of the check.","For 2026 Armenia had a quota of 20,000 electric cars free of customs duty.","Only left-hand-drive cars can be registered.","Registration needs customs clearance, technical inspection, insurance, your ID and the vehicle origin certificate."],
 cnTitle:"New cars from China",cnLead:"Chinese brands offer many electric and hybrid models with large screens and driver assistance. Check these points before ordering.",
 cnBlocks:[["Range figures","Chinese data often uses the CLTC test, which usually gives higher numbers than WLTP. Real range depends on speed, weather and heating."],["Charging","China-market cars use the GB/T connector. Check that it suits the chargers you will use, or ask about an adapter."],["Software","Ask which menu languages are available and whether navigation, phone apps and updates work in Armenia."],["Warranty and parts","A factory warranty for the Chinese market may not apply abroad. Get the warranty terms in writing."],["Types of electric car","Electric: battery only. Plug-in hybrid: charges from a socket and also uses petrol. Range-extended: electric motors drive the car and a petrol engine makes electricity."]],
 usTitle:"New cars from America",usLead:"American-market versions differ from European ones. Check these points before ordering.",
 usBlocks:[["Delivery route","Cars from the US usually go by sea to Poti in Georgia, then by road to Yerevan. One industry source estimates 35 to 45 days from the US East Coast. This is not a promise from {name}."],["Units","Dashboards may show miles, mph and Fahrenheit. Ask whether these can be switched to metric units."],["Charging","US-market electric cars use NACS or CCS1 connectors. Check chargers and adapters before ordering."],["Warranty","A US factory warranty may not be valid in Armenia. Ask who covers repairs."],["Lights and radio","Headlights, turn signals and radio frequencies can differ. Ask whether changes are needed for inspection and daily use."]],
 faqTitle:"Frequent questions",faq:[["Do you sell used cars?","This site presents new cars only."],["How much does a car cost?","The price depends on the model, trim, exchange rate, delivery and customs. Call {phone} for a calculation."],["How long does delivery take?","It depends on the country, route and availability. Ask for a date and have it written in the contract."],["Can I choose the colour and trim?","Tell us what you want. We will confirm which options can be ordered."],["Is there a warranty?","Warranty terms differ by brand and country of purchase. Ask for them in writing before paying."],["Can I get a loan or trade in my car?","Please call to ask about payment options."],["Are the pictures real?","The 3D views are demonstrations. Ask us for photos of the actual car."],["Can I visit?","Yes. Our address is {short}. Opening hours: {hours}. Call first to ask which cars you can see."],["Do you handle customs clearance and delivery?","Yes. {name}'s work includes customs clearance and logistics to Armenia. Ask which of these costs are included in your price."],["Which countries do the cars come from?","South Korea, China, the United States and European Union markets."]],
 aboutTitle:"About {name}",aboutLead:"{name} is an Armenian vehicle import enterprise: a well-established automotive import and sales company with roughly two decades of market experience.",aboutBlocks:[["Industry experience","About 20 years in the Armenian market."],["International partnership","Official representative of AutoWini in Armenia."],["What we import","Passenger cars, hybrids and electric vehicles, delivered directly to Armenia."],["Sourcing regions","South Korea, China, the United States and the European Union."],["Customs and logistics","We source and deliver cars, including customs clearance and logistics."],["Visit us","{short}. Opening hours: {hours}."]],
 reqTitle:"Send a request",reqLead:"Fill in your wishes, then send the ready message to {phone} or call us.",model:"Model",anyModel:"Not decided yet",budget:"Budget (֏)",name:"Your name",phone:"Your phone",message:"Your message",hello:"Hello {name}, I want to ask about ordering a new car.",copy:"Copy",copied:"Copied",select:"Select and copy",sms:"Open SMS",
 contactsTitle:"Contacts",copyPhone:"Copy number",directions:"Open map",hoursNote:"Monday to Sunday, 11:00–00:00",compareTitle:"Compare cars",compareEmpty:"Choose two or three cars in the catalogue to compare them.",sources:"Sources",menu:"Menu",theme:"Switch theme",notFound:"This page does not exist.",
 experience:"Experience",
 expVal:"~20 years",
 expNote:"in Armenia",
 partner:"AutoWini in Armenia",
 partnerVal:"Official representative",
 daily:"every day",
 kr:"South Korea",
 eu:"Europe (EU)",
 from_kr:"From South Korea",
 from_eu:"From Europe",
 regions:"Where we source cars",
 krShort:"Models from Korean brands. We are the official AutoWini representative.",
 euShort:"New cars in European-market versions.",
 countriesTitle:"Where we source cars",
 countriesLead:"South Korea, China, the United States and the European Union. Choose a region to see example models and what to check.",
 krTitle:"New cars from South Korea",
 krLead:"{name} is the official representative of AutoWini in Armenia. Check these points before ordering.",
 krBlocks:[["AutoWini","AutoWini is a Korean vehicle export platform. For any car offered to you, ask for the VIN, mileage and condition report, so you know exactly whether it is new."],["Delivery route","Ask which route and port the car will take and how long it should take. Have the date written in the contract."],["Language and software","Korean-market cars may have Korean menus and navigation. Ask whether the language can be changed and what works in Armenia."],["Charging","Korean-market electric cars generally use the CCS1 connector for fast charging. Check chargers and adapters before ordering."],["Warranty","A Korean factory warranty may not be valid in Armenia. Ask who covers repairs."]],
 euTitle:"New cars from Europe",
 euLead:"Cars sourced from European Union countries. Check these points before ordering.",
 euBlocks:[["Price and taxes","Ask whether the quoted price excludes European VAT and which Armenian import charges are included."],["Delivery route","Ask which route the car will take and the expected arrival date."],["Documents","Ask for the VIN, invoice and certificate of conformity before paying."],["Charging","European electric cars use Type 2 and CCS2 connectors. Check that your chargers match."],["Warranty","Ask whether the manufacturer warranty applies in Armenia and who covers repairs."]],
 copyAddress:"Copy address",
 listing:"Company listing on Spyur"
},
ru:{hatchback:"Хэтчбек",wagon:"Универсал",minivan:"Минивэн",pickup:"Пикап",diesel:"Дизель",price:"Цена",tabPhotos:"Фото",tabInside:"Фото салона",tabOut:"3D снаружи",tabIn:"3D салон",photoTag:"Фото",photoNote:"Настоящее фото этой модели, но не машины в наличии. Версия рынка и комплектация могут отличаться.",credit:"Wikimedia Commons: автор и лицензия",noInside:"Фото салона этой модели пока нет. Попросите у нас снимки конкретной машины.",photoFail:"Фото не загрузилось. Проверьте интернет.",prev:"Предыдущее фото",next:"Следующее фото",swipe:"Листайте",catalogNote:"Примеры моделей. Фото показывают модель, а не машину в наличии. Наличие, точную комплектацию и цену уточняйте в {name}.",faqPic:"Фото взяты из Wikimedia Commons и показывают модель, а не наши машины. 3D-виды — демонстрация. Попросите у нас фото конкретной машины.",mHome:"Главная",mCars:"Авто",mOrder:"Заявка",mContacts:"Контакты",mCall:"Звонок",
 nav:{home:"Главная",cars:"Новые авто",countries:"Страны",order:"Как заказать",faq:"Вопросы",about:"О нас",contacts:"Контакты",korea:"Из Южной Кореи",china:"Из Китая",usa:"Из США",europe:"Из Европы"},
 h1a:"Новые автомобили из",h1b:"Кореи, Китая, США и Европы",lead:"{name} подбирает автомобили и доставляет их в Армению, включая таможенное оформление и логистику. Посмотрите модель в 360°, а цену и сроки уточните по телефону.",
 seeCars:"Смотреть новые авто",call:"Позвонить",hours:"Часы работы",closes:"11:00–00:00",address:"Адрес",short:"ул. Арно Бабаджаняна, 58/2, Ереван",full:"Армения, 0064, Ереван, ул. Арно Бабаджаняна, здание 58/2 (адм. район Малатия-Себастия)",
 cn:"Китай",us:"США",from_cn:"Из Китая",from_us:"Из США",models:"Моделей",all:"Все",sedan:"Седан",suv:"Кроссовер / SUV",ev:"Электромобиль",phev:"Подключаемый гибрид",erev:"Электро с генератором",hybrid:"Гибрид",petrol:"Бензин",
 search:"Поиск по марке или модели",sort:"Сортировка",byName:"По названию",byPower:"Сначала мощные",found:"Найдено",saved:"Избранное",save:"В избранное",compare:"Сравнить",selected:"Выбрано",clear:"Очистить",max3:"Сравнить можно не более 3 машин",empty:"Подходящих машин нет. Измените фильтры или позвоните нам.",reset:"Сбросить фильтры",
 onRequest:"Цена по запросу",details:"Смотреть авто и 360°",detailsPlain:"Смотреть авто",phoneHint:"Формат: +374 91 123456 (8 цифр после +374). Начало: 33, 43, 91, 96, 99, 41, 44, 55, 95, 49, 77, 93, 94, 98.",nameHint:"Только буквы. Без цифр и ссылок.",budgetHint:"Только цифры, например 400.000",demoTag:"3D-превью",
 origin:"Регион заказа",body:"Кузов",fuel:"Силовая установка",year:"Модельный год",version:"Показанная версия",power:"Мощность",drive:"Привод",battery:"Батарея",range:"Запас хода",erange:"Запас хода на электротяге",length:"Длина",wheelbase:"Колёсная база",seats:"Мест",specs:"Характеристики",source:"Источник характеристик",specNote:"Цифры зависят от рынка и комплектации. Перед заказом проверьте их для конкретной машины.",askCar:"Спросить об этой машине",similar:"Другие машины из того же региона",
 hintOut:"Потяните, чтобы повернуть машину",hintIn:"Потяните, чтобы осмотреться",demoOut:"3D-демонстрация. Форма упрощена и не повторяет настоящую модель.",demoIn:"3D-демонстрация салона. Это не интерьер данной модели.",realMedia:"Фотографии этой машины",spinOn:"Автоповорот",zoomIn:"Приблизить",zoomOut:"Отдалить",fullscreen:"На весь экран",colour:"Цвет для просмотра",trim:"Цвет сидений",seatDriver:"Место водителя",seatPass:"Пассажир спереди",seatRear:"Задний ряд",noGl:"3D-просмотр недоступен в этом браузере.",loading:"Загружается фото 360°…",loadFail:"Не удалось загрузить фото 360°.",
 featured:"Популярные модели",allCars:"Все новые авто",cnShort:"Электромобили, гибриды и бензиновые модели китайских брендов.",usShort:"Новые машины в версиях для американского рынка.",
 howTitle:"Как проходит заказ",howLead:"Это обычные этапы доставки автомобиля. Условия и сроки вашего заказа уточните у нас.",
 steps:[["Выбор модели","Выберите кузов, двигатель, цвет и нужные опции."],["Расчёт цены","Попросите полную стоимость: машина, доставка, пошлина, НДС и регистрация."],["Договор","Проверьте договор, комплектацию, этапы оплаты, срок поставки и условия возврата."],["Доставка","Машина едет в Армению. Запросите VIN и сообщения о её местонахождении."],["Таможня и осмотр","Автомобиль проходит таможенное оформление и технический осмотр."],["Регистрация и выдача","Осмотрите машину, получите документы и зарегистрируйте её в дорожной полиции."]],
 checkTitle:"Проверьте до оплаты",checks:["VIN и то, что машина новая","Полную цену с пошлиной и НДС","Гарантию: кто её даёт и где ремонтируют","Срок поставки и что будет при задержке","Разъём зарядки и переходник для электромобиля","Язык экрана и какие приложения работают в Армении"],
 customsTitle:"Правила ввоза в Армению",checked:"Проверено 1 декабря 2026 г. Правила меняются, уточняйте их до заказа.",
 customs:["Освобождение электромобилей от НДС при ввозе действует до 1 января 2027 г. (по данным Министерства экономики, сообщения за ноябрь 2026 г.). Стандартная ставка НДС — 20%.","Решение о таможенных льготах для электромобилей на 2027 г. на дату проверки не было принято.","На 2026 г. Армении выделена квота на беспошлинный ввоз 20 000 электромобилей.","Регистрируются только машины с левым рулём.","Для регистрации нужны таможенное оформление, техосмотр, страховка, паспорт и сертификат происхождения автомобиля."],
 cnTitle:"Новые автомобили из Китая",cnLead:"У китайских брендов много электрических и гибридных моделей с большими экранами и помощниками водителя. Перед заказом проверьте следующее.",
 cnBlocks:[["Запас хода","В китайских данных часто используется цикл CLTC, он обычно даёт цифры выше, чем WLTP. Реальный пробег зависит от скорости, погоды и отопления."],["Зарядка","Машины для рынка Китая имеют разъём GB/T. Проверьте, подходит ли он к вашим зарядным станциям, или спросите о переходнике."],["Программы","Уточните языки меню и работают ли в Армении навигация, приложения и обновления."],["Гарантия и запчасти","Заводская гарантия для китайского рынка может не действовать за рубежом. Получите условия письменно."],["Типы электромобилей","Электромобиль: только батарея. Подключаемый гибрид: заряжается от розетки и использует бензин. С генератором: колёса крутят электромоторы, а бензиновый двигатель вырабатывает ток."]],
 usTitle:"Новые автомобили из Америки",usLead:"Версии для американского рынка отличаются от европейских. Перед заказом проверьте следующее.",
 usBlocks:[["Маршрут","Машины из США обычно идут морем в Поти (Грузия), затем по дороге в Ереван. Один отраслевой источник оценивает путь с восточного побережья в 35–45 дней. Это не обязательство {name}."],["Единицы измерения","Приборы могут показывать мили, мили в час и градусы Фаренгейта. Спросите, переключаются ли они на метрические."],["Зарядка","Электромобили для рынка США имеют разъёмы NACS или CCS1. Проверьте станции и переходники до заказа."],["Гарантия","Американская заводская гарантия может не действовать в Армении. Спросите, кто отвечает за ремонт."],["Свет и радио","Фары, поворотники и радиочастоты могут отличаться. Спросите, нужны ли переделки для техосмотра и эксплуатации."]],
 faqTitle:"Частые вопросы",faq:[["Вы продаёте машины с пробегом?","На этом сайте представлены только новые автомобили."],["Сколько стоит машина?","Цена зависит от модели, комплектации, курса, доставки и таможни. Для расчёта позвоните {phone}."],["Сколько ждать доставку?","Зависит от страны, маршрута и наличия. Попросите назвать дату и записать её в договор."],["Можно выбрать цвет и комплектацию?","Скажите, что вам нужно. Мы уточним, какие варианты можно заказать."],["Есть гарантия?","Условия зависят от бренда и страны покупки. Запросите их письменно до оплаты."],["Есть кредит или trade-in?","О способах оплаты спросите по телефону."],["Изображения настоящие?","3D-виды — демонстрация. Попросите у нас фото конкретной машины."],["Можно приехать?","Да. Наш адрес: {short}. Часы работы: {hours}. Позвоните заранее и уточните, какие машины можно посмотреть."],["Вы занимаетесь таможней и доставкой?","Да. {name} берёт на себя таможенное оформление и логистику до Армении. Уточните, какие из этих расходов входят в вашу цену."],["Из каких стран привозят машины?","Из Южной Кореи, Китая, США и стран Европейского союза."]],
 aboutTitle:"О компании {name}",aboutLead:"{name} — армянское предприятие по импорту автомобилей: авторитетная компания по импорту и продаже автомобилей с опытом на рынке около двух десятилетий.",aboutBlocks:[["Опыт в отрасли","Около 20 лет на рынке Армении."],["Международное партнёрство","Официальный представитель AutoWini в Армении."],["Что мы привозим","Легковые автомобили, гибриды и электромобили с доставкой прямо в Армению."],["Регионы поставок","Южная Корея, Китай, США и Европейский союз."],["Таможня и логистика","Подбираем и доставляем автомобили, включая таможенное оформление и логистику."],["Приезжайте","{short}. Часы работы: {hours}."]],
 reqTitle:"Оставить заявку",reqLead:"Укажите пожелания, затем отправьте готовое сообщение на {phone} или позвоните.",model:"Модель",anyModel:"Ещё не выбрал",budget:"Бюджет (֏)",name:"Ваше имя",phone:"Ваш телефон",message:"Ваше сообщение",hello:"Здравствуйте, {name}! Хочу узнать о заказе нового автомобиля.",copy:"Скопировать",copied:"Скопировано",select:"Выделите и скопируйте",sms:"Открыть SMS",
 contactsTitle:"Контакты",copyPhone:"Скопировать номер",directions:"Открыть карту",hoursNote:"Понедельник–воскресенье, 11:00–00:00",compareTitle:"Сравнение автомобилей",compareEmpty:"Выберите в каталоге две или три машины для сравнения.",sources:"Источники",menu:"Меню",theme:"Сменить тему",notFound:"Такой страницы нет.",
 experience:"Опыт",
 expVal:"~20 лет",
 expNote:"в Армении",
 partner:"AutoWini в Армении",
 partnerVal:"Официальный представитель",
 daily:"ежедневно",
 kr:"Южная Корея",
 eu:"Европа (ЕС)",
 from_kr:"Из Южной Кореи",
 from_eu:"Из Европы",
 regions:"Откуда мы привозим автомобили",
 krShort:"Модели корейских брендов. Мы официальный представитель AutoWini.",
 euShort:"Новые машины в версиях для европейского рынка.",
 countriesTitle:"Откуда мы привозим автомобили",
 countriesLead:"Южная Корея, Китай, США и Европейский союз. Выберите регион, чтобы увидеть примеры моделей и что проверить.",
 krTitle:"Новые автомобили из Южной Кореи",
 krLead:"{name} — официальный представитель AutoWini в Армении. Перед заказом проверьте следующее.",
 krBlocks:[["AutoWini","AutoWini — корейская платформа по экспорту автомобилей. Для любой предложенной машины попросите VIN, пробег и отчёт о состоянии, чтобы точно знать, новая ли она."],["Маршрут","Уточните маршрут, порт и срок доставки. Попросите записать дату в договор."],["Язык и программы","В машинах для корейского рынка меню и навигация могут быть на корейском. Спросите, меняется ли язык и что работает в Армении."],["Зарядка","Электромобили для рынка Кореи обычно используют разъём CCS1 для быстрой зарядки. Проверьте станции и переходники до заказа."],["Гарантия","Корейская заводская гарантия может не действовать в Армении. Спросите, кто отвечает за ремонт."]],
 euTitle:"Новые автомобили из Европы",
 euLead:"Автомобили из стран Европейского союза. Перед заказом проверьте следующее.",
 euBlocks:[["Цена и налоги","Спросите, вычтен ли из цены европейский НДС и какие армянские платежи за ввоз включены."],["Маршрут","Уточните маршрут и ожидаемую дату прибытия."],["Документы","До оплаты попросите VIN, инвойс и сертификат соответствия."],["Зарядка","Европейские электромобили используют разъёмы Type 2 и CCS2. Проверьте, подходят ли ваши зарядные станции."],["Гарантия","Спросите, действует ли гарантия производителя в Армении и кто отвечает за ремонт."]],
 copyAddress:"Скопировать адрес",
 listing:"Компания в справочнике Spyur"
},
hy:{hatchback:"Հեչբեք",wagon:"Ունիվերսալ",minivan:"Մինիվեն",pickup:"Պիկապ",diesel:"Դիզել",price:"Գին",tabPhotos:"Լուսանկարներ",tabInside:"Սրահի լուսանկարներ",tabOut:"3D դրսից",tabIn:"3D սրահ",photoTag:"Լուսանկար",photoNote:"Այս մոդելի իրական լուսանկարն է, ոչ թե առկա մեքենայի։ Շուկայի տարբերակը և կոմպլեկտացիան կարող են տարբերվել։",credit:"Wikimedia Commons՝ հեղինակ և լիցենզիա",noInside:"Այս մոդելի սրահի լուսանկար դեռ չունենք։ Խնդրեք մեզնից կոնկրետ մեքենայի լուսանկարները։",photoFail:"Լուսանկարը չբեռնվեց։ Ստուգեք ինտերնետ կապը։",prev:"Նախորդ լուսանկարը",next:"Հաջորդ լուսանկարը",swipe:"Սահեցրեք",catalogNote:"Օրինակ մոդելներ։ Լուսանկարները ցույց են տալիս մոդելը, ոչ թե առկա մեքենան։ Առկայությունը, կոմպլեկտացիան և գինը ճշտեք {name}-ում։",faqPic:"Լուսանկարները Wikimedia Commons-ից են և ցույց են տալիս մոդելը, ոչ թե մեր մեքենաները։ 3D տեսքերը ցուցադրական են։ Խնդրեք մեզնից կոնկրետ մեքենայի լուսանկարները։",mHome:"Գլխավոր",mCars:"Ավտո",mOrder:"Հայտ",mContacts:"Կապ",mCall:"Զանգ",
 nav:{home:"Գլխավոր",cars:"Նոր մեքենաներ",countries:"Երկրներ",order:"Պատվիրել",faq:"Հարցեր",about:"Մեր մասին",contacts:"Կապ",korea:"Հարավային Կորեայից",china:"Չինաստանից",usa:"ԱՄՆ-ից",europe:"Եվրոպայից"},
 h1a:"Նոր մեքենաներ",h1b:"Կորեայից, Չինաստանից, ԱՄՆ-\u2060ից և Եվրոպայից",lead:"{name}-ը ընտրում և Հայաստան է հասցնում ավտոմեքենաներ՝ ներառյալ մաքսազերծումն ու լոգիստիկան։ Դիտեք մոդելը 360°, իսկ գինն ու ժամկետը ճշտեք զանգով։",
 seeCars:"Դիտել նոր մեքենաները",call:"Զանգահարել",hours:"Աշխատաժամեր",closes:"11:00–00:00",address:"Հասցե",short:"Առնո Բաբաջանյան 58/2, Երևան",full:"Հայաստան, 0064, Երևան, Առնո Բաբաջանյան փ., 58/2 շենք (Մալաթիա-Սեբաստիա վարչական շրջան)",
 cn:"Չինաստան",us:"ԱՄՆ",from_cn:"Չինաստանից",from_us:"ԱՄՆ-\u2060ից",models:"Մոդելներ",all:"Բոլորը",sedan:"Սեդան",suv:"Ամենագնաց",ev:"Էլեկտրական",phev:"Լիցքավորվող հիբրիդ",erev:"Էլեկտրական՝ գեներատորով",hybrid:"Հիբրիդ",petrol:"Բենզին",
 search:"Որոնել մակնիշով կամ մոդելով",sort:"Դասավորել",byName:"Ըստ անվան",byPower:"Նախ հզորները",found:"Գտնված",saved:"Պահվածներ",save:"Պահել",compare:"Համեմատել",selected:"Ընտրված",clear:"Մաքրել",max3:"Կարելի է համեմատել առավելագույնը 3 մեքենա",empty:"Համապատասխան մեքենա չկա։ Փոխեք ընտրությունը կամ զանգահարեք մեզ։",reset:"Մաքրել ընտրությունը",
 onRequest:"Գինը՝ ըստ հարցման",details:"Դիտել մեքենան և 360°",detailsPlain:"Դիտել մեքենան",phoneHint:"Ձևաչափ՝ +374 91 123456 (8 թվանշան +374-ից հետո)։ Սկիզբ՝ 33, 43, 91, 96, 99, 41, 44, 55, 95, 49, 77, 93, 94, 98։",nameHint:"Միայն տառեր։ Առանց թվերի և հղումների։",budgetHint:"Միայն թվեր, օրինակ՝ 400.000",demoTag:"3D նախադիտում",
 origin:"Պատվերի տարածաշրջան",body:"Թափք",fuel:"Շարժիչի տեսակ",year:"Մոդելի տարի",version:"Ներկայացված տարբերակ",power:"Հզորություն",drive:"Քարշակ",battery:"Մարտկոց",range:"Վազքի պաշար",erange:"Վազք միայն էլեկտրաէներգիայով",length:"Երկարություն",wheelbase:"Անիվային բազա",seats:"Տեղեր",specs:"Տեխնիկական տվյալներ",source:"Տվյալների աղբյուր",specNote:"Թվերը կախված են շուկայից և կոմպլեկտացիայից։ Պատվիրելուց առաջ ճշտեք դրանք կոնկրետ մեքենայի համար։",askCar:"Հարցնել այս մեքենայի մասին",similar:"Այլ մեքենաներ նույն տարածաշրջանից",
 hintOut:"Քաշեք՝ մեքենան պտտելու համար",hintIn:"Քաշեք՝ շուրջը նայելու համար",demoOut:"3D ցուցադրություն։ Ձևը պարզեցված է և իրական մոդելը չէ։",demoIn:"Սրահի 3D ցուցադրություն։ Սա այս մոդելի սրահը չէ։",realMedia:"Այս մեքենայի լուսանկարները",spinOn:"Ինքնապտույտ",zoomIn:"Մոտեցնել",zoomOut:"Հեռացնել",fullscreen:"Ամբողջ էկրանով",colour:"Դիտման գույն",trim:"Նստատեղերի գույն",seatDriver:"Վարորդի տեղ",seatPass:"Առջևի ուղևոր",seatRear:"Հետևի շարք",noGl:"3D դիտումը հասանելի չէ այս դիտարկիչում։",loading:"360° լուսանկարը բեռնվում է…",loadFail:"Չհաջողվեց բեռնել 360° լուսանկարը։",
 featured:"Հայտնի մոդելներ",allCars:"Բոլոր նոր մեքենաները",cnShort:"Չինական ապրանքանիշերի էլեկտրական, հիբրիդային և բենզինային մոդելներ։",usShort:"Նոր մեքենաներ՝ ամերիկյան շուկայի տարբերակներով։",
 howTitle:"Ինչպես է ընթանում պատվերը",howLead:"Սրանք մեքենա ներկրելու սովորական փուլերն են։ Ձեր պատվերի պայմաններն ու ժամկետը ճշտեք մեզ մոտ։",
 steps:[["Մոդելի ընտրություն","Ընտրեք թափքը, շարժիչը, գույնը և անհրաժեշտ հարմարությունները։"],["Գնի հաշվարկ","Խնդրեք ամբողջական արժեքը՝ մեքենա, առաքում, մաքսատուրք, ԱԱՀ և գրանցում։"],["Գրավոր պայմանագիր","Ստուգեք պայմանագիրը, կոմպլեկտացիան, վճարման փուլերը, առաքման ժամկետը և գումարի վերադարձի պայմանները։"],["Առաքում","Մեքենան ուղևորվում է Հայաստան։ Խնդրեք VIN կոդը և տեղեկություն դրա գտնվելու վայրի մասին։"],["Մաքսազերծում և զննում","Մեքենան անցնում է մաքսային ձևակերպում և տեխզննում։"],["Գրանցում և հանձնում","Զննեք մեքենան, ստացեք փաստաթղթերը և գրանցեք այն ճանապարհային ոստիկանությունում։"]],
 checkTitle:"Ստուգեք մինչև վճարելը",checks:["VIN կոդը և որ մեքենան նոր է","Ամբողջական գինը՝ մաքսատուրքով և ԱԱՀ-ով","Երաշխիքը՝ ով է տալիս և որտեղ է վերանորոգվում","Առաքման ժամկետը և ինչ է լինում ուշացման դեպքում","Էլեկտրամոբիլի լիցքավորման բնիկը և ադապտերը","Էկրանի լեզուն և որ հավելվածներն են աշխատում Հայաստանում"],
 customsTitle:"Ներկրման կանոնները Հայաստանում",checked:"Ստուգվել է 2026 թ. դեկտեմբերի 1-ին։ Կանոնները փոխվում են, ճշտեք դրանք մինչև պատվիրելը։",
 customs:["Էլեկտրամոբիլների ներմուծման ԱԱՀ-ի արտոնությունը գործում է մինչև 2027 թ. հունվարի 1-ը (Էկոնոմիկայի նախարարության տվյալներով՝ 2026 թ. նոյեմբերի հրապարակումներ)։ ԱԱՀ-ի ստանդարտ դրույքաչափը 20% է։","Ստուգման օրվա դրությամբ 2027 թ. էլեկտրամոբիլների մաքսային արտոնության մասին որոշում ընդունված չէր։","2026 թ. համար Հայաստանն ուներ 20 000 էլեկտրամոբիլ առանց մաքսատուրքի ներմուծելու քվոտա։","Գրանցվում են միայն ձախ ղեկով մեքենաները։","Գրանցման համար պետք են մաքսային ձևակերպում, տեխզննում, ապահովագրություն, անձը հաստատող փաստաթուղթ և մեքենայի ծագման վկայագիր։"],
 cnTitle:"Նոր մեքենաներ Չինաստանից",cnLead:"Չինական ապրանքանիշերն ունեն բազմաթիվ էլեկտրական և հիբրիդային մոդելներ՝ մեծ էկրաններով և վարորդին օգնող համակարգերով։ Պատվիրելուց առաջ ստուգեք հետևյալը։",
 cnBlocks:[["Վազքի պաշար","Չինական տվյալներում հաճախ օգտագործվում է CLTC թեստը, որը սովորաբար WLTP-ից բարձր թվեր է տալիս։ Իրական վազքը կախված է արագությունից, եղանակից և ջեռուցումից։"],["Լիցքավորում","Չինական շուկայի մեքենաներն ունեն GB/T բնիկ։ Ստուգեք՝ արդյոք այն համապատասխանում է ձեր օգտագործելիք լիցքավորման կայաններին, կամ հարցրեք ադապտերի մասին։"],["Ծրագրեր","Ճշտեք մենյուի լեզուները և արդյոք նավիգացիան, հավելվածներն ու թարմացումներն աշխատում են Հայաստանում։"],["Երաշխիք և պահեստամասեր","Չինական շուկայի գործարանային երաշխիքը կարող է արտերկրում չգործել։ Ստացեք պայմանները գրավոր։"],["Էլեկտրամոբիլի տեսակներ","Էլեկտրական՝ միայն մարտկոց։ Լիցքավորվող հիբրիդ՝ լիցքավորվում է վարդակից և օգտագործում նաև բենզին։ Գեներատորով՝ անիվները պտտում են էլեկտրաշարժիչները, իսկ բենզինային շարժիչը հոսանք է արտադրում։"]],
 usTitle:"Նոր մեքենաներ Ամերիկայից",usLead:"Ամերիկյան շուկայի տարբերակները տարբերվում են եվրոպականից։ Պատվիրելուց առաջ ստուգեք հետևյալը։",
 usBlocks:[["Առաքման ուղի","ԱՄՆ-ից մեքենաները սովորաբար ծովով հասնում են Փոթի (Վրաստան), ապա ճանապարհով՝ Երևան։ Ոլորտի մեկ աղբյուր արևելյան ափից ճանապարհը գնահատում է 35–45 օր։ Սա {name}-ի խոստումը չէ։"],["Չափման միավորներ","Վահանակը կարող է ցույց տալ մղոններ և Ֆարենհեյթի աստիճաններ։ Հարցրեք՝ կարելի է փոխել մետրական համակարգի։"],["Լիցքավորում","ԱՄՆ-ի շուկայի էլեկտրամոբիլներն ունեն NACS կամ CCS1 բնիկներ։ Նախապես ստուգեք կայաններն ու ադապտերները։"],["Երաշխիք","Ամերիկյան գործարանային երաշխիքը կարող է Հայաստանում չգործել։ Հարցրեք՝ ով է պատասխանատու վերանորոգման համար։"],["Լույսեր և ռադիո","Լուսարձակները, շրջադարձի ցուցիչները և ռադիոհաճախականությունները կարող են տարբերվել։ Հարցրեք՝ արդյոք փոփոխություններ են պետք։"]],
 faqTitle:"Հաճախ տրվող հարցեր",faq:[["Վաճառո՞ւմ եք օգտագործված մեքենաներ","Այս կայքում ներկայացված են միայն նոր ավտոմեքենաներ։"],["Որքա՞ն արժե մեքենան","Գինը կախված է մոդելից, կոմպլեկտացիայից, փոխարժեքից, առաքումից և մաքսատուրքից։ Հաշվարկի համար զանգահարեք {phone}։"],["Որքա՞ն է տևում առաքումը","Կախված է երկրից, ուղուց և առկայությունից։ Խնդրեք նշել ամսաթիվը պայմանագրում։"],["Կարո՞ղ եմ ընտրել գույնն ու կոմպլեկտացիան","Ասեք՝ ինչ եք ուզում։ Կճշտենք, թե որ տարբերակները կարելի է պատվիրել։"],["Կա՞ երաշխիք","Պայմանները կախված են ապրանքանիշից և գնման երկրից։ Մինչև վճարելը խնդրեք դրանք գրավոր։"],["Կա՞ վարկ կամ փոխանակում","Վճարման տարբերակների մասին հարցրեք հեռախոսով։"],["Պատկերներն իրակա՞ն են","3D տեսքերը ցուցադրական են։ Խնդրեք մեզնից կոնկրետ մեքենայի լուսանկարները։"],["Կարո՞ղ եմ այցելել","Այո։ Մեր հասցեն՝ {short}։ Աշխատաժամեր՝ {hours}։ Նախապես զանգահարեք՝ ճշտելու, թե որ մեքենաները կարելի է դիտել։"],["Զբաղվո՞ւմ եք մաքսազերծմամբ և առաքմամբ","Այո։ {name}-ի աշխատանքը ներառում է մաքսազերծումը և լոգիստիկան մինչև Հայաստան։ Ճշտեք, թե այդ ծախսերից որոնք են ներառված ձեր գնի մեջ։"],["Ո՞ր երկրներից են բերվում մեքենաները","Հարավային Կորեայից, Չինաստանից, ԱՄՆ-ից և Եվրամիության երկրներից։"]],
 aboutTitle:"{name}-ի մասին",aboutLead:"{name}-ը ավտոմեքենաների ներմուծման հայկական ձեռնարկություն է՝ կայացած ներմուծող և վաճառող ընկերություն՝ շուկայում մոտ երկու տասնամյակի փորձով։",aboutBlocks:[["Ոլորտի փորձ","Մոտ 20 տարի հայկական շուկայում։"],["Միջազգային գործընկերություն","AutoWini-ի պաշտոնական ներկայացուցիչ Հայաստանում։"],["Ինչ ենք ներմուծում","Մարդատար ավտոմեքենաներ, հիբրիդներ և էլեկտրամոբիլներ՝ ուղիղ առաքմամբ Հայաստան։"],["Մատակարարման տարածաշրջաններ","Հարավային Կորեա, Չինաստան, ԱՄՆ և Եվրամիություն։"],["Մաքսազերծում և լոգիստիկա","Ընտրում և հասցնում ենք մեքենաները՝ ներառյալ մաքսազերծումն ու լոգիստիկան։"],["Այցելեք","{short}։ Աշխատաժամեր՝ {hours}։"]],
 reqTitle:"Ուղարկել հայտ",reqLead:"Նշեք ձեր ցանկությունները, ապա ուղարկեք պատրաստի հաղորդագրությունը {phone} համարին կամ զանգահարեք։",model:"Մոդել",anyModel:"Դեռ չեմ ընտրել",budget:"Բյուջե (֏)",name:"Ձեր անունը",phone:"Ձեր հեռախոսահամարը",message:"Ձեր հաղորդագրությունը",hello:"Բարև ձեզ, {name}։ Ուզում եմ տեղեկանալ նոր մեքենա պատվիրելու մասին։",copy:"Պատճենել",copied:"Պատճենված է",select:"Ընտրեք և պատճենեք",sms:"Բացել SMS-ը",
 contactsTitle:"Կապ",copyPhone:"Պատճենել համարը",directions:"Բացել քարտեզը",hoursNote:"Երկուշաբթի–կիրակի՝ 11:00–00:00",compareTitle:"Մեքենաների համեմատում",compareEmpty:"Կատալոգում ընտրեք երկու կամ երեք մեքենա՝ համեմատելու համար։",sources:"Աղբյուրներ",menu:"Մենյու",theme:"Փոխել գունային ռեժիմը",notFound:"Այդպիսի էջ չկա։",
 experience:"Փորձ",
 expVal:"~20 տարի",
 expNote:"Հայաստանում",
 partner:"AutoWini Հայաստանում",
 partnerVal:"Պաշտոնական ներկայացուցիչ",
 daily:"ամեն օր",
 kr:"Հարավային Կորեա",
 eu:"Եվրոպա (ԵՄ)",
 from_kr:"Հարավային Կորեայից",
 from_eu:"Եվրոպայից",
 regions:"Որտեղից ենք բերում մեքենաները",
 krShort:"Կորեական ապրանքանիշերի մոդելներ։ Մենք AutoWini-ի պաշտոնական ներկայացուցիչն ենք։",
 euShort:"Նոր մեքենաներ՝ եվրոպական շուկայի տարբերակներով։",
 countriesTitle:"Որտեղից ենք բերում մեքենաները",
 countriesLead:"Հարավային Կորեա, Չինաստան, ԱՄՆ և Եվրամիություն։ Ընտրեք տարածաշրջանը՝ տեսնելու օրինակ մոդելները և ինչ ստուգել։",
 krTitle:"Նոր մեքենաներ Հարավային Կորեայից",
 krLead:"{name}-ը AutoWini-ի պաշտոնական ներկայացուցիչն է Հայաստանում։ Պատվիրելուց առաջ ստուգեք հետևյալը։",
 krBlocks:[["AutoWini","AutoWini-ն ավտոմեքենաների արտահանման կորեական հարթակ է։ Ձեզ առաջարկվող ցանկացած մեքենայի համար խնդրեք VIN կոդը, վազքը և վիճակի հաշվետվությունը՝ ճշգրիտ իմանալու՝ արդյոք այն նոր է։"],["Առաքման ուղի","Ճշտեք ուղին, նավահանգիստը և առաքման ժամկետը։ Խնդրեք ամսաթիվը նշել պայմանագրում։"],["Լեզու և ծրագրեր","Կորեական շուկայի մեքենաների մենյուն և նավիգացիան կարող են լինել կորեերեն։ Հարցրեք՝ կարելի է փոխել լեզուն և ինչն է աշխատում Հայաստանում։"],["Լիցքավորում","Կորեական շուկայի էլեկտրամոբիլները սովորաբար արագ լիցքավորման համար ունեն CCS1 բնիկ։ Նախապես ստուգեք կայաններն ու ադապտերները։"],["Երաշխիք","Կորեական գործարանային երաշխիքը կարող է Հայաստանում չգործել։ Հարցրեք՝ ով է պատասխանատու վերանորոգման համար։"]],
 euTitle:"Նոր մեքենաներ Եվրոպայից",
 euLead:"Եվրամիության երկրներից բերվող մեքենաներ։ Պատվիրելուց առաջ ստուգեք հետևյալը։",
 euBlocks:[["Գին և հարկեր","Հարցրեք՝ արդյոք գնից հանված է եվրոպական ԱԱՀ-ն և ներմուծման որ վճարներն են ներառված։"],["Առաքման ուղի","Ճշտեք ուղին և ժամանման ակնկալվող ամսաթիվը։"],["Փաստաթղթեր","Մինչև վճարելը խնդրեք VIN կոդը, հաշիվ-ապրանքագիրը և համապատասխանության վկայագիրը։"],["Լիցքավորում","Եվրոպական էլեկտրամոբիլներն ունեն Type 2 և CCS2 բնիկներ։ Ստուգեք՝ արդյոք ձեր կայանները համապատասխանում են։"],["Երաշխիք","Հարցրեք՝ արդյոք արտադրողի երաշխիքը գործում է Հայաստանում և ով է պատասխանատու վերանորոգման համար։"]],
 copyAddress:"Պատճենել հասցեն",
 listing:"Ընկերությունը Spyur տեղեկատուում"
}};
for(const l in T){const x=T[l];x.faq[6][1]=x.faqPic;delete x.faqPic;}

/* data.js holds the starting content. On the hosted site the admin panel's content
   arrives as window.SITE and replaces it. */
CARS.forEach(c=>{ c.stock=WIKI[c.slug]; c.featured=FEATURED.includes(c.slug); });
if(window.SITE){
  CARS.length=0; CARS.push(...SITE.cars.filter(c=>c.visible!==false));
  Object.assign(COMPANY,SITE.company);
  SOURCES.length=0; SOURCES.push(...SITE.sources);
  for(const l in T) Object.assign(T[l],SITE.texts[l]);
}
/* {name}, {phone}, {short}, {full} and {hours} inside any text follow the company details */
for(const l in T){
  const x=T[l], words={name:COMPANY.name,phone:COMPANY.phone,short:x.short,full:x.full,hours:x.hoursNote};
  const fill=v=>typeof v==="string"?v.replace(/\{(name|phone|short|full|hours)\}/g,(m,k)=>words[k])
    :Array.isArray(v)?v.map(fill)
    :v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,y])=>[k,fill(y)])):v;
  T[l]=fill(x);
}
(function company(){
  const tel="tel:"+COMPANY.phone.replace(/[^\d+]/g,""), q=s=>document.querySelector(s);
  q(".logo b").textContent=COMPANY.logoTop; q(".logo span").textContent=COMPANY.logoBottom;
  q(".logo").setAttribute("aria-label",COMPANY.name);
  q("footer b").textContent=COMPANY.name; q("#footPhone").textContent=COMPANY.phone;
  q("#footPhone").href=tel; q(".callbar .call").href=tel;
  q("#footCopy").textContent=`© ${new Date().getFullYear()} ${COMPANY.name}`;
})();

/* ---------- car drawing ---------- */
const SHAPES={
 sedan:{body:"M28 128C21 128 20 119 21 110L24 97C27 89 41 86 62 83L108 78C132 58 155 44 192 43C232 42 260 50 292 74L350 83C371 87 380 96 380 108L379 119C378 126 372 128 364 128H343A35 35 0 0 0 273 128H139A35 35 0 0 0 69 128Z",
  glass:"M123 77C142 61 162 52 188 51L193 77ZM201 51C232 50 252 58 277 76L202 77Z",door:"M197 52V121M129 82C124 95 128 112 139 121M276 79C280 94 277 108 272 114"},
 suv:{body:"M30 128C22 128 21 119 22 108L25 84C27 76 34 73 45 70L72 45C79 38 88 36 100 36H226C241 36 252 40 263 50L293 72L353 82C373 86 380 96 380 108L379 119C378 126 372 128 364 128H343A35 35 0 0 0 273 128H139A35 35 0 0 0 69 128Z",
  glass:"M62 70L84 49Q89 45 97 45H149V70ZM159 45H224Q238 45 248 54L271 70H159Z",door:"M154 45V122M84 74V96M270 74C277 90 276 108 271 113"}
};
let uid=0;
function drawing(c){
  const s=SHAPES[c.body==="sedan"?"sedan":"suv"], p=c.color||"#8b97a8", g="g"+(++uid);
  const wheel=x=>`<g transform="translate(${x} 128)"><circle r="30" fill="#07090d"/><circle r="21" fill="#c6ceda"/><circle r="17.5" fill="#242b38"/>`+
    [0,72,144,216,288].map(a=>`<path d="M-3.5 -4L-2 -18H2L3.5 -4Z" fill="#c6ceda" transform="rotate(${a})"/>`).join("")+`<circle r="5.5" fill="#e8edf4"/></g>`;
  return `<svg viewBox="0 0 400 172" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".42" stop-color="#fff" stop-opacity=".05"/><stop offset=".55" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
  <linearGradient id="${g}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fc3e8"/><stop offset=".45" stop-color="#24344d"/><stop offset="1" stop-color="#0d1524"/></linearGradient><radialGradient id="${g}s"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="202" cy="157" rx="198" ry="11" fill="url(#${g}s)"/><path d="${s.body}" style="fill:${esc(p)}"/><path d="${s.body}" fill="url(#${g})"/>
  <path d="${s.glass}" fill="url(#${g}w)" stroke="#0a0f19" stroke-width="3" stroke-linejoin="round"/><path d="${s.door}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/>
  <path d="M34 96C130 88 270 88 372 99" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/><path d="M142 119H270V127H141Z" fill="#000" opacity=".42"/>
  <path d="M168 92h17M248 92h17" stroke="#0a0f19" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>
  <path d="M355 90Q373 93 377 101L357 99Z" fill="#fff4cf"/><path d="M24 96L40 93L38 102L23 105Z" fill="#ff3b45"/>${wheel(104)}${wheel(308)}</svg>`;
}

/* ================= 3D: exterior model, interior scene, 360 photos ================= */
const V = {
  sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
  cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  norm:a=>{const l=Math.hypot(...a)||1;return [a[0]/l,a[1]/l,a[2]/l];},
  dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
};
function viewProj(eye,at,fov,asp){
  const z=V.norm(V.sub(eye,at)), x=V.norm(V.cross([0,1,0],z)), y=V.cross(z,x);
  const view=[x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -V.dot(x,eye),-V.dot(y,eye),-V.dot(z,eye),1];
  const f=1/Math.tan(fov/2), n=.1, fa=60;
  const proj=[f/asp,0,0,0, 0,f,0,0, 0,0,(fa+n)/(n-fa),-1, 0,0,2*fa*n/(n-fa),0];
  const out=new Float32Array(16);
  for(let c=0;c<4;c++) for(let r=0;r<4;r++){ let s=0; for(let k=0;k<4;k++) s+=proj[k*4+r]*view[c*4+k]; out[c*4+r]=s; }
  return out;
}
function program(gl,vs,fs){
  const p=gl.createProgram();
  [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([t,src])=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p,s);});
  gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p;
}
const rgb = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);

/* smooth curve through [x,y] points (monotone x) */
function curve(pts,x){
  if(x<=pts[0][0]) return pts[0][1];
  for(let i=1;i<pts.length;i++) if(x<=pts[i][0]){
    const p0=pts[Math.max(0,i-2)],p1=pts[i-1],p2=pts[i],p3=pts[Math.min(pts.length-1,i+1)], u=(x-p1[0])/(p2[0]-p1[0]);
    const m1=(p2[1]-p0[1])/((p2[0]-p0[0])||1)*(p2[0]-p1[0]), m2=(p3[1]-p1[1])/((p3[0]-p1[0])||1)*(p2[0]-p1[0]), u2=u*u,u3=u2*u;
    return (2*u3-3*u2+1)*p1[1]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2[1]+(u3-u2)*m2;
  }
  return pts[pts.length-1][1];
}

/* build a car mesh from body type and real proportions (metres) */
function carMesh(c){
  const L=(c.len||(c.body==="sedan"?4850:4700))/1000, WB=(c.wb||(L*1000*.6))/1000, hl=L/2, suv=c.body!=="sedan";
  const R=suv?.375:.345, wx=WB/2, W=.95, data=[], idx=[];
  const top = suv ? [[-1,.92],[-.93,1.08],[-.6,1.1],[0,1.05],[.45,1.03],[.78,.94],[.95,.8],[1,.62]]
                  : [[-1,.78],[-.93,.99],[-.65,1.01],[0,.94],[.42,.91],[.75,.82],[.95,.69],[1,.55]];
  const roof = suv ? [[-.9,1.06],[-.8,1.5],[-.62,1.66],[-.25,1.71],[.08,1.64],[.25,1.42],[.45,1.02]]
                   : [[-.7,.98],[-.5,1.28],[-.25,1.43],[0,1.44],[.15,1.34],[.44,.9]];
  function loft(nx,nr,x0,x1,section,mat){
    const base=data.length/10, P=[];
    for(let i=0;i<=nx;i++){ let k=i/nx; k=.5-.5*Math.cos(k*Math.PI); k=(k+i/nx)/2; const x=x0+(x1-x0)*k; const row=[];
      for(let j=0;j<=nr;j++) row.push(section(x,j/nr*Math.PI*2,i,nx)); P.push(row); }
    for(let i=0;i<=nx;i++) for(let j=0;j<=nr;j++){
      const a=P[Math.min(nx,i+1)][j].p, b=P[Math.max(0,i-1)][j].p, d=P[i][(j+1)%nr].p, e=P[i][(j-1+nr)%nr].p;
      let n=V.norm(V.cross(V.sub(d,e),V.sub(a,b)));
      if(i===0||i===nx) n=[i?1:-1,0,0];
      data.push(...P[i][j].p,...n,mat,...P[i][j].d);
    }
    for(let i=0;i<nx;i++) for(let j=0;j<nr;j++){ const a=base+i*(nr+1)+j, b=a+nr+1; idx.push(a,b,a+1,a+1,b,b+1); }
  }
  const sp=(v,n)=>Math.sign(v)*Math.pow(Math.abs(v),2/n);
  /* lower body */
  loft(150,56,-hl,hl,(x,t)=>{
    const u=x/hl, end=Math.pow(Math.max(0,1-Math.pow(Math.abs(u),9)),.42);
    let bot=.27+Math.pow(Math.abs(u),6)*.16;
    const tp=curve(top,u), mid=(tp+bot)/2, h=(tp-bot)/2*(.25+.75*end), w=W*(.35+.65*end)*(1-.06*u*u);
    const s=Math.sin(t), cs=Math.cos(t), y=mid+h*sp(s,4.5), waist=1-.07*Math.pow(Math.max(0,s),2);
    let yy=y; [-wx,wx].forEach(m=>{const d=Math.abs(x-m), r=R+.055; if(d<r) yy=Math.max(yy,R+Math.sqrt(r*r-d*d));});
    return {p:[x,yy,w*sp(cs,4)*waist],d:[u,yy,tp]};
  },0);
  /* glass house */
  const r0=roof[0][0], r1=roof[roof.length-1][0];
  loft(90,48,r0*hl,r1*hl,(x,t)=>{
    const u=x/hl, yt=curve(roof,u), yb=curve(top,u)-.12, h=Math.max(.005,yt-yb);
    const s=Math.max(0,Math.sin(t)), cs=Math.cos(t), k=Math.pow(s,2/3.6), y=yb+h*k;
    const w=W*.9*(1-.06*u*u)*(1-.27*Math.pow(k,1.6));
    return {p:[x,Math.sin(t)>=0?y:yb,w*sp(cs,3.2)],d:[u,k,0]};
  },1);
  /* wheels: lathe around the z axis */
  function wheel(cx,side){
    const prof=[[0,.105,3],[R*.66,.095,3],[R*.7,.115,2],[R*.87,.128,2],[R*.97,.1,2],[R,.05,2],[R,-.07,2],[R*.9,-.12,2],[R*.4,-.12,2]];
    const n=56, cz=side*(W*.87);
    for(let s=0;s<prof.length-1;s++){
      const [r1_,z1,m1]=prof[s],[r2,z2,m2]=prof[s+1], mat=s<1?3:2, base=data.length/10;
      let nr=(z1-z2), nz=(r2-r1_); const l=Math.hypot(nr,nz)||1; nr/=l; nz/=l; if(s===0){nr=0;nz=1;}
      for(let i=0;i<=n;i++){ const a=i/n*Math.PI*2, ca=Math.cos(a), sa=Math.sin(a);
        [[r1_,z1],[r2,z2]].forEach(([r,z])=>data.push(cx+r*ca,R+r*sa,cz+side*z, nr*ca,nr*sa,side*nz, mat, r/(R*.66),a,0)); }
      for(let i=0;i<n;i++){ const a=base+i*2; idx.push(a,a+1,a+2,a+2,a+1,a+3); }
    }
  }
  [-wx,wx].forEach(x=>[-1,1].forEach(z=>wheel(x,z)));
  /* mirrors */
  [-1,1].forEach(side=>{ const base=data.length/10, mx=(suv?.34:.33)*hl, my=suv?1.12:1.0, n=16;
    for(let i=0;i<=n;i++) for(let j=0;j<=n;j++){ const a=i/n*Math.PI, b=j/n*Math.PI*2, v=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];
      data.push(mx+v[0]*.1,my+v[1]*.075,side*(W*.98)+v[2]*.15, ...V.norm([v[0]/.1,v[1]/.075,v[2]/.15]),4,0,0,0); }
    for(let i=0;i<n;i++) for(let j=0;j<n;j++){ const a=base+i*(n+1)+j,b=a+n+1; idx.push(a,b,a+1,a+1,b,b+1); } });
  /* floor */
  const f=data.length/10;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>data.push(a*4.4,0,b*4.4, 0,1,0, 5, a*4.4/hl, b*4.4/W, 0));
  idx.push(f,f+2,f+1,f+1,f+2,f+3);
  return {wheels:[wx,R],data:new Float32Array(data),idx:new Uint16Array(idx),roof:suv?[-.62,.1]:[-.3,.04],pillar:suv?[-.56,-.14]:[-.14,-.14]};
}

function exteriorRenderer(canvas,keep){
  const gl=canvas.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:!!keep});
  if(!gl) return null;
  const p=program(gl,
  `attribute vec3 p,n;attribute vec4 d;uniform mat4 m;varying vec3 P,N;varying vec4 D;void main(){P=p;N=n;D=d;gl_Position=m*vec4(p,1.);}`,
  `precision highp float;varying vec3 P,N;varying vec4 D;uniform vec3 eye,paint;uniform vec2 roof,pil,wheels;
  vec3 env(vec3 r){float y=r.y;vec3 c=mix(vec3(.05,.06,.09),vec3(.32,.38,.52),smoothstep(-.05,.7,y));
   c+=vec3(1.)*smoothstep(.5,.62,y)*smoothstep(.86,.72,y)*.75;c+=vec3(.85,.9,1.)*smoothstep(.1,.14,y)*smoothstep(.24,.18,y)*.35*(.6+.4*sin(atan(r.z,r.x)*3.));
   c+=vec3(1.,.55,.2)*pow(max(0.,dot(r,normalize(vec3(-.8,.15,-.5)))),12.)*.6;return c;}
  vec4 lit(vec3 base,float gloss,vec3 n,vec3 v){float df=max(0.,dot(n,normalize(vec3(.4,.9,.35))))*.75+max(0.,dot(n,normalize(vec3(-.5,.4,-.7))))*.25+.22;
   float fr=.05+.95*pow(1.-max(0.,dot(n,v)),4.);vec3 r=reflect(-v,n);
   return vec4(base*df+env(r)*(fr*.8+.07)*gloss+vec3(pow(max(0.,dot(r,normalize(vec3(.4,.9,.35)))),60.))*gloss*.6,1.);}
  void main(){int m=int(D.x+.5);vec3 v=normalize(eye-P),n=normalize(N);if(dot(n,v)<-.2)n=-n;
   if(m==5){vec2 q=vec2(D.y,D.z);float sh=smoothstep(1.55,.55,length(vec2(q.x*.95,q.y*.9)));float d=length(P.xz);
    float ring=smoothstep(.025,0.,abs(d-3.25))*.55+smoothstep(.015,0.,abs(d-3.6))*.25;float a=max(sh*.78,ring);
    vec3 c=mix(vec3(0.),vec3(1.,.7,.25),step(sh*.78,ring));gl_FragColor=vec4(c*a,a);return;}
   if(m==2){gl_FragColor=lit(vec3(.018),.12,n,v);return;}
   if(m==3){float r=D.y,a=D.z;float sp=smoothstep(.35,.55,cos(a*5.));
    float metal=max(max(sp*step(r,.9),step(r,.24)),step(.86,r));vec3 c=mix(vec3(.025),vec3(.55,.58,.63),metal);if(r<.07)c=vec3(.1);
    gl_FragColor=lit(c,metal,n,v);return;}
   if(m==1){float u=D.y,k=D.z;if(k>.9&&u>roof.x&&u<roof.y){gl_FragColor=lit(paint*.9,1.,n,v);return;}
    if(abs(u-pil.x)<.016||abs(u-pil.y)<.016||k<.13){gl_FragColor=lit(vec3(.015),.5,n,v);return;}
    if(k>.93){gl_FragColor=lit(paint*.8,1.,n,v);return;}
    gl_FragColor=lit(vec3(.012,.02,.035),1.7,n,v);return;}
   if(m==4){gl_FragColor=lit(paint,1.,n,v);return;}
   float u=D.y,y=D.z,t=D.w;vec3 c=paint;float g=1.;
   float arch=min(length(vec2(P.x-wheels.x,P.y-wheels.y)),length(vec2(P.x+wheels.x,P.y-wheels.y)));
   if(arch<wheels.y+.115){gl_FragColor=lit(vec3(.014),.12,n,v);return;}
   if(y<.43){c=vec3(.02);g=.2;}
   float side=step(.75,abs(n.z));
   float line=(smoothstep(.0035,0.,abs(u-.36))+smoothstep(.0035,0.,abs(u+.03))+smoothstep(.0035,0.,abs(u+.4)))*side*step(.46,y)*step(y,t-.07);
   c*=1.-.7*clamp(line,0.,1.);
   if(side>0.&&abs(y-(t-.2))<.014&&(abs(u-.04)<.045||abs(u+.33)<.045)){c=vec3(.5);}
   float z=abs(P.z);
   if(u>.925&&y>t-.2&&y<t-.07&&z>.34){gl_FragColor=vec4(vec3(.95,.98,1.),1.);return;}
   if(u<-.945&&y>t-.24&&y<t-.12){gl_FragColor=vec4(1.,.07,.12,1.);return;}
   if(u>.955&&y<t-.25&&y>.4&&z<.55){c=vec3(.012);g=.4;}
   gl_FragColor=lit(c,g,n,v);}`);
  const vb=gl.createBuffer(), ib=gl.createBuffer(); let mesh=null;
  const loc=n=>gl.getUniformLocation(p,n), U={m:loc("m"),eye:loc("eye"),paint:loc("paint"),roof:loc("roof"),pil:loc("pil"),wheels:loc("wheels")};
  return {
    set(c){ mesh=carMesh(c); gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bufferData(gl.ARRAY_BUFFER,mesh.data,gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.idx,gl.STATIC_DRAW); },
    draw(yaw,pitch,dist,color){ if(!mesh) return; const asp=canvas.width/canvas.height, d=dist*Math.max(1,1.65/asp);
      const eye=[d*Math.cos(pitch)*Math.cos(yaw),.75+d*Math.sin(pitch),d*Math.cos(pitch)*Math.sin(yaw)];
      gl.viewport(0,0,canvas.width,canvas.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
      [["p",3,0],["n",3,12],["d",4,24]].forEach(([a,s,o])=>{const l=gl.getAttribLocation(p,a);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,o);});
      gl.uniformMatrix4fv(U.m,false,viewProj(eye,[0,.68,0],.55,asp)); gl.uniform3fv(U.eye,eye); gl.uniform3fv(U.paint,rgb(color));
      gl.uniform2fv(U.roof,mesh.roof); gl.uniform2fv(U.wheels,mesh.wheels); gl.uniform2fv(U.pil,mesh.pillar);
      /* floor is last in the buffer: draw car first, then the see-through floor */
      gl.drawElements(gl.TRIANGLES,mesh.idx.length-6,gl.UNSIGNED_SHORT,0);
      gl.depthMask(false); gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,(mesh.idx.length-6)*2); gl.depthMask(true); }
  };
}

const QUAD_VS=`attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}`;
function quadSetup(gl,p){ const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  return ()=>{ gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER,b); const l=gl.getAttribLocation(p,"p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0); gl.drawArrays(gl.TRIANGLES,0,3); }; }

/* demonstration cabin, drawn by ray marching */
function interiorRenderer(canvas){
  const gl=canvas.getContext("webgl",{antialias:false}); if(!gl) return null;
  const p=program(gl,QUAD_VS,`
  precision highp float;varying vec2 q;uniform vec3 ro,leather;uniform vec2 ang,res;
  float box(vec3 p,vec3 b,float r){vec3 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-r;}
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  void U(inout vec2 h,float d,float m){if(d<h.x)h=vec2(d,m);}
  vec3 tilt(vec3 p,vec3 c,float a){p-=c;p.xy=rot(a)*p.xy;return p;}
  vec2 map(vec3 p){
    float inner=box(p-vec3(-.15,.72,0.),vec3(1.55,.72,.86),.28);
    float sh=max(-inner,box(p-vec3(-.15,.72,0.),vec3(1.65,.82,.96),.32));
    vec3 w=p-vec3(1.25,1.08,0.);w.xy=rot(.62)*w.xy;float open=box(w,vec3(.55,.27,.74),.12);
    vec3 s=vec3(p.x,p.y,abs(p.z));
    open=min(open,box(s-vec3(.28,1.03,.9),vec3(.42,.2,.3),.1));
    open=min(open,box(s-vec3(-.62,1.03,.9),vec3(.36,.2,.3),.1));
    open=min(open,box(p-vec3(-1.7,1.05,0.),vec3(.4,.18,.62),.1));
    open=min(open,box(p-vec3(-.35,1.5,0.),vec3(.55,.2,.42),.12));
    vec2 h=vec2(max(sh,-open),1.);
    if(p.y<.08)U(h,p.y-.03,2.);
    U(h,box(p-vec3(1.12,.62,0.),vec3(.34,.17,.86),.1),3.);
    U(h,box(p-vec3(1.1,.82,0.),vec3(.34,.025,.86),.02),2.);
    U(h,box(p-vec3(.775,.705,0.),vec3(.008,.0025,.78),.002),7.);
    U(h,box(tilt(p,vec3(.72,.9,-.4),-.12),vec3(.018,.075,.17),.012),5.);
    U(h,box(tilt(p,vec3(.7,.79,.03),-.2),vec3(.018,.135,.23),.015),6.);
    vec3 t=tilt(p,vec3(.55,.71,-.4),.38);
    U(h,length(vec2(length(t.yz)-.172,t.x))-.022,10.);
    U(h,box(t,vec3(.025,.045,.06),.025),10.);
    U(h,box(t,vec3(.012,.012,.17),.008),8.);
    U(h,box(t-vec3(0.,-.09,0.),vec3(.012,.085,.016),.008),8.);
    U(h,box(p-vec3(.72,.67,-.4),vec3(.2,.035,.035),.02),2.);
    U(h,box(p-vec3(.35,.3,0.),vec3(.52,.22,.13),.07),3.);
    U(h,box(p-vec3(.3,.525,0.),vec3(.4,.012,.1),.008),8.);
    U(h,length(p-vec3(.46,.6,0.))-.04,8.);
    U(h,box(p-vec3(-.22,.55,0.),vec3(.2,.04,.12),.035),4.);
    vec3 f=vec3(p.x,p.y,abs(p.z)-.42);
    U(h,box(f-vec3(0.,.36,0.),vec3(.27,.085,.25),.08),4.);
    vec3 b=tilt(f,vec3(-.3,.71,0.),.2);
    U(h,box(b,vec3(.08,.34,.24),.075),4.);
    U(h,box(b-vec3(.05,0.,0.),vec3(.06,.28,.13),.05),9.);
    U(h,box(b-vec3(-.02,.46,0.),vec3(.065,.09,.13),.06),4.);
    U(h,box(f-vec3(0.,.2,0.),vec3(.2,.12,.18),.03),2.);
    U(h,box(p-vec3(-1.05,.4,0.),vec3(.29,.11,.76),.09),4.);
    vec3 r=tilt(p,vec3(-1.4,.72,0.),.24);
    U(h,box(r,vec3(.09,.31,.76),.08),4.);
    U(h,box(vec3(r.x,r.y,abs(r.z)-.45)-vec3(.02,.4,0.),vec3(.06,.08,.12),.05),4.);
    U(h,box(s-vec3(-.1,.62,.83),vec3(.75,.035,.07),.03),4.);
    U(h,box(s-vec3(-.1,.76,.858),vec3(.9,.0025,.006),.002),7.);
    U(h,box(p-vec3(.66,1.235,0.),vec3(.018,.03,.095),.016),2.);
    return h;}
  vec3 sky(vec3 d){vec3 c=mix(vec3(.42,.46,.55),vec3(.78,.84,.95),clamp(d.y*2.,0.,1.));if(d.y<0.)c=mix(vec3(.2,.21,.25),c,exp(d.y*14.));
    c+=vec3(1.)*smoothstep(.96,.99,sin(atan(d.z,d.x)*9.))*step(0.,d.y)*step(d.y,.35)*.12;return c;}
  void main(){
    vec3 d=normalize(vec3(1.,q.y*res.y/res.x*.95,q.x*.95));d.xy=rot(ang.y)*d.xy;d.xz=rot(ang.x)*d.xz;
    float t=.02;vec2 h=vec2(1.,0.);bool hit=false;
    for(int i=0;i<110;i++){h=map(ro+d*t);if(h.x<.0015*t+.0006){hit=true;break;}t+=h.x*.9;if(t>5.)break;}
    if(!hit){gl_FragColor=vec4(sky(d),1.);return;}
    vec3 p=ro+d*t;vec2 e=vec2(.002,-.002);
    vec3 n=normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);
    float ao=0.;for(int i=1;i<=4;i++){float k=.035*float(i);ao+=max(0.,k-map(p+n*k).x)/float(i);}ao=clamp(1.-ao*5.,.15,1.);
    float m=h.y;vec3 c=vec3(.1,.105,.12);float sp=.1;
    if(m<1.5)c=p.y>1.2?vec3(.34,.35,.37):vec3(.13,.135,.15);
    else if(m<2.5)c=vec3(.045);
    else if(m<3.5){c=vec3(.07,.075,.09);sp=.25;if(abs(p.y-.64)<.035&&p.x<.85&&fract(p.z*3.)>.45)c*=.35+.65*step(.5,fract(p.y*90.));}
    else if(m<4.5){c=leather;sp=.2;}
    else if(m<6.5){
      if(n.x<-.7){vec2 u=m<5.5?vec2((p.z+.4)/.17,(p.y-.9)/.075):vec2((p.z-.03)/.23,(p.y-.79)/.135);
        c=mix(vec3(.02,.05,.11),vec3(.04,.14,.26),u.y*.5+.5);
        if(m<5.5){float r=length(vec2(abs(u.x)-.55,u.y*.46));c+=vec3(.3,.75,1.)*smoothstep(.035,0.,abs(r-.3))*step(-.5,u.y);c+=vec3(1.)*step(abs(u.x),.1)*step(abs(u.y),.2)*.7;}
        else{if(u.x<.15&&u.y<.7){c=vec3(.06,.2,.2);c+=vec3(.25,.55,.5)*smoothstep(.04,0.,abs(u.y-.35*sin(u.x*5.)))+vec3(1.,.7,.2)*step(length(u-vec2(-.4,-.33)),.07);}
          if(u.x>.25&&abs(u.x-.6)<.32){float g=fract(u.y*2.2);c=mix(c,vec3(.25,.35,.55),step(.25,g)*step(abs(u.y),.75));}
          c+=vec3(.9)*step(.8,u.y)*step(abs(u.x+.55),.3)*.6;}
        gl_FragColor=vec4(c,1.);return;}
      c=vec3(.02);sp=.4;}
    else if(m<7.5){gl_FragColor=vec4(1.,.62,.18,1.);return;}
    else if(m<8.5){c=vec3(.2,.215,.24);sp=.4;}
    else if(m>9.5){c=vec3(.06,.062,.07);sp=.35;}
    else {c=leather*.72;if(fract(p.z*22.)<.12)c*=.7;sp=.15;}
    vec3 l1=normalize(vec3(.5,.8,-.15)),l2=normalize(vec3(-.4,.7,.5));
    float df=max(0.,dot(n,l1))*.75+max(0.,dot(n,l2))*.4+.38+.2*max(0.,n.y);
    vec3 col=c*df*ao*1.35+sky(reflect(d,n))*sp*pow(1.-max(0.,dot(-d,n)),3.)*ao;
    col+=vec3(pow(max(0.,dot(reflect(d,n),l1)),24.))*sp*.35*ao;
    col+=vec3(1.,.55,.15)*.05*smoothstep(.25,0.,abs(p.y-.72))*step(.7,abs(p.z)+p.x*.8);
    gl_FragColor=vec4(pow(col,vec3(.88)),1.);}`);
  const run=quadSetup(gl,p), loc=n=>gl.getUniformLocation(p,n), U={ro:loc("ro"),leather:loc("leather"),ang:loc("ang"),res:loc("res")};
  return {draw(yaw,pitch,pos,color){ gl.viewport(0,0,canvas.width,canvas.height); gl.useProgram(p); gl.uniform3fv(U.ro,pos); gl.uniform3fv(U.leather,rgb(color)); gl.uniform2f(U.ang,yaw,pitch); gl.uniform2f(U.res,canvas.width,canvas.height); run(); }};
}

/* real equirectangular 360 photo (for example from a 360 camera) */
function photoRenderer(canvas){
  const gl=canvas.getContext("webgl"); if(!gl) return null;
  const p=program(gl,QUAD_VS,`precision highp float;varying vec2 q;uniform vec2 ang,res;uniform float zoom;uniform sampler2D tex;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  void main(){vec3 d=normalize(vec3(zoom,q.y*res.y/res.x,q.x));d.xy=rot(ang.y)*d.xy;d.xz=rot(ang.x)*d.xz;
  gl_FragColor=texture2D(tex,vec2(fract(atan(d.z,d.x)/6.2831853+.5),.5-asin(clamp(d.y,-1.,1.))/3.14159265));}`);
  const run=quadSetup(gl,p), tex=gl.createTexture(); let ready=false;
  return {load(url,done,fail){ ready=false; const im=new Image(); im.crossOrigin="anonymous"; im.onload=()=>{ try{
        const max=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)), w=Math.min(max,2**Math.round(Math.log2(im.width)));
        const c=document.createElement("canvas"); c.width=w; c.height=w/2; c.getContext("2d").drawImage(im,0,0,w,w/2);
        gl.bindTexture(gl.TEXTURE_2D,tex); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        ready=true; done(); }catch(e){fail();} }; im.onerror=fail; im.src=url; },
    draw(yaw,pitch,zoom){ if(!ready) return; gl.viewport(0,0,canvas.width,canvas.height); gl.useProgram(p); gl.uniform2f(gl.getUniformLocation(p,"ang"),yaw,pitch); gl.uniform2f(gl.getUniformLocation(p,"res"),canvas.width,canvas.height); gl.uniform1f(gl.getUniformLocation(p,"zoom"),zoom); run(); }};
}

const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const store={get(k){try{return JSON.parse(localStorage.getItem("rai."+k))}catch(e){return null}},set(k,v){try{localStorage.setItem("rai."+k,JSON.stringify(v))}catch(e){}}};
const calm=matchMedia("(prefers-reduced-motion: reduce)");
let lang=store.get("lang");
if(!T[lang]){const n=(navigator.language||"").slice(0,2); lang=T[n]?n:"hy";}
const t=k=>T[lang][k];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const PHONE=COMPANY.phone, DIAL=PHONE.replace(/[^\d+]/g,""), TEL="tel:"+DIAL;
const REGIONS={kr:"korea",cn:"china",us:"usa",eu:"europe"};
const plain=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const sms=x=>"sms:"+DIAL+"?body="+encodeURIComponent(x);
const bySlug=s=>CARS.find(c=>c.slug===s);
const favs=new Set((store.get("favs")||[]).filter(bySlug)), picks=new Set((store.get("picks")||[]).filter(bySlug));
const state={origin:"",body:"",fuel:"",saved:false,q:"",sort:"name"};
const request={model:"",origin:"",budget:"",name:"",phone:""};
function morph(update){
  if(!document.startViewTransition||calm.matches){update();return;}
  const v=document.startViewTransition(update); v.ready.catch(()=>{}); v.finished.catch(()=>{});
}
let toastTimer;
function toast(x){const e=$("#toast");e.textContent=x;e.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.hidden=true,2200);}

/* ---------- pictures ---------- */
const thumbs={}; let studio; const broken=new Set();
const wmUrl=(f,w)=>`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
const wmPage=f=>`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g,"_"))}`;
/* photos of one car: the dealer's own files first, otherwise Wikimedia Commons */
function gallery(c,side){
  const own=side==="out"?c.photos:c.inside;
  if(own?.length) return own.map(u=>({src:u,small:u}));
  return (c.stock?.[side]||[]).filter(f=>!broken.has(f)).map(f=>({file:f,src:wmUrl(f,1280),small:wmUrl(f,640),page:wmPage(f)}));
}
function render3d(c){
  if(!thumbs[c.slug]){
    try{
      if(studio===undefined){const cv=document.createElement("canvas");cv.width=720;cv.height=430;const r=exteriorRenderer(cv,true);studio=r?{cv,r}:null;}
      if(studio){studio.r.set(c);studio.r.draw(.7,.16,6.4,c.color);thumbs[c.slug]=studio.cv.toDataURL("image/png");}
    }catch(e){console.warn(e);studio=null;}
  }
  return thumbs[c.slug]?`<img class="render" src="${thumbs[c.slug]}" alt="${esc(c.name)}, 3D">`:drawing(c);
}
function art(c){
  const p=gallery(c,"out")[0];
  const pic=p?`<img class="photo" src="${esc(p.small)}" alt="${esc(c.name)}" loading="lazy" decoding="async" data-slug="${c.slug}" data-file="${esc(p.file||"")}">`:render3d(c);
  return `<div class="art" style="--paint:${c.color}">${pic}<span class="tag">${t("from_"+c.origin)}</span><span class="tag demo">${t(p?"photoTag":"demoTag")}</span></div>`;
}
const creditLink=c=>{const p=gallery(c,"out")[0];return p?.page?`<a class="credit" href="${p.page}" target="_blank" rel="noopener">© ${t("credit")}</a>`:"";};
/* a photo that cannot load is replaced, so the page never shows a broken picture */
document.addEventListener("error",e=>{
  const im=e.target; if(im.tagName!=="IMG") return;
  if(im.dataset.slug){
    const c=bySlug(im.dataset.slug), box=im.closest(".art"); broken.add(im.dataset.file);
    if(!c||!box) return;
    box.closest(".car")?.querySelector(".credit")?.remove();
    box.querySelector(".demo").textContent=t("demoTag"); im.insertAdjacentHTML("afterend",render3d(c)); im.remove();
  } else if(im.closest("#stage")){ $("#viewNote").textContent=t("photoFail"); im.style.visibility="hidden"; }
},true);
const power=c=>c.kw?`${c.kw} kW · ${Math.round(c.kw*1.341)} hp`:"";
const price=c=>c.price?esc(c.price):t("onRequest");
const tags=list=>list.filter(Boolean).map(x=>`<span>${x}</span>`).join("");
function card(c){
  return `<article class="car" style="view-transition-name:c-${c.slug}"><a class="cover" href="#car-${c.slug}" aria-label="${esc(c.name)}">${art(c)}</a>${creditLink(c)}
  <button class="fav" type="button" data-fav="${c.slug}" aria-pressed="${favs.has(c.slug)}" aria-label="${t("save")}: ${esc(c.name)}">${favs.has(c.slug)?"♥":"♡"}</button>
  <div class="body"><h3>${esc(c.name)}</h3><div class="specs">${tags([t(c.fuel),t(c.body),power(c)])}</div>
  <p class="price">${price(c)}</p><div class="row between"><a class="btn primary" href="#car-${c.slug}">${t(c.show360===false?"detailsPlain":"details")}</a>
  <label class="check"><input type="checkbox" id="cmp-${c.slug}" data-cmp="${c.slug}" ${picks.has(c.slug)?"checked":""}>${t("compare")}</label></div></div></article>`;
}

/* ---------- building blocks ---------- */
const head=(title,lead)=>`<div class="pagehead"><div class="wrap"><h1>${title}</h1>${lead?`<p>${lead}</p>`:""}</div></div>`;
const section=(inner,cls="")=>`<section class="${cls}"><div class="wrap">${inner}</div></section>`;
const blocks=list=>`<div class="blocks">${list.map(([h,p])=>`<div class="panel"><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;
const steps=()=>`<ol class="steps">${t("steps").map(([h,p])=>`<li class="panel"><h3>${h}</h3><p>${p}</p></li>`).join("")}</ol>`;
const checklist=()=>`<h2>${t("checkTitle")}</h2><ul class="ticks">${t("checks").map(x=>`<li>${x}</li>`).join("")}</ul>`;
const customs=()=>`<div class="panel law"><h2>${t("customsTitle")}</h2><p class="muted">${t("checked")}</p><ul>${t("customs").map(x=>`<li>${x}</li>`).join("")}</ul>
  <p class="muted">${t("sources")}: ${SOURCES.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" · ")}</p></div>`;
const cta=()=>section(`<div class="cta"><div><h2>${t("reqTitle")}</h2><p>${t("reqLead")}</p></div><div class="row"><a class="btn primary" href="#order">${t("reqTitle")}</a><a class="btn" href="${TEL}">${PHONE}</a></div></div>`);

/* ---------- pages ---------- */
const featured=()=>{const f=CARS.filter(c=>c.featured).slice(0,6);return f.length?f:CARS.slice(0,3);};
const PAGES={
 home(){
  return `<div class="hero" id="heroBox"><div class="wrap"><h1><span>${t("h1a")}</span> <span>${t("h1b")}</span></h1><p>${t("lead")}</p>
    <div class="row"><a class="btn primary" href="#cars">${t("seeCars")}</a><a class="btn" href="${TEL}">${PHONE}</a></div>
    <dl class="facts"><div><dt>${t("experience")}</dt><dd>${t("expVal")} <small>${t("expNote")}</small></dd></div><div><dt>${t("partner")}</dt><dd>${t("partnerVal")}</dd></div><div><dt>${t("hours")}</dt><dd>${t("closes")} <small>${t("daily")}</small></dd></div><div><dt>${t("address")}</dt><dd>${t("short")}</dd></div></dl></div></div>`
  +section(`<h2>${t("regions")}</h2>${origins()}`)
  +(CARS.length?section(`<div class="title"><h2>${t("featured")}</h2><a class="btn" href="#cars">${t("allCars")}</a></div><div class="grid">${featured().map(card).join("")}</div>`):"")
  +(featured().some(c=>c.show360!==false)?section((f=>`<div class="view360 panel"><div><h2>360°</h2><p>${t("hintOut")}. ${t("hintIn")}.</p><div class="row"><a class="btn primary" href="#car-${f.slug}">${t("tabOut")} · ${t("tabIn")}</a></div></div>${art(f)}</div>`)(featured().find(c=>c.show360!==false))):"")
  +section(`<h2>${t("howTitle")}</h2><p class="muted">${t("howLead")}</p>${steps()}`)
  +section(customs())+cta();
 },
 cars(){
  return head(t("nav").cars,t("catalogNote"))+section(`<form class="panel filters" id="filters">
    <div class="line"><label><span>${t("search")}</span><input id="q" type="search" autocomplete="off" value="${esc(state.q)}"></label>
    <label><span>${t("sort")}</span><select id="sort"><option value="name">${t("byName")}</option><option value="power" ${state.sort==="power"?"selected":""}>${t("byPower")}</option></select></label></div>
    <div class="chips" id="chips"></div></form><p class="count" id="count" aria-live="polite"></p><div class="grid" id="grid"></div>
    <div class="empty" id="empty" hidden><p>${t("empty")}</p><button class="btn" type="button" id="reset">${t("reset")}</button></div>`,"tight")+cta();
 },
 countries(){return head(t("countriesTitle"),t("countriesLead"))+section(origins(),"tight")+section(customs())+cta();},
 korea(){return country("kr");},
 china(){return country("cn");},
 usa(){return country("us");},
 europe(){return country("eu");},
 order(){
  const opt=(v,l,cur)=>`<option value="${esc(v)}" ${v===cur?"selected":""}>${esc(l)}</option>`;
  const input=(id,k,extra="")=>`<label><span>${t(k)}</span><input id="r-${id}" data-req="${id}" value="${esc(request[id])}" ${extra}><small class="fieldhint">${t(id+"Hint")}</small></label>`;
  return head(t("reqTitle"),t("reqLead"))
  +section(`<div class="two" id="form"><div>
    <label><span>${t("model")}</span><select id="r-model" data-req="model">${opt("",t("anyModel"),request.model)}${CARS.map(c=>opt(c.name,c.name,request.model)).join("")}</select></label>
    <label><span>${t("origin")}</span><select id="r-origin" data-req="origin">${opt("","—",request.origin)}${Object.keys(REGIONS).map(o=>opt(o,t(o),request.origin)).join("")}</select></label>
    ${input("budget","budget",'inputmode="numeric" maxlength="15" placeholder="400.000" autocomplete="off"')}${input("name","name",'autocomplete="name" maxlength="40"')}${input("phone","phone",'inputmode="tel" autocomplete="tel" maxlength="15" placeholder="+374 91 123456"')}</div>
    <div class="panel sticky"><b>${t("message")}</b><div class="bubble" id="msg"></div><div class="row"><button class="btn primary" type="button" data-copy="#msg">${t("copy")}</button><a class="btn" id="sms">${t("sms")}</a></div></div></div>`,"tight")
  +section(`<h2>${t("howTitle")}</h2><p class="muted">${t("howLead")}</p>${steps()}`)
  +section(checklist())+section(customs());
 },
 faq(){return head(t("faqTitle"))+section(`<div class="faq">${t("faq").map(([q,a])=>`<details class="panel"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`,"tight")+section(checklist())+cta();},
 about(){return head(t("aboutTitle"),t("aboutLead"))+section(blocks(t("aboutBlocks")),"tight")+section(`<h2>${t("howTitle")}</h2>${steps()}`)+contactBlock()+cta();},
 contacts(){return head(t("contactsTitle"),t("full"))+contactBlock()+cta();},
 compare(){
  const list=[...picks].map(bySlug);
  if(list.length<2) return head(t("compareTitle"),t("compareEmpty"))+section(`<a class="btn primary" href="#cars">${t("allCars")}</a>`,"tight");
  const rows=[["price",c=>c.price||t("onRequest")],["origin",c=>t(c.origin)],["body",c=>t(c.body)],["fuel",c=>t(c.fuel)],["version",c=>c.trim],["power",power],["drive",c=>c.drive],["battery",c=>c.battery&&c.battery+" kWh"],["range",c=>c.range],["erange",c=>c.erange],["length",c=>c.len&&num(c.len)+" mm"],["wheelbase",c=>c.wb&&num(c.wb)+" mm"],["seats",c=>c.seats]];
  return head(t("compareTitle"),t("specNote"))+section(`<div class="panel scroll"><table><thead><tr><th></th>${list.map(c=>`<th><a href="#car-${c.slug}">${esc(c.name)}</a></th>`).join("")}</tr></thead><tbody>${rows.map(([k,f])=>`<tr><th>${t(k)}</th>${list.map(c=>`<td>${esc(f(c)||"—")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <div class="row" style="margin-top:18px"><button class="btn" type="button" id="clearCompare">${t("clear")}</button><a class="btn primary" href="#cars">${t("allCars")}</a></div>`,"tight");
 },
 car(c){
  const rows=[["price",c.price],["origin",t(c.origin)],["year",c.year],["version",c.trim],["body",t(c.body)],["fuel",t(c.fuel)],["power",power(c)],["drive",c.drive],["battery",c.battery&&c.battery+" kWh"],["range",c.range],["erange",c.erange],["length",c.len&&num(c.len)+" mm"],["wheelbase",c.wb&&num(c.wb)+" mm"],["seats",c.seats]].filter(r=>r[1]);
  const tabs=[...(gallery(c,"out").length?[["photos","tabPhotos"]]:[]),...(gallery(c,"in").length?[["inside","tabInside"]]:[]),...(c.show360===false?[]:[["out","tabOut"],["in","tabIn"]])];
  const others=CARS.filter(x=>x.origin===c.origin&&x!==c).slice(0,3);
  return `<div class="pagehead car-head"><div class="wrap"><a class="back" href="#cars">← ${t("allCars")}</a><h1>${esc(c.name)}</h1><div class="specs">${tags([t("from_"+c.origin),t(c.fuel),power(c)])}</div>${c.note?.[lang]?`<p class="carnote">${esc(c.note[lang])}</p>`:""}</div></div>`
  +(tabs.length?section(`<div class="viewer panel"><div class="tabs" role="tablist">${tabs.map(([id,k])=>`<button type="button" role="tab" data-tab="${id}">${t(k)}</button>`).join("")}</div>
     <div class="stage" id="stage" tabindex="0"></div><div class="tools" id="tools"></div><p class="muted" id="viewNote"></p></div>`,"tight"):"")
  +section(`<div class="two"><div class="panel"><h2>${t("specs")}</h2><dl class="info">${rows.map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
     <p class="muted">${t("specNote")} ${c.src?`<a href="${esc(c.src)}" target="_blank" rel="noopener">${t("source")}</a>`:""}</p></div>
     <div class="sticky"><div class="panel buy"><p class="price">${price(c)}</p><div class="row"><button class="btn primary" type="button" data-ask="${c.slug}">${t("askCar")}</button><a class="btn" href="${TEL}">${t("call")} ${PHONE}</a></div></div><div class="panel">${checklist()}</div></div></div>`)
  +section(`<h2>${t("similar")}</h2><div class="grid">${others.map(card).join("")}</div>`);
 },
 missing(){return head(t("notFound"))+section(`<a class="btn primary" href="#home">${t("nav").home}</a>`,"tight");}
};
const origins=()=>`<div class="origins">${Object.entries(REGIONS).map(([o,page])=>`<a class="origin ${o}" href="#${page}"><span>${t("models")}: ${CARS.filter(c=>c.origin===o).length}</span><h3>${t("from_"+o)}</h3><p>${t(o+"Short")}</p><b aria-hidden="true">→</b></a>`).join("")}</div>`;
function country(o){
  return head(t(o+"Title"),t(o+"Lead"))+section(blocks(t(o+"Blocks")),"tight")+(CARS.some(c=>c.origin===o)?section(`<div class="title"><h2>${t("from_"+o)}</h2><a class="btn" href="#countries">${t("nav").countries}</a></div><div class="grid">${CARS.filter(c=>c.origin===o).map(card).join("")}</div>`):"")+section(customs())+cta();
}
const MAP=COMPANY.map||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(T.en.full.replace(/\(.*?\)/g,"").trim());
function contactBlock(){
  return section(`<div class="two"><div><p class="bignum">${PHONE}</p><div class="row"><a class="btn primary" href="${TEL}">${t("call")}</a><button class="btn" type="button" data-copy="${PHONE}">${t("copyPhone")}</button></div></div>
  <div class="panel"><dl class="info"><div><dt>${t("address")}</dt><dd>${t("full")}</dd></div><div><dt>${t("hours")}</dt><dd>${t("hoursNote")}</dd></div></dl>
  <div class="row"><a class="btn primary" target="_blank" rel="noopener" href="${esc(MAP)}">${t("directions")}</a><button class="btn" type="button" data-copy="${esc(t("full"))}">${t("copyAddress")}</button></div>
  ${COMPANY.listing?`<p class="muted"><a href="${esc(COMPANY.listing)}" target="_blank" rel="noopener">${t("listing")}</a></p>`:""}</div></div>`,"tight");
}

/* ---------- catalogue ---------- */
function catalogue(){
  const grid=$("#grid"); if(!$("#filters")) return;
  const chip=(k,v,label)=>`<button type="button" class="chip" data-k="${k}" data-v="${v}" aria-pressed="${k==="saved"?state.saved:state[k]===v}">${label}</button>`;
  const x=$("#chips").scrollLeft;
  $("#chips").innerHTML=chip("origin","",t("all"))+Object.keys(REGIONS).map(v=>chip("origin",v,t("from_"+v))).join("")+`<span class="sep"></span>`+["suv","sedan","hatchback","wagon","minivan","pickup"].filter(v=>CARS.some(c=>c.body===v)).map(v=>chip("body",v,t(v))).join("")+`<span class="sep"></span>`+["ev","erev","phev","hybrid","petrol","diesel"].filter(v=>CARS.some(c=>c.fuel===v)).map(v=>chip("fuel",v,t(v))).join("")+`<span class="sep"></span>`+chip("saved","",`♥ ${t("saved")} (${favs.size})`);
  $("#chips").scrollLeft=x;
  const q=plain(state.q.trim());
  const list=CARS.filter(c=>(!state.origin||c.origin===state.origin)&&(!state.body||c.body===state.body)&&(!state.fuel||c.fuel===state.fuel)&&(!state.saved||favs.has(c.slug))&&plain(c.name).includes(q))
    .sort((a,b)=>state.sort==="power"?(b.kw||0)-(a.kw||0):a.name.localeCompare(b.name));
  grid.innerHTML=list.map(card).join(""); $("#empty").hidden=list.length>0; $("#count").textContent=`${t("found")}: ${list.length}`;
}
function tray(){
  const on=picks.size&&route!=="compare"; $("#tray").hidden=!on; $("#trayText").textContent=`${t("selected")}: ${picks.size}/3`;
  $("#doCompare").textContent=t("compare"); $("#clearTray").textContent=t("clear"); $("#doCompare").classList.toggle("off",picks.size<2);
}

/* ---------- request form rules: name = letters only, phone = +374 and 8 digits, budget = numbers ---------- */
const PHONE_CODES=["33","43","91","96","99","41","44","55","95","49","77","93","94","98"];
const phoneDigits=v=>{
  let d=String(v).replace(/\D/g,""); while(d.startsWith("374")) d=d.slice(3); if(d[0]==="0") d=d.slice(1);
  let out=""; for(const ch of d){ const n=out+ch; if(n.length<=2){ if(PHONE_CODES.some(c=>c.startsWith(n))) out=n; } else if(out.length>=2&&out.length<8) out=n; }
  return out;
};
const REQFIX={
  name:v=>v.replace(/[^\p{L}\s'’\-]/gu,"").replace(/(https?|www)\p{L}*/giu,"").replace(/\s{2,}/g," ").replace(/^\s+/,"").slice(0,40),
  phone:v=>{ if(!String(v).trim()) return ""; const d=phoneDigits(v); return "+374 "+d.slice(0,2)+(d.length>2?" "+d.slice(2):""); },
  budget:v=>String(v).replace(/\D/g,"").replace(/^0+/,"").slice(0,12).replace(/\B(?=(\d{3})+(?!\d))/g,"."),
};
const reqOk={
  name:v=>(v.match(/\p{L}/gu)||[]).length>=2,
  phone:v=>phoneDigits(v).length===8,
  budget:v=>/\d/.test(v),
};
function message(){
  if(!$("#msg")) return;
  const lines=[t("hello")];
  [["model",request.model],["origin",request.origin&&t(request.origin)],["budget",request.budget],["name",request.name],["phone",request.phone]].forEach(([k,v])=>{if(v&&v.trim()&&(!reqOk[k]||reqOk[k](v)))lines.push(`${t(k)}: ${v.trim()}`);});
  for(const k in reqOk){const el=$("#r-"+k); if(el) el.setAttribute("aria-invalid",String(!!request[k].trim()&&!reqOk[k](request[k])&&!(k==="phone"&&request[k].trim()==="+374")));}
  $("#msg").textContent=lines.join("\n"); $("#sms").href=sms(lines.join("\n"));
}

/* ---------- 360 viewer ---------- */
const view={car:null,tab:"out",index:0,yaw:.72,pitch:.16,dist:7.3,spin:true,color:"",seat:"driver",look:[.12,.16],leather:"#a06a3e",zoom:.9,frame:0,drag:false};
const SEATS={driver:[[-.22,1.13,-.4],[-.12,.2]],pass:[[-.22,1.13,.4],[.45,.2]],rear:[[-.93,1.12,0],[0,.16]]};
const engines={};
function engine(kind){
  if(engines[kind]!==undefined) return engines[kind];
  const cv=document.createElement("canvas"); let r=null;
  try{r=({out:exteriorRenderer,in:interiorRenderer,pano:photoRenderer})[kind](cv);}catch(e){console.warn(e);}
  return engines[kind]=r?{cv,r}:null;
}
const isGallery=()=>view.tab==="photos"||view.tab==="inside";
const realTab=()=>isGallery()||(view.tab==="out"&&view.car.spin?.length)?"image":view.tab==="in"&&view.car.panorama?"pano":view.tab;
let dirty=false, looping=false, lastT=0, settle;
function invalidate(){dirty=true; if(!looping){looping=true;lastT=0;requestAnimationFrame(tick);}}
function tick(now){
  const stage=$("#stage"); if(!stage||!view.car){looping=false;return;}
  const mode=realTab(), auto=mode==="out"&&view.spin&&!calm.matches&&!view.drag&&!document.hidden;
  if(auto){view.yaw+=Math.min(.05,(now-(lastT||now))/1000)*.35;dirty=true;} lastT=now;
  if(dirty){dirty=false;paint(stage,mode);}
  if(auto||dirty) requestAnimationFrame(tick); else looping=false;
}
function paint(stage,mode){
  const e=engines[mode]; if(!e||!e.cv.isConnected) return;
  const r=stage.getBoundingClientRect(), touch=matchMedia("(pointer:coarse)").matches, base=Math.min(devicePixelRatio||1,mode==="out"?2:touch?1.1:1.5), k=mode==="in"&&view.drag?base*(touch?.5:.55):base;
  const w=Math.round(r.width*k), h=Math.round(r.height*k);
  if(e.cv.width!==w||e.cv.height!==h){e.cv.width=w;e.cv.height=h;}
  if(mode==="out") e.r.draw(view.yaw,view.pitch,view.dist,view.color);
  else if(mode==="in") e.r.draw(view.look[0],view.look[1],SEATS[view.seat][0],view.leather);
  else e.r.draw(view.look[0],view.look[1],view.zoom);
}
function showTab(tab){
  view.tab=tab; const c=view.car, stage=$("#stage"), mode=realTab();
  $$("[data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
  stage.className="stage "+mode; stage.innerHTML=""; view.frame=0;
  const tool=(a,label,on)=>`<button type="button" class="chip" data-tool="${a}" ${on===undefined?"":`aria-pressed="${on}"`}>${label}</button>`;
  const swatch=(k,list,cur)=>`<span class="swatches" role="group" aria-label="${t(k==="color"?"colour":"trim")}"><span>${t(k==="color"?"colour":"trim")}</span>${list.map(h=>`<button type="button" data-${k}="${h}" style="background:${h}" aria-pressed="${h===cur}" aria-label="${h}"></button>`).join("")}</span>`;
  let tools="", note="";
  if(mode==="image"&&isGallery()){
    const list=gallery(c,tab==="inside"?"in":"out"); view.index=0;
    if(!list.length){ $("#tools").innerHTML=""; showTab("out"); return; }
    stage.innerHTML=`<img id="shot" alt="${esc(c.name)}" draggable="false" decoding="async">${list.length>1?`<button type="button" class="arrow left" data-step="-1" aria-label="${t("prev")}">‹</button><button type="button" class="arrow right" data-step="1" aria-label="${t("next")}">›</button>`:""}<span class="counter" id="counter"></span>`;
    tools=list.length>1?`<div class="thumbstrip">${list.map((p,i)=>`<button type="button" data-shot="${i}" aria-label="${i+1}"><img src="${esc(p.small)}" alt="" loading="lazy"></button>`).join("")}</div>`:"";
    $("#tools").innerHTML=tools; showShot(0); return;
  }
  if(mode==="image"){
    stage.innerHTML=`<img src="${esc(c.spin[0])}" alt="${esc(c.name)}" draggable="false">`;
    c.spin.forEach(s=>{new Image().src=s;}); note=t("realMedia");
  } else {
    const e=engine(mode);
    if(!e){stage.innerHTML=mode==="out"?`<div class="art flat" style="--paint:${view.color}">${drawing(c)}</div>`:""; note=t("noGl"); $("#tools").innerHTML="";$("#viewNote").textContent=note;return;}
    stage.append(e.cv);
    stage.insertAdjacentHTML("beforeend",`<span class="hint">⟲ ${t(mode==="out"?"hintOut":"hintIn")}</span>`);
    if(mode==="out"){ e.r.set(c); note=t("demoOut"); tools=tool("spin",t("spinOn"),view.spin)+tool("minus","−")+tool("plus","+")+swatch("color",[...new Set([c.color,"#e9e7e1","#15181f","#a3262f","#2f6bd8","#2d6a5c"])],view.color); }
    else if(mode==="in"){ note=t("demoIn"); tools=[["driver","seatDriver"],["pass","seatPass"],["rear","seatRear"]].map(([id,k])=>tool("seat-"+id,t(k),view.seat===id)).join("")+swatch("leather",["#a06a3e","#2a2c31","#d8cfc0","#7a2630"],view.leather); }
    else { note=t("loading"); e.r.load(c.panorama,()=>{if($("#viewNote"))$("#viewNote").textContent=t("realMedia");invalidate();},()=>{if($("#viewNote"))$("#viewNote").textContent=t("loadFail");}); tools=tool("minus","−")+tool("plus","+"); }
  }
  if(document.fullscreenEnabled) tools+=tool("full","⛶ "+t("fullscreen"));
  $("#tools").innerHTML=tools; $("#viewNote").textContent=note; invalidate();
}
function showShot(i){
  const list=gallery(view.car,view.tab==="inside"?"in":"out"); if(!list.length) return;
  view.index=(i+list.length)%list.length; const p=list[view.index], im=$("#shot");
  im.style.visibility=""; im.src=p.src; $("#counter").textContent=`${view.index+1} / ${list.length}`;
  const missing=!gallery(view.car,"in").length&&view.tab==="photos";
  $("#viewNote").innerHTML=[p.page?`${t("photoNote")} <a href="${p.page}" target="_blank" rel="noopener">${t("credit")}</a>`:"",missing?t("noInside"):""].filter(Boolean).join("<br>");
  $$("[data-shot]").forEach(b=>b.setAttribute("aria-current",+b.dataset.shot===view.index));
}
function openCar(c){
  if(!$("#stage")) return;
  if(view.car!==c) Object.assign(view,{car:c,yaw:.72,pitch:.16,dist:7.3,spin:true,color:c.color,seat:"driver",look:[...SEATS.driver[1]],zoom:.9,tab:gallery(c,"out").length?"photos":c.show360===false?"inside":"out"});
  showTab(view.tab);
  new ResizeObserver(()=>invalidate()).observe($("#stage"));
}
function turn(dx,dy){
  const mode=realTab();
  if(mode==="image"){ if(view.tab!=="out") return; view.acc=(view.acc||0)+dx; const n=view.car.spin.length, s=Math.trunc(view.acc/12); if(s){view.acc-=s*12;view.frame=((view.frame-s)%n+n)%n;$("#stage img").src=view.car.spin[view.frame];} return; }
  if(mode==="out"){ view.yaw+=dx*.008; view.pitch=Math.max(.03,Math.min(.9,view.pitch+dy*.005)); }
  else { view.look[0]+=dx*.0045; view.look[1]=Math.max(-.8,Math.min(.85,view.look[1]-dy*.0045)); }
  invalidate();
}
function zoom(f){ view.dist=Math.max(5,Math.min(10,view.dist*f)); view.zoom=Math.max(.45,Math.min(1.4,view.zoom/f)); invalidate(); }
let from=null, start=null, pinch=0; const fingers=new Map();
const spread=()=>{const [p,q]=[...fingers.values()];return Math.hypot(p[0]-q[0],p[1]-q[1]);};
document.addEventListener("pointerdown",e=>{ if(!e.target.closest("#stage")||e.target.closest("button")) return;
  fingers.set(e.pointerId,[e.clientX,e.clientY]); if(fingers.size===2){pinch=spread();start=null;return;}
  from=[e.clientX,e.clientY]; start=[...from]; view.drag=true;
  if(realTab()==="out"&&view.spin){view.spin=false;$('[data-tool="spin"]')?.setAttribute("aria-pressed","false");} $("#stage").setPointerCapture?.(e.pointerId); $("#stage .hint")?.remove(); });
document.addEventListener("pointermove",e=>{ if(!fingers.has(e.pointerId)) return; fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(fingers.size===2){const d=spread(); if(pinch&&d&&!isGallery()) zoom(pinch/d); pinch=d; return;}
  if(!from) return; if(!isGallery()) turn(e.clientX-from[0],e.clientY-from[1]); from=[e.clientX,e.clientY]; });
["pointerup","pointercancel"].forEach(n=>document.addEventListener(n,e=>{ if(!fingers.delete(e.pointerId)) return;
  if(n==="pointerup"&&start&&isGallery()){const dx=e.clientX-start[0]; if(Math.abs(dx)>40) showShot(view.index+(dx<0?1:-1));}
  if(fingers.size) { from=[...fingers.values()][0]; return; }
  from=start=null; view.drag=false; clearTimeout(settle); settle=setTimeout(invalidate,60); }));
document.addEventListener("keydown",e=>{ if(e.target.id!=="stage") return; if(isGallery()){const s={ArrowLeft:-1,ArrowRight:1}[e.key]; if(s){e.preventDefault();showShot(view.index+s);} return;} const k={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-30],ArrowDown:[0,30]}[e.key]; if(k){e.preventDefault();view.spin=false;turn(...k);} if(e.key==="+")zoom(.9); if(e.key==="-")zoom(1.1); });
document.addEventListener("fullscreenchange",()=>setTimeout(invalidate,120));

/* ---------- router, language, theme ---------- */
let route="", started=false;
function parse(){
  const h=location.hash.slice(1)||"home";
  if(h.startsWith("car-")){const c=bySlug(h.slice(4)); return c?["car",c]:["missing"];}
  return PAGES[h]&&h!=="car"?[h]:["missing"];
}
function render(keepScroll){
  const [name,car]=parse(); route=name;
  if(name!=="car") view.car=null;
  document.body.dataset.page=name;
  $("#main").innerHTML=PAGES[name](car);
  if(name==="home") $("#heroBox").prepend(roadCanvas);
  if(name==="cars") catalogue();
  if(name==="order") message();
  if(name==="car") openCar(car);
  $$("[data-nav]").forEach(a=>{const k=a.dataset.nav; a.textContent=t("nav")[k]; a.toggleAttribute("aria-current",k===name||(k==="cars"&&name==="car")||(k==="countries"&&Object.values(REGIONS).includes(name)));});
  $$("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  $("#theme").setAttribute("aria-label",t("theme")); $("#menuBtn").setAttribute("aria-label",t("menu"));
  const label=car?car.name:t("nav")[name]; document.title=label&&name!=="home"?`${label} · ${COMPANY.name}`:COMPANY.name;
  $$("[data-tab-link]").forEach(x=>x.toggleAttribute("aria-current",x.dataset.tabLink===name||(x.dataset.tabLink==="cars"&&["car","countries","compare",...Object.values(REGIONS)].includes(name))));
  tray(); if(!keepScroll) scrollTo({top:0,behavior:"instant"}); onScroll();
}
function setLang(l){lang=l;store.set("lang",l);document.documentElement.lang=l;$$("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.lang===l));render(started);}
function setTheme(m){document.documentElement.dataset.theme=m;store.set("theme",m);}
function menu(open){document.body.classList.toggle("menu-open",open);$("#menuBtn").setAttribute("aria-expanded",open);}
addEventListener("hashchange",()=>{menu(false);morph(()=>render());});

document.addEventListener("click",e=>{
  const hit=s=>e.target.closest(s); let el;
  if(el=hit("[data-lang]")){const l=el.dataset.lang;morph(()=>setLang(l));}
  else if(hit("#theme")) morph(()=>{setTheme(document.documentElement.dataset.theme==="light"?"dark":"light");invalidate();});
  else if(hit("#menuBtn")) menu(!document.body.classList.contains("menu-open"));
  else if(hit("[data-nav]")) menu(false);
  else if(el=hit("[data-k]")){const{k,v}=el.dataset; if(k==="saved")state.saved=!state.saved; else state[k]=state[k]===v?"":v; morph(catalogue);}
  else if(el=hit("[data-fav]")){const s=el.dataset.fav; favs.has(s)?favs.delete(s):favs.add(s); store.set("favs",[...favs]);
    if(route==="cars") morph(catalogue); else {el.setAttribute("aria-pressed",favs.has(s));el.textContent=favs.has(s)?"♥":"♡";}}
  else if(el=hit("[data-ask]")){const c=bySlug(el.dataset.ask);request.model=c.name;request.origin=c.origin;location.hash="order";setTimeout(()=>$("#form")?.scrollIntoView(),600);}
  else if(el=hit("[data-tab]")) showTab(el.dataset.tab);
  else if(el=hit("[data-tool]")){const a=el.dataset.tool;
    if(a==="spin"){view.spin=!view.spin;el.setAttribute("aria-pressed",view.spin);invalidate();}
    else if(a==="plus") zoom(.88); else if(a==="minus") zoom(1.14);
    else if(a==="full") $(".viewer").requestFullscreen?.().catch(()=>{});
    else if(a.startsWith("seat-")){view.seat=a.slice(5);view.look=[...SEATS[view.seat][1]];$$('[data-tool^="seat-"]').forEach(b=>b.setAttribute("aria-pressed",b===el));invalidate();}
  }
  else if(el=hit("[data-step]")) showShot(view.index+ +el.dataset.step);
  else if(el=hit("[data-shot]")) showShot(+el.dataset.shot);
  else if(el=hit("[data-color]")){view.color=el.dataset.color;$$("[data-color]").forEach(b=>b.setAttribute("aria-pressed",b===el));invalidate();}
  else if(el=hit("[data-leather]")){view.leather=el.dataset.leather;$$("[data-leather]").forEach(b=>b.setAttribute("aria-pressed",b===el));invalidate();}
  else if(hit("#doCompare")){if(picks.size>1)location.hash="compare";}
  else if(hit("#clearTray")||hit("#clearCompare")){picks.clear();store.set("picks",[]);$$("[data-cmp]").forEach(x=>x.checked=false);route==="compare"?render():tray();}
  else if(hit("#reset")){Object.assign(state,{origin:"",body:"",fuel:"",saved:false,q:""});$("#q").value="";morph(catalogue);}
  else if(el=hit("[data-copy]")){const src=el.dataset.copy,node=src[0]==="#"?$(src):null,text=node?node.textContent:src;
    (navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(()=>toast(t("copied")),()=>{if(node)getSelection().selectAllChildren(node);toast(node?t("select"):`${t("select")}: ${text}`);});}
});
document.addEventListener("change",e=>{
  if(e.target.id==="sort"){state.sort=e.target.value;morph(catalogue);return;}
  const el=e.target.closest("[data-cmp]"); if(!el) return; const s=el.dataset.cmp;
  if(el.checked&&picks.size>=3){el.checked=false;toast(t("max3"));return;}
  el.checked?picks.add(s):picks.delete(s); store.set("picks",[...picks]); tray();
});
document.addEventListener("input",e=>{
  if(e.target.id==="q"){state.q=e.target.value;catalogue();}
  if(e.target.dataset.req){const k=e.target.dataset.req; if(REQFIX[k]){const nv=REQFIX[k](e.target.value); if(nv!==e.target.value) e.target.value=nv;} request[k]=e.target.value;message();}
});
document.addEventListener("focusin",e=>{ if(e.target.id==="r-phone"&&!e.target.value){e.target.value="+374 ";request.phone="+374 ";} });
document.addEventListener("submit",e=>e.preventDefault());
document.addEventListener("pointermove",e=>{
  const c=e.target.closest?.(".car"); if(!c||e.pointerType!=="mouse"||calm.matches) return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty("--ry",`${(x-.5)*6}deg`);c.style.setProperty("--rx",`${(.5-y)*5}deg`);c.style.setProperty("--mx",`${x*100}%`);c.style.setProperty("--my",`${y*100}%`);
});
document.addEventListener("pointerout",e=>{const c=e.target.closest?.(".car");if(c&&!c.contains(e.relatedTarget)){c.style.removeProperty("--rx");c.style.removeProperty("--ry");}});
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;$("#hdr").classList.toggle("solid",scrollY>30||route!=="home");$("#progress").style.transform=`scaleX(${max>0?scrollY/max:0})`;}
addEventListener("scroll",onScroll,{passive:true});

const roadCanvas=document.createElement("canvas"); roadCanvas.id="road"; roadCanvas.setAttribute("aria-hidden","true");
/* ---------- animated night highway ---------- */
(function(){
  const cv=roadCanvas, x=cv.getContext("2d"); let W,H,hy,cx,tx=0,px=0,seen=true,raf=0,last=0,time=0;
  const rnd=(i)=>{const v=Math.sin(i*127.1)*43758.5453; return v-Math.floor(v);};
  function size(){ const d=Math.min(devicePixelRatio||1,2), r=cv.getBoundingClientRect(); W=r.width; H=r.height; cv.width=W*d; cv.height=H*d; x.setTransform(d,0,0,d,0,0); hy=H*.54; draw(); }
  // u: sideways position on the road, z: depth (1 near, large far)
  const P=(u,z)=>[cx+u*W*(W<700?.9:.52)/z, hy+(H-hy)/z];
  function quad(u1,u2,z1,z2,fill){ x.fillStyle=fill; x.beginPath(); [P(u1,z1),P(u2,z1),P(u2,z2),P(u1,z2)].forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p)); x.fill(); }
  function draw(){
    if(!W||!H) return;
    cx=W*(W<700?.52:.68)+px*28;
    let g=x.createLinearGradient(0,0,0,hy); g.addColorStop(0,"#050815"); g.addColorStop(.6,"#14204a"); g.addColorStop(.88,"#5a2f63"); g.addColorStop(1,"#ff8a3d");
    x.fillStyle=g; x.fillRect(0,0,W,hy);
    for(let i=0;i<90;i++){ x.globalAlpha=.25+.55*Math.abs(Math.sin(time*.6+i)); x.fillStyle="#fff"; x.fillRect(rnd(i)*W,rnd(i+200)*hy*.65,1.4,1.4); } x.globalAlpha=1;
    [[.12,"#1b1a3a",.35,1],[.065,"#0d1022",.8,2]].forEach(([h,col,shift,seed])=>{ x.fillStyle=col; x.beginPath(); x.moveTo(0,hy);
      for(let i=0;i<=24;i++){ const k=i/24; x.lineTo(k*W+px*20*shift, hy-H*h*(.25+.75*Math.abs(Math.sin(k*5.2*seed+seed)))*(.55+.45*rnd(i+seed*50))); } x.lineTo(W,hy); x.fill(); });
    x.fillStyle="#070a12"; x.fillRect(0,hy,W,H-hy);
    const sun=x.createRadialGradient(cx,hy,0,cx,hy,W*.34); sun.addColorStop(0,"rgba(255,150,70,.55)"); sun.addColorStop(.35,"rgba(190,70,100,.18)"); sun.addColorStop(1,"rgba(0,0,0,0)");
    x.save(); x.translate(0,hy); x.scale(1,.38); x.translate(0,-hy); x.fillStyle=sun; x.fillRect(0,hy-W*.34,W,W*.68); x.restore();
    quad(-1.15,1.15,.7,60,"#10131e"); quad(-1.1,-1.07,.7,60,"#8b93a8"); quad(1.07,1.1,.7,60,"#8b93a8"); quad(-.025,-.008,.7,60,"#ffb224"); quad(.008,.025,.7,60,"#ffb224");
    const offset=(time*5)%3;
    for(let z=.8-offset+3;z<45;z+=3){ if(z<.75) continue; [-.55,.55].forEach(u=>quad(u-.014,u+.014,z,z+1.3,"#e8ecf5")); }
    for(let i=0;i<16;i++){ const z=((i*2.5-time*5)%40+40)%40+.8; [-1.4,1.4].forEach(u=>{ const [a,b]=P(u,z); x.fillStyle="#ffb224"; x.globalAlpha=Math.min(1,4/z+.15); x.beginPath(); x.arc(a,b-26/z,Math.max(.8,4.5/z),0,7); x.fill(); }); } x.globalAlpha=1;
    x.globalCompositeOperation="lighter"; x.lineCap="round";
    for(let i=0;i<7;i++){ const away=i%2, lane=away?(i%4===1?.3:.8):(i%4===0?-.3:-.8), speed=away?3+rnd(i)*3:-(9+rnd(i)*6);
      const z=(((rnd(i+9)*34+time*speed)%34)+34)%34+1;
      [-.09,.09].forEach(o=>{ const a=P(lane+o,z), b=P(lane+o,z+(away?2.2:4)); const lg=x.createLinearGradient(...a,...b);
        lg.addColorStop(0,away?"rgba(255,50,70,.95)":"rgba(200,225,255,.95)"); lg.addColorStop(1,"rgba(0,0,0,0)"); x.strokeStyle=lg; x.lineWidth=Math.min(9,13/z); x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); }); }
    x.globalCompositeOperation="source-over";
  }
  function frame(now){ time+=Math.min(.05,(now-(last||now))/1000); last=now; px+=(tx-px)*.05; draw(); raf=requestAnimationFrame(frame); }
  function sync(){ const run=seen&&!document.hidden&&!calm.matches; if(run&&!raf){last=0;raf=requestAnimationFrame(frame);} else if(!run&&raf){cancelAnimationFrame(raf);raf=0;} }
  new ResizeObserver(size).observe(cv);
  if("IntersectionObserver" in window) new IntersectionObserver(e=>{seen=e[0].isIntersecting;sync();}).observe(cv);
  addEventListener("pointermove",e=>{tx=e.clientX/innerWidth-.5;},{passive:true});
  document.addEventListener("visibilitychange",sync); calm.addEventListener("change",sync);
  time=2; size(); sync();
})();


setTheme(store.get("theme")||"dark"); setLang(lang); started=true;
