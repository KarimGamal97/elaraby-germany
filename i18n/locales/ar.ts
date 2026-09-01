/**
 * Arabic UI strings.
 *
 * IMPORTANT: Only UI-level strings belong here.
 * Business content (hero title, about text, FAQ, etc.)
 * comes from the backend/mock data — NOT from translation files.
 */
export default {
  // ─── Navigation ────────────────────────────────────────────────
  'nav.home': 'الرئيسية',
  'nav.about': 'عن الشركة',
  'nav.aboutUs': 'من نحن',
  'nav.news': 'الأخبار',
  'nav.blogs': 'المدونة',
  'nav.faqs': 'الأسئلة الشائعة',
  'nav.contactUs': 'تواصل معنا',
  'nav.careers': 'الوظائف',
  'nav.becomePartner': 'كن شريكًا',
  'nav.activateDevice': 'تفعيل جهازك',

  // ─── Common actions ────────────────────────────────────────────
  'action.learnMore': 'اعرف أكثر',
  'action.viewAll': 'عرض الكل',
  'action.sendMessage': 'إرسال رسالة',
  'action.backHome': 'العودة إلى الرئيسية',
  'action.explore': 'استكشف',
  'action.readMore': 'اقرأ المزيد',
  'action.readMoreUpper': 'اقرأ المزيد',
  'action.viewAllNews': 'عرض كل الأخبار',
  'action.viewAllBlogs': 'عرض كل المقالات',
  'action.enquiryNow': 'استفسر الآن',
  'action.submit': 'إرسال',

  // ─── Form validation ───────────────────────────────────────────
  'validation.required': 'هذا الحقل مطلوب',
  'validation.email': 'يرجى إدخال بريد إلكتروني صحيح',
  'validation.minLength': 'يجب أن يكون {min} أحرف على الأقل',
  'validation.emailRequired': 'البريد الإلكتروني مطلوب',
  'validation.emailInvalid': 'يرجى إدخال بريد إلكتروني صالح',
  'validation.passwordRequired': 'كلمة المرور مطلوبة',
  'validation.passwordMinLength': 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل',
  'validation.fullNameRequired': 'الاسم الكامل مطلوب',
  'validation.fullNameMinLength': 'يجب أن يتكون الاسم الكامل من 3 أحرف على الأقل',
  'validation.phoneRequired': 'رقم الهاتف مطلوب',
  'validation.phoneInvalid': 'يرجى إدخال رقم هاتف صالح',
  'validation.passwordsDoNotMatch': 'كلمات المرور غير متطابقة',
  'validation.tokenRequired': 'رمز التحقق مطلوب',

  // ─── Auth ──────────────────────────────────────────────────────
  'auth.welcomeBack': 'مرحباً بعودتك!',
  'auth.loginSuccessful': 'تم تسجيل الدخول بنجاح.',
  'auth.loginFailed': 'فشل تسجيل الدخول',
  'auth.accountCreated': 'تم إنشاء الحساب بنجاح!',
  'auth.resetLinkSent': 'تم إرسال رابط إعادة التعيين!',
  'auth.passwordResetSuccess': 'تم إعادة تعيين كلمة المرور بنجاح!',
  'auth.passwordResetSuccessMsg': 'تم تغيير كلمة المرور الخاصة بك. يمكنك الآن تسجيل الدخول.',
  'auth.resetFailed': 'فشل إعادة التعيين',

  // ─── States ────────────────────────────────────────────────────
  'state.loading': 'جاري التحميل...',
  'state.error': 'حدث خطأ ما',
  'state.success': 'تم الإرسال!',

  // ─── Footer ────────────────────────────────────────────────────
  'footer.copyright': '© {year} العربي-ألمانيا. جميع الحقوق محفوظة.',
  'footer.privacy': 'سياسة الخصوصية',
  'footer.terms': 'شروط الخدمة',
  'footer.description': 'ربط العلامات التجارية العالمية بالأسواق الأوروبية.',
  'footer.quickLinks': 'روابط سريعة',
  'footer.legal': 'قانوني',
  'footer.resourcesSupport': 'الموارد والدعم',
  'footer.contact': 'تواصل',
  'footer.imprint': 'بيانات النشر',
  'footer.cookiePolicy': 'سياسة ملفات تعريف الارتباط',
  'footer.accessibilityStatement': 'بيان إمكانية الوصول',
  'footer.termsOfUse': 'شروط الاستخدام',
  'footer.privacyPolicy': 'سياسة الخصوصية',
  'footer.copyrightGroup': 'مجموعة العربي',
  'footer.allRightsReserved': 'جميع الحقوق محفوظة',

  // ─── Newsletter ────────────────────────────────────────────────
  'newsletter.title': 'اشترك في نشرتنا الإخبارية واحصل على أحدث المعلومات',
  'newsletter.placeholder': 'أدخل بريدك الإلكتروني هنا',
  'newsletter.description': 'احصل على تحديثات حول الفعاليات والقصص وطرق إحداث فرق — مباشرة إلى بريدك الوارد.',

  // ─── Cookie Banner ─────────────────────────────────────────────
  'cookie.title': 'نحن نحترم خصوصيتك',
  'cookie.description': 'نستخدم ملفات تعريف الارتباط من خدمات جهات خارجية. يمكنك قبول أو تخصيص تفضيلاتك في أي وقت.',
  'cookie.acceptTerms': 'قبول {link}',
  'cookie.termsLinkText': 'الشروط والأحكام',
  'cookie.viewDetails': 'عرض التفاصيل',
  'cookie.accept': 'قبول',

  // ─── Blog ──────────────────────────────────────────────────────
  'blog.filterBy': 'تصفية حسب',
  'blog.category': 'الفئة',
  'blog.date': 'التاريخ',
  'blog.noArticles': 'لم يتم العثور على أي مقالات.',
  'blog.backToBlogs': 'العودة إلى المدونات',
  'blog.tableOfContents': 'جدول المحتويات',
  'blog.relatedBlogs': 'مدونات ذات صلة',
  'blog.mostRecent': 'الأحدث',
  'blog.allBlogs': 'جميع المدونات',

  // ─── News ──────────────────────────────────────────────────────
  'news.filterBy': 'تصفية حسب',
  'news.category': 'الفئة',
  'news.date': 'التاريخ',
  'news.noArticles': 'لم يتم العثور على أي أخبار.',
  'news.backToMediaCentre': 'العودة إلى المركز الإعلامي',
  'news.tableOfContents': 'جدول المحتويات',
  'news.relatedNews': 'أخبار ذات صلة',

  // ─── Contact ───────────────────────────────────────────────────
  'contact.title': 'اتصل بنا',
  'contact.subtitle': 'سواء كنت عميلاً تبحث عن الدعم الفني، أو شركة ترغب في التعاون معنا، أو صحفياً تبحث عن معلومات، نحن هنا لمساعدتك والتواصل معك.',
  'contact.callUs': 'اتصل بنا عبر الهاتف',
  'contact.callNow': 'اتصل الآن',
  'contact.whatsapp': 'واتساب',
  'contact.emailUs': 'راسلنا عبر البريد الإلكتروني',
  'contact.emailNow': 'راسلنا',
  'contact.contactUsBtn': 'تواصل معنا',
  'contact.directMessage': 'إرسال رسالة مباشرة',
  'contact.directMessageDesc': 'سواء كنت ترغب في معرفة المزيد عما نقدمه أو كنت مستعداً لبدء شراكة جديدة، نحن هنا دائماً للاستماع والتواصل معك.',
  'contact.fullName': 'الاسم بالكامل',
  'contact.phone': 'رقم الهاتف',
  'contact.email': 'البريد الإلكتروني',
  'contact.subject': 'الموضوع',
  'contact.message': 'الرسالة',
  'contact.generalInquiry': 'استفسار عام',
  'contact.partnership': 'فرص الشراكة',
  'contact.support': 'الدعم الفني',
  'contact.careers': 'الوظائف والمهن',
  'contact.successMsg': 'تم إرسال رسالتك بنجاح. سنقوم بالرد عليك قريباً.',
  'contact.fullNameRequired': 'الاسم بالكامل مطلوب',
  'contact.fullNameLength': 'يجب أن يكون الاسم بين 3 و 20 حرفاً',
  'contact.emailRequired': 'البريد الإلكتروني مطلوب',
  'contact.emailInvalid': 'يرجى إدخال بريد إلكتروني صحيح',
  'contact.subjectRequired': 'يرجى تحديد الموضوع',
  'contact.messageRequired': 'الرسالة مطلوبة',
  'contact.messageLength': 'يجب أن تكون الرسالة بين 6 و 300 حرفاً',
  'contact.submit': 'إرسال',
  'contact.submitting': 'جاري الإرسال...',

  // ─── Error Page ────────────────────────────────────────────────
  'error.404.message': 'قد تكون الصفحة التي تبحث عنها قد تم نقلها أو حذفها أو لم تكن موجودة من الأساس.',
  'error.generic.message': 'حدث خطأ غير متوقع في الخادم.',
  'error.subheading': 'دعنا نعيدك إلى المسار الصحيح.',
  'error.goToHome': 'العودة للرئيسية',
  'error.goBack': 'رجوع',
}
