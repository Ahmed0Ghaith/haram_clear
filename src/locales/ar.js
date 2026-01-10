export const ar = {
  // Header
  header: {
    title: 'Haram Clear',
    subtitle: 'قم بتكوين وإنشاء سكربت ضبابية الصور المخصص الخاص بك',
  },

  // Modesty Levels Panel
  modestyLevels: {
    title: 'مستويات الستر',
    modest: 'محتشم',
    modestDesc: 'الوجه واليدين فقط',
    normal: 'عادي',
    normalDesc: 'ملابس عادية',
    immodest: 'غير محتشم',
    immodestDesc: 'ملابس كاشفة',
  },

  // Blur Options Panel
  blurOptions: {
    title: 'ما يجب تشويشه',
    blurModest: 'تشويش الصور المحتشمة',
    blurModestDesc: 'الوجه واليدين فقط',
    blurNormal: 'تشويش الصور العادية',
    blurNormalDesc: 'ملابس عادية',
    blurImmodest: 'تشويش الصور غير المحتشمة',
    blurImmodestDesc: 'ملابس كاشفة',
    genderSpecificTitle: 'خيارات حسب الجنس (للصور غير المحتشمة)',
    blurImmodestWomen: 'تشويش النساء غير المحتشمات المكتشفة',
    blurImmodestWomenDesc: 'تشويش الصور غير المحتشمة المكتشفة كنساء',
    blurImmodestMen: 'تشويش الرجال غير المحتشمين المكتشفة',
    blurImmodestMenDesc: 'تشويش الصور غير المحتشمة المكتشفة كرجال',
  },

  // Advanced Settings Panel
  advancedSettings: {
    title: 'الإعدادات المتقدمة',
    blurAmount: 'مقدار التشويش',
    minImageSize: 'الحد الأدنى لحجم الصورة',
    scanDelay: 'تأخير المسح',
    px: 'بكسل',
    ms: 'ملي ثانية',
  },

  // Image Test Panel
  imageTest: {
    title: 'اختبار الصورة',
    clickToUpload: 'انقر لرفع صورة',
    uploadHint: 'اختبر المرشح على صورتك (PNG, JPG, GIF)',
    modestyLevel: 'مستوى الستر:',
    skinRatio: 'نسبة الجلد:',
    status: 'الحالة:',
    willBlur: 'سيتم التشويش',
    notBlurred: 'غير مشوش',
    likelyFaceOnly: 'يبدو أنها صورة وجه فقط',
    topThirdSkin: 'الثلث العلوي من الجلد:',
    middleSkin: 'الجزء الأوسط من الجلد:',
    bottomSkin: 'الجزء السفلي من الجلد:',
  },

  // Code Preview
  codePreview: {
    title: 'السكربت المُنشأ',
    showPreview: 'إظهار المعاينة',
    hidePreview: 'إخفاء المعاينة',
    copyScript: 'نسخ السكربت',
    copied: 'تم النسخ!',
    howToUse: 'طريقة الاستخدام:',
    howToUseSteps: [
      'انقر على "نسخ السكربت" أعلاه',
      'أضفه قبل علامة </body> الختامية في موقعك',
      'أو الصقه في وحدة تحكم المتصفح للاختبار',
      'سيتم تشويش الصور تلقائياً بناءً على إعداداتك',
    ],
    importantNotes: '⚠️ ملاحظات مهمة:',
    notes: [
      'اكتشاف الجنس يتطلب مكتبة face-api.js (راجع الإعداد أدناه)',
      'قم بتضمين face-api.js قبل السكربت المُنشأ: <script src="https://cdn.jsdelivr.net/npm/face-api.js@latest/dist/face-api.min.js"></script>',
      'إذا لم يتم تحميل face-api.js، سيتم تعطيل اكتشاف الجنس وسيتم تشويش جميع الصور غير المحتشمة المطابقة للإعدادات',
      'قد تكون هناك نتائج إيجابية خاطئة (الشواطئ، الصور الشخصية، إلخ)',
      'قيود CORS قد تمنع مسح بعض الصور',
    ],
  },

  // Modesty Levels
  modestyLevel: {
    modest: 'محتشم',
    normal: 'عادي',
    immodest: 'غير محتشم',
    very_immodest: 'غير محتشم جداً',
  },

  // Footer
  footer: {
    tip: '💡 نصيحة: اختبر السكربت في وحدة تحكم المتصفح أولاً قبل إضافته إلى موقعك',
  },

  // Language Switcher
  language: {
    english: 'English',
    arabic: 'العربية',
  },
};