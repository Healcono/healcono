document.addEventListener('DOMContentLoaded', function () {

    // --- TYPE DEFINITIONS ---
    interface LangSpecific { fa: string; en: string; ar: string; }
    interface Factors { [key: string]: string[]; }
    interface Solution { id: number; solution: LangSpecific; problemDescription: LangSpecific; factors: Factors; }
    interface Problem { problemId: number; problemName: LangSpecific; solutions: Solution[]; }
    interface Domain { domainId: number; domainName: LangSpecific; problems: Problem[]; }
    interface Translations { [lang: string]: { [key: string]: string | string[]; }; }
    
    // --- DATA ---
    const solutionBoxData: Domain[] = [
        {
            domainId: 1,
            domainName: { fa: "رفتار تغذیه‌ای تحت استرس", en: "Nutritional Behavior Under Stress", ar: "السلوك الغذائي تحت الضغط" },
            problems: [
                {
                    problemId: 101,
                    problemName: { fa: "پرخوری غذاهای ناسالم به دلیل گرسنگی ناشی از استرس", en: "Overeating unhealthy foods due to stress-induced hunger", ar: "الإفراط في تناول الأطعمة غير الصحية بسبب الجوع الناجم عن الإجهاد" },
                    solutions: [{ id: 1, solution: { fa: "راهنمایی در مورد مدیریت گرسنگی با وعده‌های غذایی متعادل", en: "Guidance on managing hunger with balanced meals", ar: "إرشادات حول إدارة الجوع بوجبات متوازنة" }, problemDescription: { fa: "پرش وعده‌های غذایی یا فاصله‌های طولانی منجر به پرخوری میان‌وعده‌های ناسالم می‌شود.", en: "Skipping meals or long intervals leads to overeating unhealthy snacks.", ar: "تخطي الوجبات أو الفترات الطويلة يؤدي إلى الإفراط في تناول الوجبات الخفيفة غير الصحية." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی", "واسطه گری"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["خودکارآمدی", "خودتنظیمی"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد", "خانواده", "اجتماع(مدرس)"] } }]
                },
                {
                    problemId: 102,
                    problemName: { fa: "افزایش اشتها در طول استرس", en: "Increased appetite during stress", ar: "زيادة الشهية أثناء الإجهاد" },
                    solutions: [
                        { id: 2, solution: { fa: "نوشیدن آب برای مدیریت استرس", en: "Drinking water to manage stress", ar: "شرب الماء للتحكم في الإجهاد" }, problemDescription: { fa: "استرس اشتها را افزایش می‌دهد و منجر به میان‌وعده‌های ناسالم می‌شود.", en: "Stress increases appetite, leading to unhealthy snacks.", ar: "الإجهاد يزيد الشهية، مما يؤدي إلى تناول وجبات خفيفة غير صحية." }, factors: { "استراتژی‌های ارتقای سلامت": ["حمایت طلبی", "توانمندسازی", "واسطه گری"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری", "محیط زیست"], "سازهای تئوری شناخت اجتماعی": ["خودکارآمدی", "خودتنظیمی"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد", "اجتماع(مدرس)"] } },
                        { id: 3, solution: { fa: "راه کارهای مدیریت استرس برای مبارزه با پرخوری ناشی از استرس", en: "Stress management techniques to combat stress-induced overeating", ar: "تقنيات إدارة الإجهاد لمكافحة الإفراط في تناول الطعام الناجم عن الإجهاد" }, problemDescription: { fa: "ارائه تکنیک‌های عملی کنترل استرس، نیاز به خوردن هیجانی را کاهش می‌دهد.", en: "Providing practical stress control techniques reduces the need for emotional eating.", ar: "توفير تقنيات عملية للتحكم في الإجهاد يقلل من الحاجة إلى الأكل العاطفي." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی", "واسطه گری"], "عوامل اجتماعی موثر بر سلامت": ["محیط زیست"], "سازهای تئوری شناخت اجتماعی": ["خودکارآمدی", "خودتنظیمی"], "سطوح پیشگیری": ["دو"], "تمرکز بوم شناختی": ["فرد", "اجتماع(مدرس)"] } },
                        { id: 4, solution: { fa: "آموزش میان وعده‌های سالم قبل از شروع امتحانات", en: "Education on healthy snacks before exams start", ar: "التثقيف حول الوجبات الخفيفة الصحية قبل بدء الامتحانات" }, problemDescription: { fa: "آماده‌سازی و در دسترس قرار دادن گزینه‌های سالم، از روی آوردن به خوراکی‌های ناسالم در زمان استرس جلوگیری می‌کند.", en: "Preparing and having healthy options available prevents turning to unhealthy snacks during stress.", ar: "تحضير الخيارات الصحية وإتاحتها يمنع اللجوء إلى الوجبات غير الصحية أثناء الإجهاد." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد", "خانواده"] } }
                    ]
                },
                {
                    problemId: 103,
                    problemName: { fa: "پرش از صبحانه به دلیل استرس", en: "Skipping breakfast due to stress", ar: "تخطي وجبة الإفطار بسبب الإجهاد" },
                    solutions: [
                        { id: 5, solution: { fa: "آموزش اهمیت مصرف صبحانه برای یادگیری و حافظه قوی", en: "Educating on the importance of breakfast for learning and strong memory", ar: "التثقيف بأهمية وجبة الإفطار للتعلم والذاكرة القوية" }, problemDescription: { fa: "استرس برنامه‌های صبحگاهی را مختل می‌کند و منجر به پرش از صبحانه می‌شود.", en: "Stress disrupts morning routines, leading to skipping breakfast.", ar: "الإجهاد يعطل الروتين الصباحي، مما يؤدي إلى تخطي وجبة الإفطار." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد", "خانواده", "اجتماع(مدرس)"] } },
                        { id: 6, solution: { fa: "به‌روزرسانی تابلوهای سلامت مدرسه با نکات صبحانه مغذی", en: "Updating school health boards with nutritious breakfast tips", ar: "تحديث لوحات الصحة المدرسية بنصائح لوجبات إفطار مغذية" }, problemDescription: { fa: "یادآوری‌های بصری در محیط مدرسه می‌تواند اهمیت صبحانه را به دانش‌آموزان گوشزد کند.", en: "Visual reminders in the school environment can remind students of the importance of breakfast.", ar: "التذكيرات المرئية في بيئة المدرسة يمكن أن تذكر الطلاب بأهمية وجبة الإفطار." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["جامعه"] } }
                    ]
                },
                {
                    problemId: 104,
                    problemName: { fa: "از دست دادن اشتها در طول استرس", en: "Loss of appetite during stress", ar: "فقدان الشهية أثناء الإجهاد" },
                    solutions: [
                        { id: 7, solution: { fa: "نوشیدن آب برای مدیریت استرس", en: "Drinking water to manage stress", ar: "شرب الماء للتحكم في الإجهاد" }, problemDescription: { fa: "برخی افراد در طول استرس کاهش اشتها را تجربه می‌کنند که منجر به مصرف کم می‌شود.", en: "Some people experience a decrease in appetite during stress, leading to low consumption.", ar: "يعاني بعض الأشخاص من انخفاض في الشهية أثناء الإجهاد، مما يؤدي إلى انخفاض الاستهلاك." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد"] } },
                        { id: 8, solution: { fa: "کاهش مصرف کافئین برای مدیریت کاهش اشتها", en: "Reducing caffeine intake to manage appetite loss", ar: "تقليل تناول الكافيين لإدارة فقدان الشهية" }, problemDescription: { fa: "کافئین می‌تواند اشتها را سرکوب کند؛ کاهش آن به بازگشت اشتهای طبیعی کمک می‌کند.", en: "Caffeine can suppress appetite; reducing it helps restore natural appetite.", ar: "يمكن للكافيين أن يثبط الشهية؛ وتقليله يساعد على استعادة الشهية الطبيعية." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد"] } },
                        { id: 9, solution: { fa: "آموزش مصرف مواد مغذی و فعالیت‌های بدنی برای بهبود اشتها", en: "Education on nutrient intake and physical activities to improve appetite", ar: "التثقيف حول تناول العناصر الغذائية والأنشطة البدنية لتحسين الشهية" }, problemDescription: { fa: "فعالیت بدنی متابولیسم را تحریک کرده و اشتها را به صورت طبیعی افزایش می‌دهد.", en: "Physical activity stimulates metabolism and naturally increases appetite.", ar: "النشاط البدني يحفز عملية التمثيل الغذائي ويزيد الشهية بشكل طبيعي." }, factors: { "تمرکز بوم شناختی": ["فرد", "خانواده"] } }
                    ]
                },
                {
                    problemId: 105,
                    problemName: { fa: "مصرف آبمیوه‌های تجاری در طول استرس", en: "Consumption of commercial juices during stress", ar: "استهلاك العصائر التجارية أثناء الإجهاد" },
                    solutions: [
                        { id: 10, solution: { fa: "تشویق به مصرف آبمیوه‌های طبیعی برای مدیریت استرس", en: "Encouraging the consumption of natural juices to manage stress", ar: "التشجيع على استهلاك العصائر الطبيعية للتحكم في الإجهاد" }, problemDescription: { fa: "دانش‌آموزان آبمیوه‌های تجاری شیرین را به عنوان راه حل سریع در طول استرس مصرف می‌کنند.", en: "Students consume sweet commercial juices as a quick solution during stress.", ar: "يستهلك الطلاب العصائر التجارية الحلوة كحل سريع أثناء الإجهاد." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد"] } },
                        { id: 11, solution: { fa: "آموزش در مورد اثرات شکر بر بدن و سلامت", en: "Education about the effects of sugar on the body and health", ar: "التثقيف حول تأثيرات السكر على الجسم والصحة" }, problemDescription: { fa: "آگاهی از مضرات قند اضافی، انگیزه برای انتخاب گزینه‌های سالم‌تر را افزایش می‌دهد.", en: "Awareness of the harms of excess sugar increases the motivation to choose healthier options.", ar: "الوعي بأضرار السكر الزائد يزيد من الدافع لاختيار خيارات صحية." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد"] } },
                        { id: 12, solution: { fa: "آموزش فواید مصرف میوه برای کاهش استرس", en: "Teaching the benefits of fruit consumption for stress reduction", ar: "تعليم فوائد استهلاك الفاكهة لتقليل الإجهاد" }, problemDescription: { fa: "معرفی میوه‌ها به عنوان جایگزین شیرین و سالم، الگوی مصرف را بهبود می‌بخشد.", en: "Introducing fruits as a sweet and healthy alternative improves consumption patterns.", ar: "تقديم الفواكه كبديل حلو وصحي يحسن أنماط الاستهلاك." }, factors: { "تمرکز بوم شناختی": ["فرد", "خانواده"] } }
                    ]
                },
                {
                    problemId: 106,
                    problemName: { fa: "هوس شیرینی در زمان احساس استرس", en: "Craving sweets when feeling stressed", ar: "الرغبة في تناول الحلويات عند الشعور بالتوتر" },
                    solutions: [{ id: 13, solution: { fa: "آموزش تکنیک‌های خوردن آگاهانه برای مدیریت هوس", en: "Teaching mindful eating techniques to manage cravings", ar: "تعليم تقنيات الأكل اليقظ لإدارة الرغبة الشديدة" }, problemDescription: { fa: "استرس هوس شیرینی را القا می‌کند که منجر به مصرف بیش از حد قند می‌شود.", en: "Stress induces sweet cravings, leading to excessive sugar consumption.", ar: "الإجهاد يسبب الرغبة في تناول الحلويات، مما يؤدي إلى استهلاك مفرط للسكر." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد"] } }]
                }
            ]
        },
        {
            domainId: 2,
            domainName: { fa: "عوامل مرتبط با زیر ساخت های مدرسه", en: "Factors Related to School Infrastructure", ar: "العوامل المتعلقة بالبنية التحتية للمدرسة" },
            problems: [
                {
                    problemId: 201,
                    problemName: { fa: "مصرف غذاهای ناسالم در مدرسه", en: "Consumption of unhealthy foods at school", ar: "استهلاك الأطعمة غير الصحية في المدرسة" },
                    solutions: [
                        { id: 14, solution: { fa: "ابلاغ دستورالعمل‌های غذایی مدرسه برای میان‌وعده‌های سالم", en: "Communicating school food guidelines for healthy snacks", ar: "إبلاغ إرشادات الطعام المدرسية للوجبات الخفيفة الصحية" }, problemDescription: { fa: "گزینه‌های سالم محدود در مدارس دانش‌آموزان را به سمت میان‌وعده‌های ناسالم سوق می‌دهد.", en: "Limited healthy options in schools push students towards unhealthy snacks.", ar: "الخيارات الصحية المحدودة في المدارس تدفع الطلاب نحو الوجبات الخفيفة غير الصحية." }, factors: { "استراتژی‌های ارتقای سلامت": ["حمایت طلبی", "واسطه گری"], "عوامل اجتماعی موثر بر سلامت": ["سیاست", "علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["سیاست", "اجتماع(مدرس)"] } },
                        { id: 15, solution: { fa: "برگزاری جلسات منظم آموزش تغذیه", en: "Holding regular nutrition education sessions", ar: "عقد جلسات تثقيفية منتظمة حول التغذية" }, problemDescription: { fa: "افزایش دانش تغذیه‌ای، توانایی دانش‌آموزان و والدین را برای انتخاب‌های سالم بالا می‌برد.", en: "Increasing nutritional knowledge enhances the ability of students and parents to make healthy choices.", ar: "زيادة المعرفة الغذائية تعزز قدرة الطلاب وأولياء الأمور على اتخاذ خيارات صحية." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["خودکارآمدی", "انتظارارزش"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد", "خانواده", "اجتماع(مدرس)"] } },
                        { id: 16, solution: { fa: "همراه سازی والدین در نظارت بر تغذیه و آموزش تغذیه سالم در خانه", en: "Involving parents in monitoring nutrition and teaching healthy eating at home", ar: "إشراك أولياء الأمور في مراقبة التغذية وتعليم الأكل الصحي في المنزل" }, problemDescription: { fa: "مشارکت والدین، نظارت بر تغذیه دانش‌آموز را به خارج از مدرسه گسترش می‌دهد.", en: "Parental involvement extends the monitoring of student nutrition beyond the school.", ar: "مشاركة أولياء الأمور تمدد مراقبة تغذية الطلاب إلى خارج المدرسة." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی"], "سازهای تئوری شناخت اجتماعی": ["محیط", "خودکارآمدی"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["خانواده", "فرد"] } },
                        { id: 17, solution: { fa: "استفادة از ظرفیت سفیران سلامت دانش‌آموزی برای آموزش تغذیه سالم به همسالان", en: "Using student health ambassadors to teach healthy nutrition to peers", ar: "استخدام سفراء الصحة الطلاب لتعليم التغذية الصحية للأقران" }, problemDescription: { fa: "آموزش توسط همسالان به دلیل پذیرش بالاتر، اثربخشی بیشتری دارد.", en: "Peer education is more effective due to higher acceptance.", ar: "التعليم من قبل الأقران أكثر فعالية بسبب القبول الأعلى." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی"], "سازهای تئوری شناخت اجتماعی": ["خودکارآمدی", "محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)", "فرد"] } }
                    ]
                },
                {
                    problemId: 202,
                    problemName: { fa: "استانداردهای غذایی نامنظم در غذاخوری‌ها", en: "Inconsistent food standards in cafeterias", ar: "معايير غذائية غير متسقة في الكافيتريات" },
                    solutions: [{ id: 18, solution: { fa: "بازرسی‌های بهداشتی از بوفه‌های غذای مدرسه", en: "Health inspections of school food canteens", ar: "عمليات تفتيش صحية لمقاصف الطعام المدرسية" }, problemDescription: { fa: "استانداردهای غذایی نامنظم در غذاخوری‌ها بر انتخاب‌های دانش‌آموزان تأثیر می‌گذارد.", en: "Inconsistent food standards in cafeterias affect students' choices.", ar: "المعايير الغذائية غير المتسقة في الكافيتريات تؤثر على اختيارات الطلاب." }, factors: { "استراتژی‌های ارتقای سلامت": ["حمایت طلبی"], "عوامل اجتماعی موثر بر سلامت": ["سیاست", "محیط زیست"], "سازهای تئوری شناخت اجتماعی": ["محیط"], "سطوح پیشگیری": ["دو"], "تمرکز بوم شناختی": ["سیاست", "اجتماع(مدرس)"] } }]
                },
                {
                    problemId: 203,
                    problemName: { fa: "فروش غذاهای ناسالم در مدرسه", en: "Selling unhealthy foods at school", ar: "بيع الأطعمة غير الصحية في المدرسة" },
                    solutions: [
                        { id: 19, solution: { fa: "اجرای سیاست‌های مدرسه برای ممنوعیت غذاهای ناسالم", en: "Implementing school policies to ban unhealthy foods", ar: "تنفيذ سياسات مدرسية لحظر الأطعمة غير الصحية" }, problemDescription: { fa: "مدارس میان‌وعده‌های پرچرب و شیرین می‌فروشند که عادات غذایی ضعیف را ترویج می‌کنند.", en: "Schools sell high-fat and sugary snacks, which promote poor eating habits.", ar: "المدارس تبيع وجبات خفيفة غنية بالدهون والسكر، مما يشجع على عادات غذائية سيئة." }, factors: { "استراتژی‌های ارتقای سلامت": ["حمایت طلبی"], "عوامل اجتماعی موثر بر سلامت": ["سیاست", "اقتصاد"], "سازهای تئوری شناخت اجتماعی": ["محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["سیاست", "اجتماع(مدرس)"] } },
                        { id: 20, solution: { fa: "ترویج گزینه‌های میان‌وعده مغذی در غذاخوری‌ها", en: "Promoting nutritious snack options in cafeterias", ar: "الترويج لخيارات الوجبات الخفيفة المغذية في الكافيتريات" }, problemDescription: { fa: "افزایش دسترسی به گزینه‌های سالم، به طور مستقیم انتخاب‌های دانش‌آموزان را بهبود می‌بخشد.", en: "Increasing access to healthy options directly improves students' choices.", ar: "زيادة الوصول إلى الخيارات الصحية يحسن بشكل مباشر اختيارات الطلاب." }, factors: { "استراتژی‌های ارتقای سلامت": ["واسطه گری", "توانمندسازی"], "عوامل اجتماعی موثر بر سلامت": ["اقتصاد", "علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["محیط", "انتظارارزش"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)"] } },
                        { id: 21, solution: { fa: "استفاده از مشوق‌ها برای خرید مواد غذایی سالم", en: "Using incentives to purchase healthy food items", ar: "استخدام الحوافز لشراء المواد الغذائية الصحية" }, problemDescription: { fa: "مشوق‌های مالی یا غیرمالی می‌تواند دانش‌آموزان را به سمت انتخاب‌های سالم‌تر سوق دهد.", en: "Financial or non-financial incentives can steer students towards healthier choices.", ar: "الحوافز المالية أو غير المالية يمكن أن توجه الطلاب نحو خيارات صحية." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی"], "عوامل اجتماعی موثر بر سلامت": ["اقتصاد"], "سازهای تئوری شناخت اجتماعی": ["انتظارارزش", "خودتنظیمی"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)", "فرد"] } },
                        { id: 22, solution: { fa: "بازاریابی مواد غذایی مغذی با تبلیغ از طریق پوسترهای جذاب", en: "Marketing nutritious foods through attractive posters", ar: "تسويق الأطعمة المغذية من خلال الملصقات الجذابة" }, problemDescription: { fa: "استفاده از تکنیک‌های بازاریابی برای غذای سالم، جذابیت آن را در برابر گزینه‌های ناسالم افزایش می‌دهد.", en: "Using marketing techniques for healthy food increases its appeal against unhealthy options.", ar: "استخدام تقنيات التسويق للأغذية الصحية يزيد من جاذبيتها مقابل الخيارات غير الصحية." }, factors: { "استراتژی‌های ارتقای سلامت": ["واسطه گری"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["محیط", "انتظارارزش"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)"] } }
                    ]
                },
                {
                    problemId: 204,
                    problemName: { fa: "کمبود کارکنان بهداشتی", en: "Shortage of health personnel", ar: "نقص في الكوادر الصحية" },
                    solutions: [
                        { id: 23, solution: { fa: "بازدیدهای منظم کارکنان بهداشت از مدارس", en: "Regular visits by health personnel to schools", ar: "زيارات منتظمة من قبل العاملين الصحيين للمدارس" }, problemDescription: { fa: "عدم وجود کارکنان بهداشتی دسترسی به راهنمایی تغذیه در مدارس را محدود می‌کند.", en: "The absence of health personnel limits access to nutritional guidance in schools.", ar: "غياب العاملين الصحيين يحد من الوصول إلى الإرشاد الغذائي في المدارس." }, factors: { "استراتژی‌های ارتقای سلامت": ["حمایت طلبی"], "عوامل اجتماعی موثر بر سلامت": ["سیاست", "اقتصاد"], "سازهای تئوری شناخت اجتماعی": ["محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["سیاست", "جامعه", "اجتماع(مدرس)"] } },
                        { id: 24, solution: { fa: "تفویض نقش‌های آموزش سلامت در بین کارکنان مدرسه", en: "Delegating health education roles among school staff", ar: "تفويض أدوار التثقيف الصحي بين موظفي المدرسة" }, problemDescription: { fa: "آموزش معلمان و کارکنان برای ارائه مشاوره‌های اولیه تغذیه، خلاء موجود را پر می‌کند.", en: "Training teachers and staff to provide basic nutritional counseling fills the existing gap.", ar: "تدريب المعلمين والموظفين لتقديم المشورة الغذائية الأساسية يسد الفجوة القائمة." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["خودکارآمدی", "محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)"] } }
                    ]
                },
                {
                    problemId: 205,
                    problemName: { fa: "اطلاع‌رسانی تغذیه‌ای ناکافی", en: "Inadequate nutritional information", ar: "معلومات غذائية غير كافية" },
                    solutions: [
                        { id: 25, solution: { fa: "ایجاد تابلوهای اعلانات تغذیه و به‌روزرسانی‌های دوره‌ای", en: "Creating nutrition bulletin boards and periodic updates", ar: "إنشاء لوحات إعلانات للتغذية وتحديثات دورية" }, problemDescription: { fa: "بدون اطلاعیه‌های بهداشتی- تغذیه‌ای، دانش‌آموزان از یادآوری‌های روزانه تغذیه بی‌بهره هستند.", en: "Without health-nutritional notices, students miss out on daily nutrition reminders.", ar: "بدون إشعارات صحية-غذائية، يفوت الطلاب تذكيرات التغذية اليومية." }, factors: { "استراتژی‌های ارتقای سلامت": ["واسطه گری"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)"] } },
                        { id: 26, solution: { fa: "استفاده از وسایل کمک بصری و پوستر برای آگاهی از تغذیه", en: "Using visual aids and posters for nutrition awareness", ar: "استخدام الوسائل البصرية والملصقات للتوعية الغذائية" }, problemDescription: { fa: "محتوای بصری جذاب، پیام‌های تغذیه‌ای را به شکل موثرتری منتقل می‌کند.", en: "Attractive visual content conveys nutritional messages more effectively.", ar: "المحتوى البصري الجذاب ينقل الرسائل الغذائية بشكل أكثر فعالية." }, factors: { "استراتژی‌های ارتقای سلامت": ["واسطه گری"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)"] } },
                        { id: 27, solution: { fa: "ارسال نوتیفیکیشن‌های آموزشی شامل پیامک کوتاه به والدین دانش‌آموز درباره تغذیه سالم", en: "Sending educational notifications, including short text messages, to parents about healthy nutrition", ar: "إرسال إشعارات تعليمية، بما في ذلك رسائل نصية قصيرة، إلى أولياء الأمور حول التغذية الصحية" }, problemDescription: { fa: "ارتباط مستقیم و منظم با والدین، هماهنگی بین خانه و مدرسه را تقویت می‌کند.", en: "Direct and regular communication with parents strengthens coordination between home and school.", ar: "التواصل المباشر والمنتظم مع أولياء الأمور يعزز التنسيق بين المنزل والمدرسة." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی"], "عوامل اجتماعی موثر بر سلامت": ["علم وفناوری"], "سازهای تئوری شناخت اجتماعی": ["محیط", "خودکارآمدی"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["خانواده"] } }
                    ]
                }
            ]
        },
        {
            domainId: 3,
            domainName: { fa: "ترجیحات و الگوهای غذایی", en: "Dietary Preferences and Patterns", ar: "التفضيلات والأنماط الغذائية" },
            problems: [
                {
                    problemId: 301,
                    problemName: { fa: "هوس شیرینی و غذای ناسالم به دلیل طعم", en: "Craving sweets and unhealthy food due to taste", ar: "الرغبة في الحلويات والأطعمة غير الصحية بسبب الطعم" },
                    solutions: [
                        { id: 28, solution: { fa: "برگزاری جلسات آموزشی چشایی برای ترویج طعم‌های سالم", en: "Holding tasting sessions to promote healthy flavors", ar: "عقد جلسات تذوق لتعزيز النكهات الصحية" }, problemDescription: { fa: "دانش‌آموزان به دلیل ترجیح طعم، غذاهای شیرین و ناسالم را انتخاب می‌کنند.", en: "Students choose sweet and unhealthy foods due to taste preference.", ar: "يختار الطلاب الأطعمة الحلوة وغير الصحية بسبب تفضيل الطعم." }, factors: { "استراتژی‌های ارتقای سلامت": ["توانمندسازی"], "سازهای تئوری شناخت اجتماعی": ["انتظارارزش"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد", "اجتماع(مدرس)"] } },
                        { id: 29, solution: { fa: "آموزش اصلاح دستور پخت غذاهای مورد علاقه با جایگزین‌های سالم", en: "Teaching how to modify favorite recipes with healthy alternatives", ar: "تعليم كيفية تعديل الوصفات المفضلة ببدائل صحية" }, problemDescription: { fa: "ارائه نسخه‌های سالم از غذاهای محبوب، مقاومت در برابر تغییر را کاهش می‌دهد.", en: "Providing healthy versions of popular dishes reduces resistance to change.", ar: "تقديم نسخ صحية من الأطباق الشعبية يقلل من مقاومة التغيير." }, factors: { "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["فرد", "خانواده"] } }
                    ]
                },
                 {
                    problemId: 302,
                    problemName: { fa: "مصرف زیاد نوشیدنی‌های شیرین", en: "High consumption of sugary drinks", ar: "استهلاك عالٍ للمشروبات السكرية" },
                    solutions: [
                        { id: 30, solution: { fa: "نصب آب‌سردکن‌های جذاب و در دسترس در مدرسه", en: "Installing attractive and accessible water coolers at school", ar: "تركيب مبردات مياه جذابة وسهلة الوصول في المدرسة" }, problemDescription: { fa: "نوشیدنی‌های شیرین به دلیل دسترسی آسان و طعم، جایگزین آب می‌شوند.", en: "Sugary drinks replace water due to easy access and taste.", ar: "المشروبات السكرية تحل محل الماء بسبب سهولة الوصول والطعم." }, factors: { "استراتژی‌های ارتقای سلامت": ["واسطه گری"], "سازهای تئوری شناخت اجتماعی": ["محیط"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["اجتماع(مدرس)"] } },
                        { id: 31, solution: { fa: "برگزاری کمپین‌های کاهش مصرف نوشابه", en: "Organizing campaigns to reduce soda consumption", ar: "تنظيم حملات لتقليل استهلاك المشروبات الغازية" }, problemDescription: { fa: "کمپین‌های آگاهی‌بخش، اثرات منفی نوشیدنی‌های قندی را برجسته می‌کنند.", en: "Awareness campaigns highlight the negative effects of sugary drinks.", ar: "حملات التوعية تسلط الضوء على الآثار السلبية للمشروبات السكرية." }, factors: { "استراتژی‌های ارتقای سلامت": ["حمایت طلبی"], "سطوح پیشگیری": ["یک"], "تمرکز بوم شناختی": ["جامعه", "اجتماع(مدرس)"] } }
                    ]
                }
            ]
        }
    ];
    const translations: Translations = {
        fa: {
            mainTitle: "جعبه راه‌حل‌ها",
            subtitle: "پیمایش چالش‌های تغذیه‌ای نوجوانان با راه‌حل‌های مبتنی بر شواهد",
            searchPlaceholder: "جستجو در دامنه‌ها، مشکلات و راه‌حل‌ها...",
            showAll: "نمایش همه",
            domainsTitle: "دامنه‌ها",
            problemsTitle: "مشکلات",
            solutionsTitle: "راه‌حل‌ها",
            searchResultsTitle: "نتایج جستجو",
            problemAnalysisTitle: "مسئله شناسی",
            helpTitle: "راهنمای جعبه راه‌حل‌ها",
            footerText: "طراحی و توسعه: دکتر فاطمه زارعی",
            helpIntroTitle: "مقدمه",
            helpIntroText: "جعبه راه‌حل‌ها ابزاری جامع برای سیاست‌گذاران، مدیران مدارس، و متخصصان بهداشت است تا با چالش‌های تغذیه‌ای نوجوانان مقابله کنند. این پلتفرم راه‌حل‌های عملی و مبتنی بر شواهد را بر اساس مدل‌های علمی ارتقای سلامت ارائه می‌دهد.",
            helpHowToTitle: "نحوه استفاده",
            helpHowToSteps: `
                <li><strong>انتخاب دامنه:</strong> از ستون اول، یک دامنه کلی (مانند رفتار تغذیه‌ای) را انتخاب کنید.</li>
                <li><strong>مشاهده مشکلات:</strong> با انتخاب دامنه، مشکلات مرتبط در ستون دوم نمایش داده می‌شود.</li>
                <li><strong>بررسی راه‌حل‌ها:</strong> با انتخاب یک مشکل، راه‌حل‌های خاص آن در ستون سوم ظاهر می‌شود.</li>
                <li><strong>مشاهده جزئیات:</strong> روی هر راه‌حل کلیک کنید تا جزئیات کامل، تحلیل مسئله، و عوامل مرتبط با آن را در یک پنجره مودال مشاهده کنید.</li>
                <li><strong>جستجو:</strong> از نوار جستجو برای یافتن سریع موارد در کل پایگاه داده استفاده کنید.</li>
            `,
            helpScientificTitle: "شناسنامه علمی",
            helpScientificText: "این ابزار بر اساس مطالعه‌ای با عنوان «طراحی جعبه راه حل برای ارتقای رفتار تغذیه ای سالم در نوجوانان» توسعه یافته است. چارچوب‌های نظری مورد استفاده شامل مدل بوم‌شناختی، نظریه شناختی اجتماعی، و سطوح پیشگیری می‌باشد.",
            helpContactTitle: "ارتباط با ما",
            helpContactText: "برای پیشنهادات و همکاری، از طریق ایمیل زیر با ما در تماس باشید:",
            aboutTitle: "درباره ما",
            aboutContent1: "محتوای این وب اپ برگرفته از رساله دکتری خانم نسرین مهرجویان دانشجوی دکتری دانشگاه تربیت مدرس، گروه اموزش و ارتقای سلامت است که تحت نظارت علمی دکتر فاطمه زارعی ، دکتر فضل الله غفرانی پور و دکتر فضل الله احمدی تهیه و تدوین شده است.",
            aboutContent2: "طراح وتوسعه دهنده وب اپ دکتر فاطمه زارعی دانشیار گروه اموزش و ارتقای سلامت دانشگاه تربیت مدرس است."
        },
        en: {
            mainTitle: "Solution Box",
            subtitle: "Navigating Adolescent Nutritional Challenges with Evidence-Based Solutions",
            searchPlaceholder: "Search domains, problems, and solutions...",
            showAll: "Show All",
            domainsTitle: "Domains",
            problemsTitle: "Problems",
            solutionsTitle: "Solutions",
            searchResultsTitle: "Search Results",
            problemAnalysisTitle: "Problem Analysis",
            helpTitle: "Solution Box Guide",
            footerText: "Designed and Developed by: Dr. Fatemeh Zarei",
            helpIntroTitle: "Introduction",
            helpIntroText: "The Solution Box is a comprehensive tool for policymakers, school administrators, and health professionals to address adolescent nutritional challenges. This platform provides practical, evidence-based solutions based on scientific health promotion models.",
            helpHowToTitle: "How to Use",
            helpHowToSteps: `
                <li><strong>Select a Domain:</strong> Choose a general domain (e.g., nutritional behavior) from the first column.</li>
                <li><strong>View Problems:</strong> After selecting a domain, related problems will be displayed in the second column.</li>
                <li><strong>Explore Solutions:</strong> By selecting a problem, its specific solutions will appear in the third column.</li>
                <li><strong>View Details:</strong> Click on any solution to see full details, problem analysis, and related factors in a modal window.</li>
                <li><strong>Search:</strong> Use the search bar to quickly find items across the entire database.</li>
            `,
            helpScientificTitle: "Scientific Background",
            helpScientificText: "This tool was developed based on a study titled 'Designing a Solution Box for Promoting Healthy Nutritional Behavior in Adolescents.' The theoretical frameworks used include the Ecological Model, Social Cognitive Theory, and Levels of Prevention.",
            helpContactTitle: "Contact Us",
            helpContactText: "For suggestions and collaborations, please contact us via the following email:",
            aboutTitle: "About Us",
            aboutContent1: "The content of this web app is derived from the doctoral dissertation of Ms. Nasrin Mehrjouyan, a PhD student at Tarbiat Modares University, Department of Health Education and Promotion. It was prepared and compiled under the scientific supervision of Dr. Fatemeh Zarei, Dr. Fazlollah Ghofranipour, and Dr. Fazlollah Ahmadi.",
            aboutContent2: "The designer and developer of the web app is Dr. Fatemeh Zarei, Associate Professor of the Department of Health Education and Promotion at Tarbiat Modares University."
        },
        ar: {
            mainTitle: "صندوق الحلول",
            subtitle: "استكشاف تحديات التغذية لدى المراهقين بحلول قائمة على الأدلة",
            searchPlaceholder: "ابحث في المجالات والمشكلات والحلول...",
            showAll: "عرض الكل",
            domainsTitle: "المجالات",
            problemsTitle: "المشكلات",
            solutionsTitle: "الحلول",
            searchResultsTitle: "نتائج البحث",
            problemAnalysisTitle: "تحليل المشكلة",
            helpTitle: "دليل صندوق الحلول",
            footerText: "تصميم وتطوير: د. فاطمة زارعي",
            helpIntroTitle: "مقدمة",
            helpIntroText: "صندوق الحلول هو أداة شاملة لواضعي السياسات ومديري المدارس وأخصائيي الصحة لمواجهة تحديات التغذية لدى المراهقين. تقدم هذه المنصة حلولاً عملية وقائمة على الأدلة استنادًا إلى نماذج علمية لتعزيز الصحة.",
            helpHowToTitle: "كيفية الاستخدام",
            helpHowToSteps: `
                <li><strong>اختر مجالاً:</strong> اختر مجالاً عاماً (مثل السلوك الغذائي) من العمود الأول.</li>
                <li><strong>عرض المشكلات:</strong> بعد اختيار المجال، ستظهر المشكلات ذات الصلة في العمود الثاني.</li>
                <li><strong>استكشف الحلول:</strong> عند تحديد مشكلة، ستظهر حلولها المحددة في العمود الثالث.</li>
                <li><strong>عرض التفاصيل:</strong> انقر على أي حل لرؤية التفاصيل الكاملة وتحليل المشكلة والعوامل المرتبطة بها في نافذة منبثقة.</li>
                <li><strong>البحث:</strong> استخدم شريط البحث للعثور بسرعة على العناصر عبر قاعدة البيانات بأكملها.</li>
            `,
            helpScientificTitle: "الخلفية العلمية",
            helpScientificText: "تم تطوير هذه الأداة بناءً على دراسة بعنوان 'تصميم صندوق حلول لتعزيز السلوك الغذائي الصحي لدى المراهقين'. تشمل الأطر النظرية المستخدمة النموذج البيئي، ونظرية الإدراك الاجتماعي، ومستويات الوقاية.",
            helpContactTitle: "اتصل بنا",
            helpContactText: "للاقتراحات والتعاون، يرجى التواصل معنا عبر البريد الإلكتروني التالي:",
            aboutTitle: "معلومات عنا",
            aboutContent1: "محتوى هذا التطبيق مستمد من رسالة الدكتوراه للسيدة نسرين مهرجويان، طالبة دكتوراه في جامعة تربيت مدرس، قسم التثقيف الصحي وتعزيز الصحة. تم إعداده وتجميعه تحت الإشراف العلمي للدكتورة فاطمة زارعي، والدكتور فضل الله غفراني بور، والدكتور فضل الله أحمدي.",
            aboutContent2: "مصممة ومطورة التطبيق هي الدكتورة فاطمة زارعي، الأستاذة المشاركة في قسم التثقيف الصحي وتعزيز الصحة بجامعة تربيت مدرس."
        }
    };
    const factorColors: { [key: string]: string } = {
        "استراتژی‌های ارتقای سلامت": "bg-blue-100 text-blue-800",
        "عوامل اجتماعی موثر بر سلامت": "bg-green-100 text-green-800",
        "سازهای تئوری شناخت اجتماعی": "bg-yellow-100 text-yellow-800",
        "سطوح پیشگیری": "bg-purple-100 text-purple-800",
        "تمرکز بوم شناختی": "bg-pink-100 text-pink-800",
    };

    // --- DOM ELEMENTS ---
    const mainLayout = document.getElementById('main-layout')!;
    const domainsList = document.getElementById('domains-list')!;
    const problemsList = document.getElementById('problems-list')!;
    const solutionsGrid = document.getElementById('solutions-grid')!;
    const domainsTitle = document.getElementById('domains-title')!;
    const problemsTitle = document.getElementById('problems-title')!;
    const solutionsTitle = document.getElementById('solutions-title')!;
    const showAllBtn = document.getElementById('show-all-btn') as HTMLButtonElement;
    const searchInput = document.getElementById('search-input') as HTMLInputElement;
    const searchResultsPage = document.getElementById('search-results-page')!;
    const searchResultsContainer = document.getElementById('search-results-container')!;
    const searchResultsTitle = document.getElementById('search-results-title')!;
    const langSwitcher = document.getElementById('lang-switcher')!;
    const solutionModal = document.getElementById('solution-modal')!;
    const modalContentSolution = document.getElementById('modal-content-solution')!;
    const modalSolutionText = document.getElementById('modal-solution-text')!;
    const modalProblem = document.getElementById('modal-problem')!;
    const modalProblemDescription = document.getElementById('modal-problem-description')!;
    const modalFactorsContainer = document.getElementById('modal-factors-container')!;
    const helpModal = document.getElementById('help-modal')!;
    const modalContentHelp = document.getElementById('modal-content-help')!;
    const helpBtn = document.getElementById('help-btn') as HTMLButtonElement;
    const aboutModal = document.getElementById('about-modal')!;
    const modalContentAbout = document.getElementById('modal-content-about')!;
    const aboutBtn = document.getElementById('about-btn') as HTMLButtonElement;
    const closeModalBtns = document.querySelectorAll('.close-modal-btn');

    // --- STATE ---
    let activeDomainId: number | null = null;
    let activeProblemId: number | null = null;
    let currentLang: 'fa' | 'en' | 'ar' = 'fa';

    // --- RENDER FUNCTIONS ---
    function renderDomains() {
        domainsList.innerHTML = '';
        solutionBoxData.forEach(domain => {
            const li = document.createElement('li');
            li.className = `list-item ${domain.domainId === activeDomainId ? 'active' : ''}`;
            li.textContent = domain.domainName[currentLang];
            li.dataset.id = domain.domainId.toString();
            li.addEventListener('click', () => {
                activeDomainId = domain.domainId;
                activeProblemId = null;
                renderAll();
            });
            domainsList.appendChild(li);
        });
    }

    function renderProblems() {
        problemsList.innerHTML = '';
        if (activeDomainId) {
            const domain = solutionBoxData.find(d => d.domainId === activeDomainId);
            if (domain) {
                domain.problems.forEach(problem => {
                    const li = document.createElement('li');
                    li.className = `list-item ${problem.problemId === activeProblemId ? 'active' : ''}`;
                    li.textContent = problem.problemName[currentLang];
                    li.dataset.id = problem.problemId.toString();
                    li.addEventListener('click', () => {
                        activeProblemId = problem.problemId;
                        renderProblems();
                        renderSolutions();
                    });
                    problemsList.appendChild(li);
                });
            }
        }
    }

    function renderSolutions() {
        solutionsGrid.innerHTML = '';
        let solutionsToRender: Solution[] = [];

        if (activeProblemId) {
            const domain = solutionBoxData.find(d => d.domainId === activeDomainId);
            const problem = domain?.problems.find(p => p.problemId === activeProblemId);
            solutionsToRender = problem ? problem.solutions : [];
        } else if (activeDomainId) {
            const domain = solutionBoxData.find(d => d.domainId === activeDomainId);
            solutionsToRender = domain ? domain.problems.flatMap(p => p.solutions) : [];
        } else {
            solutionsToRender = solutionBoxData.flatMap(d => d.problems.flatMap(p => p.solutions));
        }

        solutionsToRender.forEach(solution => {
            const card = document.createElement('div');
            card.className = 'solution-card';
            card.innerHTML = `<h4 class="font-bold">${solution.solution[currentLang]}</h4>`;
            card.addEventListener('click', () => showSolutionModal(solution.id));
            solutionsGrid.appendChild(card);
        });
        setLanguage(currentLang, false); // Refresh titles without re-rendering everything
    }

    function renderAll() {
        renderDomains();
        renderProblems();
        renderSolutions();
    }

    // --- MODAL FUNCTIONS ---
    function showSolutionModal(solutionId: number) {
        let solution: Solution | undefined;
        let problem: Problem | undefined;

        for (const domain of solutionBoxData) {
            for (const p of domain.problems) {
                const s = p.solutions.find(sol => sol.id === solutionId);
                if (s) {
                    solution = s;
                    problem = p;
                    break;
                }
            }
            if (solution) break;
        }

        if (solution && problem) {
            modalSolutionText.textContent = solution.solution[currentLang];
            modalProblem.textContent = problem.problemName[currentLang];
            modalProblemDescription.textContent = solution.problemDescription[currentLang];
            modalFactorsContainer.innerHTML = '';

            for (const [category, factors] of Object.entries(solution.factors)) {
                const categoryDiv = document.createElement('div');
                const colorClass = factorColors[category] || "bg-gray-100 text-gray-800";
                categoryDiv.innerHTML = `<h5 class="font-bold mb-2">${category}</h5>`;
                const tagsContainer = document.createElement('div');
                tagsContainer.className = "flex flex-wrap gap-2";
                factors.forEach(factor => {
                    tagsContainer.innerHTML += `<span class="tag ${colorClass}">${factor}</span>`;
                });
                categoryDiv.appendChild(tagsContainer);
                modalFactorsContainer.appendChild(categoryDiv);
            }

            solutionModal.classList.remove('hidden');
            setTimeout(() => modalContentSolution.classList.remove('scale-95', 'opacity-0'), 10);
        }
    }
    
    function showHelpModal() {
        helpModal.classList.remove('hidden');
        setTimeout(() => modalContentHelp.classList.remove('scale-95', 'opacity-0'), 10);
    }
    
    function showAboutModal() {
        aboutModal.classList.remove('hidden');
        setTimeout(() => modalContentAbout.classList.remove('scale-95', 'opacity-0'), 10);
    }

    function hideAllModals() {
        [modalContentSolution, modalContentHelp, modalContentAbout].forEach(modalContent => {
            modalContent.classList.add('scale-95', 'opacity-0');
        });
        setTimeout(() => {
            solutionModal.classList.add('hidden');
            helpModal.classList.add('hidden');
            aboutModal.classList.add('hidden');
        }, 300);
    }

    // --- SEARCH FUNCTIONS ---
    function handleSearch(event: Event) {
        const query = (event.target as HTMLInputElement).value.toLowerCase();
        if (query.length > 2) {
            const results: { solution: Solution; problem: Problem; domain: Domain }[] = [];
            solutionBoxData.forEach(domain => {
                domain.problems.forEach(problem => {
                    problem.solutions.forEach(solution => {
                        if (solution.solution[currentLang].toLowerCase().includes(query) || 
                            problem.problemName[currentLang].toLowerCase().includes(query) ||
                            domain.domainName[currentLang].toLowerCase().includes(query)) {
                            results.push({ solution, problem, domain });
                        }
                    });
                });
            });
            renderSearchResults(results);
            mainLayout.classList.add('hidden');
            searchResultsPage.classList.remove('hidden');
        } else {
            mainLayout.classList.remove('hidden');
            searchResultsPage.classList.add('hidden');
        }
    }

    function renderSearchResults(results: { solution: Solution; problem: Problem; domain: Domain }[]) {
        searchResultsContainer.innerHTML = '';
        searchResultsTitle.textContent = `${translations[currentLang].searchResultsTitle} (${results.length})`;
        if (results.length === 0) {
            searchResultsContainer.innerHTML = `<p class="text-gray-500">No results found.</p>`;
            return;
        }
        results.forEach(({ solution, problem, domain }) => {
            const resultCard = document.createElement('div');
            resultCard.className = 'p-4 border rounded-lg hover:bg-gray-50 cursor-pointer';
            resultCard.innerHTML = `
                <h3 class="font-bold text-lg text-indigo-700">${solution.solution[currentLang]}</h3>
                <p class="text-gray-700">${problem.problemName[currentLang]}</p>
                <p class="text-sm text-gray-500 mt-1">${domain.domainName[currentLang]}</p>
            `;
            resultCard.addEventListener('click', () => showSolutionModal(solution.id));
            searchResultsContainer.appendChild(resultCard);
        });
    }

    // --- TRANSLATION FUNCTION ---
    function setLanguage(lang: 'fa' | 'en' | 'ar', doRenderAll: boolean = true) {
        currentLang = lang;
        const direction = lang === 'fa' || lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        document.documentElement.dir = direction;

        document.querySelectorAll('[data-translate-key]').forEach(el => {
            const key = el.getAttribute('data-translate-key')!;
            const translation = translations[lang][key];
            if(typeof translation === 'string') {
                el.innerHTML = translation;
            }
        });
        
        document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
            const key = el.getAttribute('data-translate-placeholder')!;
            (el as HTMLInputElement).placeholder = translations[lang][key] as string;
        });

        domainsTitle.textContent = `${translations[lang].domainsTitle} (${solutionBoxData.length})`;
        const problemCount = activeDomainId ? solutionBoxData.find(d=>d.domainId === activeDomainId)?.problems.length || 0 : solutionBoxData.reduce((acc, d) => acc + d.problems.length, 0);
        problemsTitle.textContent = `${translations[lang].problemsTitle} (${problemCount})`;
        const solutionCount = solutionsGrid.children.length;
        solutionsTitle.textContent = `${translations[lang].solutionsTitle} (${solutionCount})`;

        langSwitcher.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        if (doRenderAll) {
            renderAll();
        }
    }

    // --- INITIALIZATION ---
    function init() {
        showAllBtn.addEventListener('click', () => {
            activeDomainId = null;
            activeProblemId = null;
            renderAll();
        });

        searchInput.addEventListener('input', handleSearch);

        langSwitcher.addEventListener('click', (e) => {
            const target = e.target as HTMLElement;
            if (target.matches('.lang-btn')) {
                const lang = target.getAttribute('data-lang') as 'fa' | 'en' | 'ar' | null;
                if (lang) setLanguage(lang);
            }
        });

        helpBtn.addEventListener('click', showHelpModal);
        aboutBtn.addEventListener('click', showAboutModal);

        closeModalBtns.forEach(btn => btn.addEventListener('click', hideAllModals));
        [solutionModal, helpModal, aboutModal].forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) hideAllModals();
            });
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') hideAllModals();
        });

        setLanguage('fa');
    }

    init();
});