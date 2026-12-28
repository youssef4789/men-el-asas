// بيانات النشاط: املأ ما بين علامتي التنصيص واحفظ الملف.
// أي بيان ناقص يظهر في شريط "نسخة تجريبية" أعلى الموقع، والشريط يختفي لما تكمل البيانات.
// Fill in the text between the quotes. The yellow draft strip disappears when the required details are complete.
window.SITE = {
  name: "من الأساس",      // اسم النشاط أو الاسم الشخصي
  name_en: "Men El-Asas",   // Business name in English

  city: "محافظة الوادي الجديد",      // المدينة، مثال: "طنطا"
  city_en: "New Valley Governorate",   // City in English, e.g. "Tanta"

  phone: "01004313293",     // رقم الموبايل والواتساب، مثال: "01000000000"

  // أرقام الاتصال للحالات المستعجلة بس. Numbers customers may call, for urgent cases only.
  urgent: ["01018632004", "01067397763", "01148620815", "01014033285"],

  email: "",   // الإيميل (اختياري)

  areas: "الخارجة والداخلة وباريس",     // المناطق اللي بيخدمها (اختياري)
  areas_en: "Kharga, Dakhla and Baris",  // Areas served (optional)
  hours: "كل يوم من 8 الصبح لـ 6 المغرب، والجمعة إجازة. الحالات المستعجلة: الجمعة وبالليل كمان",     // مواعيد العمل (اختياري)
  hours_en: "Every day 8 am to 6 pm, closed Friday. Urgent calls: Fridays and nights too",  // Working hours (optional)

  // صور شغل حقيقي فقط. حط الصور في مجلد photos واكتبها هنا:
  // { src: "photos/1.jpg", text: "عزل سطح", text_en: "Roof waterproofing" },
  // للفيديو زوّد video، وخلي src صورة الغلاف. For a video add "video"; src is its cover picture.
  // wide: true للصور العرضية. Use wide: true for landscape pictures.
  photos: [
    { src: "photos/roof-removed-1.jpg", wide: true, text: "تكسير سقف بيت بالكامل", text_en: "Full roof demolition" },
    { src: "photos/roof-breaking-1-poster.jpg", video: "photos/roof-breaking-1.mp4", text: "تكسير خرسانة السقف", text_en: "Breaking out a concrete roof" },
    { src: "photos/roof-breaking-2-poster.jpg", video: "photos/roof-breaking-2.mp4", text: "السقف أثناء التكسير", text_en: "The roof during demolition" },
    { src: "photos/roof-removed-2.jpg", wide: true, text: "البيت بعد إزالة السقف", text_en: "The house with the roof removed" },
    { src: "photos/roof-removed-poster.jpg", video: "photos/roof-removed.mp4", text: "بعد إزالة السقف", text_en: "After the roof came off" },
    { src: "photos/bathroom-waterproofing-1.jpg", text: "عزل أرضية حمام", text_en: "Bathroom floor waterproofing" },
    { src: "photos/floor-waterproofing-2.jpg", wide: true, text: "عزل أرضية حول ماسورة الصرف", text_en: "Waterproofing around a drain pipe" },
    { src: "photos/floor-waterproofing-1.jpg", text: "عزل أرضية وأسفل الحوائط", text_en: "Waterproofing a floor and wall bases" },
    { src: "photos/bathroom-waterproofing-poster.jpg", video: "photos/bathroom-waterproofing.mp4", text: "عزل حمام", text_en: "Bathroom waterproofing" }
  ]
};
