/* ==========================================================================
   GrammarSimulator Studio v3.6.0 — Visual Writing Layout & Structure Studio
   18 Complete Formats with Visual Annotated Boxes, Rules (EN + हिंदी),
   Marks Breakdown, Exam Traps, Ready Samples, Copy, Live-Editor Bridge & Print
   ========================================================================== */
(function (global) {
  'use strict';

  const BLUEPRINTS = [
    {
      id: 'formal-letter', cat: 'Letters & Emails', icon: '✉️', boxStyle: 'letter',
      titleEn: 'Formal Letter (Block Format)', titleHi: 'औपचारिक पत्र (संपादक / प्रधानाचार्य / शिकायत / बैंक)',
      marks: 'Board: 5–8 Marks · SSC Tier-2',
      layout: [
        ['1. Sender\'s Address', 'भेजने वाले का पता (बाईं ओर ऊपर, 2–3 लाइन, बिना कॉमा)', 'left'],
        ['2. Date', 'तारीख़ (पूरा लिखें: 2 January 2027 — 02/01/27 नहीं!)', 'left'],
        ['3. Receiver\'s Designation & Address', 'प्राप्तकर्ता का पद व पता (The Editor / The Principal / Manager)', 'left'],
        ['4. Subject', 'विषय — एक छोटी स्पष्ट पंक्ति (अधिकतम 6–8 शब्द)', 'left'],
        ['5. Salutation', 'Dear Sir / Madam, या Respected Sir/Madam,', 'left'],
        ['6. Body (3 Paragraphs)', 'P1: परिचय व उद्देश्य · P2: समस्या/विवरण व कारण · P3: विनम्र अनुरोध/सुझाव', 'left'],
        ['7. Complimentary Close', 'नाम अज्ञात → Yours faithfully · नाम ज्ञात → Yours sincerely', 'left'],
        ['8. Signature & Name', 'हस्ताक्षर, पूरा नाम व पद / कक्षा (Encl.: यदि दस्तावेज़ संलग्न हो)', 'left']
      ],
      trapsHi: [
        'Block Format में सब कुछ बाईं ओर (left-aligned) सीधा रखें — तिरछा न लिखें।',
        '"Dear Sir/Madam" के साथ हमेशा "Yours faithfully" और नाम लिखा हो ("Dear Mr. Rao") तो "Yours sincerely"।',
        '"Yours" में कभी apostrophe (*Your\'s) मत लगाएँ!'
      ],
      sample: `24, Shanti Nagar
Jaipur, Rajasthan – 302006

2 January 2027

The Editor
The National Daily
New Delhi – 110001

Subject: Need for Better Street Lighting in Shanti Nagar

Dear Sir/Madam,

Through the columns of your esteemed newspaper, I wish to draw the attention of the local authorities toward the poor condition of street lights in Shanti Nagar.

For the past three weeks, nearly ten street poles near the main crossing have remained non-functional. As a result, evening commuters, elderly residents, and students returning from coaching classes face serious safety risks after sunset.

I kindly request the concerned municipal department to inspect the area and repair the lights at the earliest.

Yours faithfully,
Aarav Sharma
(A Concerned Resident)`
    },
    {
      id: 'informal-letter', cat: 'Letters & Emails', icon: '💌', boxStyle: 'letter',
      titleEn: 'Informal Letter (Friend / Family)', titleHi: 'अनौपचारिक पत्र (मित्र / माता-पिता / रिश्तेदार)',
      marks: 'Board: 5–6 Marks',
      layout: [
        ['1. Sender\'s Address', 'अपना पता (बाईं ओर, 2–3 पंक्तियाँ)', 'left'],
        ['2. Date', '2 January 2027', 'left'],
        ['3. Salutation', 'Dear Riya, / My dear Father,', 'left'],
        ['4. Opening Line', 'कुशल-क्षेम पूछें ("I hope this letter finds you in good health.")', 'left'],
        ['5. Main Body', 'गर्मजोशी से मुख्य बात, अनुभव, सलाह या निमंत्रण (2 छोटे पैराग्राफ़)', 'left'],
        ['6. Closing Line', 'परिवार को नमस्ते / जवाब की प्रतीक्षा ("Convey my regards to Uncle and Aunt.")', 'left'],
        ['7. Sign-off & First Name', 'Yours affectionately / With love / Your loving friend + केवल पहला नाम', 'left']
      ],
      trapsHi: [
        'अनौपचारिक पत्र में Subject और Receiver का पता नहीं लिखा जाता।',
        'आत्मीय व सरल बोलचाल अंग्रेज़ी का प्रयोग करें; अंत में केवल पहला नाम काफ़ी है।'
      ],
      sample: `12, Green Park Colony
Bhopal – 462016

2 January 2027

Dear Kabir,

I hope this letter finds you and your family in great health and happiness. I am writing to share my excitement about winning the inter-school English quiz yesterday.

For the past two months, I practiced daily using flashcards and short mock tests. My confidence improved steadily, and our team stayed calm even during the final rapid-fire round. I truly missed cheering with you after the prize ceremony!

Please convey my warm regards to Uncle and Aunt. Write back soon and tell me about your exam preparation.

With love,
Rohan`
    },
    {
      id: 'leave-application', cat: 'Letters & Emails', icon: '📝', boxStyle: 'letter',
      titleEn: 'Leave / Sick / Fee Application', titleHi: 'अवकाश / बीमारी / शुल्क-माफ़ी आवेदन पत्र',
      marks: 'School / Office Essential',
      layout: [
        ['1. To + Designation', 'To / The Principal (या HR Manager) / स्कूल/ऑफ़िस का नाम व शहर', 'left'],
        ['2. Date', '2 January 2027', 'left'],
        ['3. Subject', 'Application for Two Days\' Sick Leave (स्पष्ट व छोटा)', 'left'],
        ['4. Salutation', 'Respected Sir / Madam,', 'left'],
        ['5. Reason & Dates', 'कारण + कुल दिन + ठीक तारीख़ से तारीख़ तक', 'left'],
        ['6. Assurance & Request', 'छूटा काम पूरा करने का भरोसा + अवकाश स्वीकृति का अनुरोध', 'left'],
        ['7. Closing & Details', 'Thanking you / Yours obediently (स्कूल) या Yours sincerely (ऑफ़िस) + Name, Class/Emp ID', 'left']
      ],
      trapsHi: [
        'स्कूल आवेदन में "Yours obediently" और ऑफ़िस आवेदन में "Yours sincerely / faithfully" लिखें।',
        'हमेशा सही अवधि ("from 3 January to 4 January 2027") स्पष्ट बताएँ।'
      ],
      sample: `To
The Principal
Model Public Senior Secondary School
Lucknow

2 January 2027

Subject: Application for Two Days' Sick Leave

Respected Sir/Madam,

I respectfully submit that I am a student of Class 10-B in your school. I have been suffering from mild fever since last night, and the doctor has advised me to take complete rest for two days.

Kindly grant me leave from 3 January 2027 to 4 January 2027. I assure you that I will complete all missed classwork promptly upon returning to school.

Thanking you.

Yours obediently,
Ananya Gupta
Class: 10-B | Roll No.: 14`
    },
    {
      id: 'resume-cv', cat: 'Career & Office', icon: '💼', boxStyle: 'resume',
      titleEn: 'Resume / CV (Fresher & Experienced)', titleHi: 'रिज़्यूमे / CV / बायो-डेटा (नौकरी के लिए मानक ढाँचा)',
      marks: 'Class 12 Job Application · Corporate Standard',
      layout: [
        ['1. Header Block (Centered/Left)', 'पूरा नाम (Bold बड़ा) · Phone · Professional Email · City · LinkedIn/Portfolio', 'center'],
        ['2. Career Objective / Summary', '2–3 लाइन: आप कौन हैं, प्रमुख कौशल और पद के लिए क्या योगदान देंगे', 'left'],
        ['3. Education (Reverse Order)', 'नवीनतम डिग्री सबसे ऊपर — Degree | Institute | Year | Score %/CGPA', 'left'],
        ['4. Key Skills & Tools', 'Technical + Soft Skills बुलेट पॉइंट्स में (Communication, Excel, Python आदि)', 'left'],
        ['5. Experience / Internships / Projects', 'Action Verb से शुरू: Built / Led / Managed / Improved + मापने योग्य परिणाम', 'left'],
        ['6. Achievements / Certifications', 'अवॉर्ड, ऑनलाइन कोर्स, भाषाएँ (Hindi, English)', 'left'],
        ['7. Declaration (Optional for India)', 'I hereby declare that the above information is true... + Date / Place / Name', 'left']
      ],
      trapsHi: [
        'Fresher के लिए Resume हमेशा 1 पेज का रखें और CV में विस्तृत शोध/अकादमिक अनुभव (2+ पेज) होता है।',
        'Biodata सामान्यतः सरकारी/व्यक्तिगत (DOB, Father\'s Name, Marital Status) उपयोग में आता है; आधुनिक नौकरी के लिए Resume भेजें।',
        'रंगीन फ़ैंसी ग्राफ़िक्स से बचें — ATS-Friendly साफ़ बुलेट पॉइंट्स चुनें!'
      ],
      sample: `RAHUL MEHTA
Jaipur, India  |  +91-98XXXXXX10  |  rahul.mehta@email.com

PROFESSIONAL SUMMARY
Detail-oriented graduate with strong bilingual communication (English & Hindi), data documentation, and customer-support skills. Seeking an executive role to deliver clear, reliable outcomes.

EDUCATION
• B.Com (Honours) — University of Rajasthan (2025) — 74%
• Senior Secondary (Class 12) — CBSE Board (2022) — 86%

CORE SKILLS
• Written & Spoken English · Hindi-English Drafting
• MS Excel, Word, Google Workspace & Email Etiquette
• Time Management, Reporting & Team Coordination

PROJECTS / INTERNSHIP
• Office Operations Intern — Sunrise Traders (Summer 2024)
  - Organized 350+ digital invoices and reduced filing errors by 30%.
  - Prepared weekly bilingual summary emails for senior management.

CERTIFICATIONS & LANGUAGES
• Certificate in Business Communication (2025)
• Languages: English (Fluent), Hindi (Native)

DECLARATION
I hereby declare that the details furnished above are true and accurate.
Place: Jaipur  |  Date: 2 January 2027  |  Rahul Mehta`
    },
    {
      id: 'formal-email', cat: 'Letters & Emails', icon: '📧', boxStyle: 'email',
      titleEn: 'Formal & Office Email', titleHi: 'औपचारिक व प्रोफ़ेशनल ईमेल (To · CC · BCC · Subject)',
      marks: 'Class 10–12 · Corporate Essential',
      layout: [
        ['To / CC / BCC', 'To: मुख्य प्राप्तकर्ता · CC: सूचना के लिए · BCC: गुप्त कॉपी', 'left'],
        ['Subject Line (5–8 words)', 'Action + Topic (जैसे: "Leave Request – 4–5 Jan – Aarav")', 'left'],
        ['Greeting', 'Dear Ms. Rao, / Dear Team, / Hello Sir,', 'left'],
        ['Body (Short & Scannable)', 'पहली लाइन में उद्देश्य · बीच में बुलेट्स · अंत में स्पष्ट Call-to-Action', 'left'],
        ['Attachment Mention', 'यदि फ़ाइल जुड़ी है तो "Please find attached..." जरूर लिखें', 'left'],
        ['Professional Sign-off', 'Best regards, / Warm regards, / Sincerely, + Name, Role & Phone', 'left']
      ],
      trapsHi: [
        'ईमेल का पूरा संदेश Subject लाइन में न लिखें और बिना Subject के ईमेल कभी न भेजें।',
        'SMS भाषा (*u, *plz, *thx, *asap) और बिना मतलब के ALL CAPS से बचें।'
      ],
      sample: `To: hr@examplecompany.com
CC: manager@examplecompany.com
Subject: Application for Junior Coordinator Role – Priya Nair

Dear Ms. Nair,

I am writing to express my interest in the Junior Coordinator position advertised on 30 December 2026.

With strong written communication, spreadsheet tracking, and event-scheduling experience from my college placement cell, I am confident I can contribute effectively to your team.

Please find my updated resume attached for your review. I would welcome the opportunity to speak with you at your convenience.

Best regards,
Priya Nair
+91-98XXXXXX22`
    },
    {
      id: 'notice', cat: 'School & Board', icon: '📢', boxStyle: 'boxed',
      titleEn: 'Notice Writing (Box Format)', titleHi: 'सूचना लेखन (हमेशा चारों ओर बॉक्स! 50-शब्द नियम)',
      marks: 'CBSE/State Board: 4–5 Marks (50 words max)',
      layout: [
        ['Outer Rectangular Box', 'पूरा Notice पेंसिल/पेन से एक साफ़ आयताकार बॉक्स के अंदर होना अनिवार्य है!', 'center'],
        ['1. Issuing Organization', 'केंद्र में CAPITAL में: MODEL PUBLIC SCHOOL, DELHI', 'center'],
        ['2. NOTICE', 'बीच में बड़ा व बोल्ड: NOTICE', 'center'],
        ['3. Date (Left)', 'बाईं ओर: 2 January 2027', 'left'],
        ['4. Catchy Heading (Center)', 'विषय शीर्षक: INTER-HOUSE DEBATE COMPETITION', 'center'],
        ['5. Body (WHO · WHAT · WHEN · WHERE · CONTACT)', 'तीसरे पुरुष (Third Person: students / all are informed) में ~45–50 शब्द', 'left'],
        ['6. Signatory (Left Bottom)', 'हस्ताक्षर + पूरा नाम + पद (जैसे: Secretary, Cultural Club)', 'left']
      ],
      trapsHi: [
        'Notice में कभी "I / My / You" का प्रयोग न करें — हमेशा "All students are informed..." लिखें।',
        'बॉक्स न बनाने पर बोर्ड परीक्षा में सीधे अंक कटते हैं; शब्द सीमा 50 शब्द से ज़्यादा न रखें।'
      ],
      sample: `+----------------------------------------------------+
|          ST. XAVIER SENIOR SCHOOL, PUNE            |
|                      NOTICE                        |
|                                                    |
| 2 January 2027                                     |
|          ANNUAL SCIENCE EXHIBITION 2027            |
|                                                    |
| All students from Classes 6 to 12 are hereby       |
| informed that the Annual Science Exhibition will   |
| be held on 20 January 2027 from 9:00 AM to         |
| 2:00 PM in the School Auditorium. Interested       |
| participants must submit their project titles to   |
| their Science teacher by 10 January 2027.          |
|                                                    |
| Riya Deshmukh                                      |
| Secretary, Science Club                            |
+----------------------------------------------------+`
    },
    {
      id: 'speech', cat: 'Articles & Speeches', icon: '🎤', boxStyle: 'article',
      titleEn: 'Speech Writing', titleHi: 'भाषण लेखन (अभिवादन → रोचक शुरुआत → मुख्य बिंदु → धन्यवाद)',
      marks: 'Board: 5–10 Marks (150–200 words)',
      layout: [
        ['1. Title / Topic', 'विषय की संक्षिप्त हेडिंग', 'center'],
        ['2. Greeting & Salutation', 'Respected Principal, teachers, and my dear friends...', 'left'],
        ['3. Self-Intro + Opening Hook', 'अपना परिचय + 1 प्रश्न, उद्धरण या चौंकाने वाला तथ्य', 'left'],
        ['4. Main Body (2–3 Points)', 'Firstly... Secondly... Real example... असर/नुक़सान/फ़ायदा', 'left'],
        ['5. Call to Action', 'श्रोताओं को स्पष्ट संदेश/अपील ("Let us start today by...")', 'left'],
        ['6. Thank You Close', 'Thank you and have a wonderful day ahead!', 'center']
      ],
      trapsHi: [
        'भाषण बोलने वाली शैली (1st/2nd person: I, we, you) में लिखें — यह निबंध से ज़्यादा जीवंत होता है।',
        'शुरुआत में सीधे "Topic is..." बोलने के बजाय एक प्रश्न या Quote से श्रोताओं को जोड़ें।'
      ],
      sample: `Title: The Power of Small Daily Habits

Respected Principal, worthy teachers, and my dear friends, a very good morning to all of you! Today, I, Aryan Joshi, stand before you to speak on a simple secret behind lasting success: small daily habits.

Have you ever wondered why reading ten minutes a day beats cramming ten hours before an exam? Big goals feel scary, yet small daily steps build unstoppable momentum. Whether we are learning English vocabulary, exercising, or staying organized, tiny consistent actions quietly reshape our future.

Let us stop waiting for the "perfect Monday." Choose one positive habit today and protect it for thirty days. Thank you for listening patiently—have a bright and productive day!`
    },
    {
      id: 'article', cat: 'Articles & Speeches', icon: '📰', boxStyle: 'article',
      titleEn: 'Article Writing (Magazine / Newspaper)', titleHi: 'लेख लेखन (शीर्षक + लेखक नाम + परिचय + विश्लेषण + समाधान)',
      marks: 'Board: 5–10 Marks (150–200 words)',
      layout: [
        ['1. Catchy Title (Center)', 'आकर्षक छोटा शीर्षक (जैसे: "Digital Wellness for Students")', 'center'],
        ['2. Byline (Right/Center)', 'By: आपका नाम (Class/Role)', 'center'],
        ['3. Para 1: Hook & Topic Intro', 'विषय का परिचय, महत्व और वर्तमान स्थिति', 'left'],
        ['4. Para 2: Causes / Effects / Pros-Cons', 'कारण, आँकड़े, उदाहरण, सकारात्मक/नकारात्मक पहलू', 'left'],
        ['5. Para 3: Solutions & Strong Conclusion', 'व्यावहारिक सुझाव व सकारात्मक निष्कर्ष', 'left']
      ],
      trapsHi: [
        'Article में Byline (By: Name) लिखना न भूलें — यह बोर्ड परीक्षा का अनिवार्य भाग है।',
        'Article सामान्यतः 3rd Person ("People / Students / Society") में तटस्थ व तथ्यात्मक होता है।'
      ],
      sample: `Digital Balance: Using Phones Smarter, Not Longer
By: Meera Kulkarni

Smartphones have transformed modern learning, putting libraries, dictionaries, and global news right inside every student's pocket. Yet, uncontrolled screen time is quietly weakening concentration and sleep quality across all age groups.

Excessive scrolling fragments attention, encourages late-night fatigue, and reduces face-to-face family conversation. However, technology itself is not the enemy—mindless use is.

A balanced routine solves the problem effectively. Students can set fixed study hours with notifications turned off, follow the 20-20-20 eye-care rule, and keep bedrooms screen-free before sleep. When used intentionally, smartphones become powerful tools for growth rather than sources of distraction.`
    },
    {
      id: 'report', cat: 'Articles & Speeches', icon: '🗞️', boxStyle: 'article',
      titleEn: 'Report Writing (School Event / Newspaper)', titleHi: 'रिपोर्ट लेखन (हमेशा Past Tense में तथ्यात्मक विवरण)',
      marks: 'Board: 5–10 Marks (120–150 words)',
      layout: [
        ['1. Headline + Byline', 'शीर्षक + By: Name, Designation (Newspaper: City, Date:)', 'center'],
        ['2. Lead Paragraph (5W1H)', 'What happened? Who? When? Where? Why? How? (पहले ही पैराग्राफ़ में!)', 'left'],
        ['3. Sequence of Events', 'मुख्य अतिथि, कार्यक्रम क्रम, सहभागिता, मुख्य आकर्षण (Past Tense!)', 'left'],
        ['4. Closing Outcome', 'पुरस्कार वितरण, धन्यवाद ज्ञापन, जनता/छात्रों की प्रतिक्रिया', 'left']
      ],
      trapsHi: [
        'Report हमेशा **Past Tense** (was held, inaugurated, distributed, appreciated) में लिखें।',
        'व्यक्तिगत भावनाएँ या काल्पनिक राय न जोड़ें — केवल तथ्य लिखें।'
      ],
      sample: `Tree Plantation Drive Held at City High School
By: Kavita Rao, Student Reporter

Nagpur, 2 January 2027: City High School organized an inspiring Tree Plantation Drive yesterday morning on its campus grounds to promote environmental awareness.

The event was inaugurated at 8:30 AM by the Principal and guest botanist Dr. S. Patel. Over 250 students from Classes 8 to 12 actively participated and planted nearly 180 native saplings, including neem, peepal, and gulmohar. Each class pledged to water and care for its assigned plants throughout the year.

The drive concluded with a short pledge ceremony and warm appreciation from local residents.`
    },
    {
      id: 'debate', cat: 'Articles & Speeches', icon: '⚖️', boxStyle: 'article',
      titleEn: 'Debate Writing (For / Against Motion)', titleHi: 'वाद-विवाद लेखन (पक्ष या विपक्ष स्पष्ट चुनकर तर्क दें)',
      marks: 'Board: 5–10 Marks',
      layout: [
        ['1. Stand Clearly Stated', 'I stand FOR the motion / I strongly speak AGAINST the motion...', 'left'],
        ['2. Salutation', 'Honourable Chairperson, respected judges, worthy opponents, and friends...', 'left'],
        ['3. Strong Arguments (2–3)', 'तर्क + तथ्य/उदाहरण ("Firstly...", "Evidence clearly shows...")', 'left'],
        ['4. Rebuttal (विरोधी तर्क का खंडन)', '"My worthy opponent claimed..., however..."', 'left'],
        ['5. Memorable Conclusion', 'एक दमदार समापन पंक्ति + Thank you!', 'center']
      ],
      trapsHi: [
        'Debate में बीच में "both sides are good" लिखकर भ्रम पैदा न करें — शुरू से अंत तक एक ही पक्ष मजबूती से रखें।'
      ],
      sample: `Topic: Should Online Learning Replace Classroom Teaching? (AGAINST)

Honourable Chairperson, respected judges, and friends, I strongly speak AGAINST the motion that online learning should replace classrooms.

Undoubtedly, online resources offer flexibility, yet education is far more than watching recorded screens. Classrooms build teamwork, discipline, empathy, and real-time human mentorship that no screen can replicate. Furthermore, millions of students still face unstable internet and distractions at home.

Therefore, technology should support teachers, never replace them. I rest my case. Thank you!`
    },
    {
      id: 'essay', cat: 'Articles & Speeches', icon: '📖', boxStyle: 'article',
      titleEn: 'Essay Writing (5-Step Structure)', titleHi: 'निबंध लेखन (भूमिका → मुख्य भाग P1/P2/P3 → निष्कर्ष)',
      marks: 'Board / SSC / UPSC Descriptive',
      layout: [
        ['1. Title', 'स्पष्ट और संतुलित शीर्षक', 'center'],
        ['2. Introduction (10–15%)', 'Hook / उद्धरण + विषय पृष्ठभूमि + Thesis Statement (मुख्य विचार)', 'left'],
        ['3. Body P1–P3 (70%)', 'हर पैराग्राफ़ = 1 मुख्य बिंदु + उदाहरण + विश्लेषण (Connectors: Moreover, However)', 'left'],
        ['4. Conclusion (15%)', 'मुख्य बात का नया सार + भविष्य की दिशा (कोई बिल्कुल नया तर्क न जोड़ें)', 'left']
      ],
      trapsHi: [
        'निष्कर्ष में नया उदाहरण या नया विषय मत खोलो — सिर्फ़ दिए गए तर्कों का प्रभावशाली सार दो।'
      ],
      sample: `The Value of Patience in Learning

"Genius is eternal patience." True mastery in any field—whether English grammar, science, or music—grows quietly through steady daily effort rather than overnight shortcuts.

Firstly, patience allows deep understanding. Learners who take time to examine why a rule works retain it far longer than those who memorize blindly before exams. Secondly, patience builds resilience after mistakes. Every wrong quiz answer becomes feedback rather than defeat.

In conclusion, patience turns slow, sincere practice into permanent skill and quiet confidence.`
    },
    {
      id: 'diary', cat: 'Creative & Short', icon: '📔', boxStyle: 'boxed',
      titleEn: 'Diary Entry', titleHi: 'डायरी लेखन (तारीख़, दिन, समय + Dear Diary + सच्ची भावना)',
      marks: 'Board: 5 Marks',
      layout: [
        ['1. Date & Day (Top Left)', '2 January 2027, Saturday', 'left'],
        ['2. Time (Below Date)', '9:30 PM', 'left'],
        ['3. Salutation', 'Dear Diary,', 'left'],
        ['4. First-Person Past Feelings', 'I / Me / My में आज की घटना, ख़ुशी/चिंता व सीख', 'left'],
        ['5. Sign-off', 'Good night + केवल पहला नाम', 'left']
      ],
      trapsHi: [
        'Diary बहुत निजी होती है — इसमें औपचारिक शब्द (*Yours faithfully) या Address बिल्कुल नहीं लगते।'
      ],
      sample: `2 January 2027, Saturday
9:30 PM

Dear Diary,

Today was a truly memorable day! For the first time, I spoke fluently in front of my entire class without losing confidence. My hands shook slightly at the beginning, but remembering my daily practice calmed my mind.

My teacher smiled and praised my clear pronunciation. Tonight I feel deeply grateful and motivated to keep practicing ten minutes every single day.

Good night!
Neha`
    },
    {
      id: 'message', cat: 'Creative & Short', icon: '💬', boxStyle: 'boxed',
      titleEn: 'Message Writing (Short Box)', titleHi: 'संदेश लेखन (छोटा बॉक्स · अधिकतम 50 शब्द · केवल ज़रूरी बात)',
      marks: 'School Board: 4 Marks (50 words)',
      layout: [
        ['Outer Box + MESSAGE', 'बॉक्स के शीर्ष केंद्र में बड़ा: MESSAGE', 'center'],
        ['Date (Left) & Time (Right)', '2 January 2027          4:15 PM', 'left'],
        ['Salutation', 'Dear Mom, / Dear Aman,', 'left'],
        ['Crisp Info (WHO called + WHAT + WHEN)', 'केवल असली जानकारी — 35–45 शब्द, Indirect Speech', 'left'],
        ['Sender\'s First Name', 'लिखने वाले का केवल पहला नाम', 'left']
      ],
      trapsHi: [
        'Message हमेशा बॉक्स में लिखें और "Please call him back" जैसी साफ़ कार्रवाई जोड़ें।'
      ],
      sample: `+-------------------------------------------+
|                 MESSAGE                   |
| 2 January 2027                  4:15 PM   |
|                                           |
| Dear Mom,                                 |
| Aunt Meera called while you were at the   |
| market. She informed that tonight's family|
| dinner has been shifted to 8:30 PM instead|
| of 7:30 PM. Please call her back once you |
| return home.                              |
|                                           |
| Rohan                                     |
+-------------------------------------------+`
    },
    {
      id: 'invitation', cat: 'Creative & Short', icon: '🎀', boxStyle: 'boxed',
      titleEn: 'Invitation Card & Reply', titleHi: 'निमंत्रण पत्र (Formal Card) और स्वीकृति / अस्वीकृति उत्तर',
      marks: 'Class 12 Board: 4 Marks (50 words)',
      layout: [
        ['Formal Card (Centered Box)', 'Host Name · cordially invite(s) · Occasion · Date/Time · Venue · RSVP (Contact)', 'center'],
        ['Formal Reply (Third Person)', 'Mr. & Mrs. X thank Mr. Y for the kind invitation and gladly accept / regret inability...', 'left'],
        ['Informal Invitation/Reply', 'सामान्य मित्र-पत्र शैली (1st/2nd Person: "Come join us!")', 'left']
      ],
      trapsHi: [
        'Formal Card में सब कुछ Center-aligned और Third Person में लिखें; नीचे "R.S.V.P." लिखना न भूलें।'
      ],
      sample: `+------------------------------------------------+
|       Mrs. & Mr. Sharma cordially invite       |
|       you to celebrate the 10th Birthday       |
|               of their daughter                |
|                     ANANYA                     |
|                                                |
|    Date: 10 January 2027  |  Time: 6:00 PM     |
|    Venue: Lotus Garden Hall, Civil Lines       |
|                                                |
|  R.S.V.P.: +91-98XXXXXX11 (Best Wishes Only)   |
+------------------------------------------------+`
    },
    {
      id: 'poster-ad', cat: 'Creative & Short', icon: '🪧', boxStyle: 'boxed',
      titleEn: 'Poster & Classified Advertisement', titleHi: 'पोस्टर डिज़ाइन और वर्गीकृत विज्ञापन (Situation Vacant / Lost & Found)',
      marks: 'Board: 3–5 Marks (50 words)',
      layout: [
        ['Poster (Visual Box)', 'आकर्षक नारा (Slogan) · मुख्य संदेश/तिथि/स्थान · सरल ड्रॉइंग चिह्न · Issued By', 'center'],
        ['Classified Ad (Box)', 'CAPITAL हेडिंग: SITUATION VACANT / FOR SALE / LOST & FOUND + संक्षिप्त कीवर्ड्स + Contact', 'left']
      ],
      trapsHi: [
        'Classified Ad में पूरे लंबे वाक्य नहीं — छोटे टेलीग्राफ़िक वाक्यांश ("Wanted female receptionist, fluent English...") लिखें।'
      ],
      sample: `+------------------------------------------------+
|                SITUATION VACANT                |
| Wanted a young, dynamic English-Hindi Trainer  |
| for a reputed coaching institute in Indore.    |
| Qualification: Graduate, 1+ year experience,   |
| fluent spoken English & computer basics.       |
| Attractive salary. Walk-in or email CV by      |
| 10 January 2027 to careers@academy.in | Ph:    |
| 0731-XXXXXXX.                                  |
+------------------------------------------------+`
    },
    {
      id: 'story', cat: 'Creative & Short', icon: '📚', boxStyle: 'article',
      titleEn: 'Story Writing (Plot Arc)', titleHi: 'कहानी लेखन (शीर्षक → पात्र व शुरुआत → समस्या → समाधान → शिक्षा)',
      marks: 'Board: 5–10 Marks',
      layout: [
        ['1. Catchy Title', 'दिलचस्प छोटा शीर्षक (जैसे: "The Lost Coin")', 'center'],
        ['2. Beginning (Characters + Setting)', 'कौन, कहाँ और कब (Past Tense)', 'left'],
        ['3. Conflict / Turning Point', 'मुसीबत या रोचक मोड़', 'left'],
        ['4. Resolution + Moral', 'समस्या का समाधान + 1-लाइन सीख ("Moral: Honesty always wins.")', 'left']
      ],
      trapsHi: [
        'पूरी कहानी एक ही **Past Tense** में रखें और अंत में छोटा स्पष्ट **Moral** लिखना न भूलें।'
      ],
      sample: `Title: The Honest Book-Seller

One rainy evening, Rohan rushed to buy a grammar workbook before his train left. In his hurry, he handed over two extra hundred-rupee notes and walked away without noticing.

Ten minutes later, as he waited on the platform, he heard a voice calling behind him. The old book-seller had walked through the rain just to return the extra money. Deeply touched, Rohan thanked him warmly and promised to practice the same honesty every day.

Moral: True honesty shines brightest when nobody is watching.`
    },
    {
      id: 'precis-summary', cat: 'Career & Office', icon: '✂️', boxStyle: 'article',
      titleEn: 'Précis / Summary Writing (1/3 Rule)', titleHi: 'सार / संक्षेपण लेखन (मूल शब्दों का केवल एक-तिहाई हिस्सा)',
      marks: 'SSC / Banking / UPSC Descriptive',
      layout: [
        ['1. Read Twice & Pick Core Idea', 'उदाहरण, दोहराव और मुहावरे हटा दें', 'left'],
        ['2. Add a Crisp Title', 'मूल भाव बताने वाला 3–6 शब्द का शीर्षक', 'center'],
        ['3. One-Third Length (33%)', '150 शब्दों के अनुच्छेद का ~50 शब्दों में सार (अपने शब्दों में!)', 'left'],
        ['4. Mention Word Count', 'अंत में लिखें: (Words: 48)', 'left']
      ],
      trapsHi: [
        'मूल गद्यांश से सीधी लाइनें न उतारें और अपनी तरफ़ से कोई नई राय न जोड़ें।'
      ],
      sample: `Title: Value of Consistent Reading

Summary:
Regular daily reading builds vocabulary, sharpens focus, and strengthens writing clarity naturally. Unlike last-minute memorization, even fifteen quiet minutes each day create lasting comprehension and confident expression across exams and careers. (Words: 32)`
    },
    {
      id: 'memo-circular', cat: 'Career & Office', icon: '🏢', boxStyle: 'boxed',
      titleEn: 'Office Memo, Circular & Press Release', titleHi: 'कार्यालय मेमो, परिपत्र (Circular) और प्रेस विज्ञप्ति',
      marks: 'Corporate & Govt. Office Standard',
      layout: [
        ['Header: MEMORANDUM / CIRCULAR', 'TO · FROM · DATE · REF. NO. · SUBJECT', 'left'],
        ['Opening Action Line', 'सीधे मुख्य निर्णय/सूचना से शुरुआत करें', 'left'],
        ['Bullet Action Items', 'कौन क्या करेगा और किस तारीख़ तक', 'left'],
        ['Signatory / Distribution', 'अधिकारी का नाम, पद व "Copy to:" सूची', 'left']
      ],
      trapsHi: [
        'Memo/Circular में "Dear Sir" जैसा व्यक्तिगत अभिवादन नहीं लगाते — यह सीधा औपचारिक दस्तावेज़ होता है।'
      ],
      sample: `INTERNAL MEMORANDUM
Ref. No.: GS/2027/04              Date: 2 January 2027
TO: All Department Staff
FROM: Operations Manager
SUBJECT: Revised Office Working Hours

Effective 5 January 2027, regular office hours will be 9:30 AM to 6:00 PM (Monday to Friday), with a lunch break from 1:30 PM to 2:15 PM.

All team leads are requested to update project calendars and inform clients accordingly.

(Operations Manager)`
    }
  ];

  function renderWritingBlueprints(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const cats = ['All', 'Letters & Emails', 'School & Board', 'Articles & Speeches', 'Creative & Short', 'Career & Office'];
    let activeCat = 'All';
    let activeId = BLUEPRINTS[0].id;
    let searchQ = '';

    const card = U.el('section', { class: 'card', id: 'writing-blueprints-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Visual Writing Layout & Structure Blueprints (18 Formats)',
      hi: 'पत्र, CV/Resume, नोटिस, भाषण, लेख, रिपोर्ट, निबंध व सभी 18 लेखन ढाँचे'
    }));
    card.appendChild(U.bilingualPair({
      en: 'Inspect annotated box-by-box layouts, copy ready samples, print A4 sheets, or load any template directly into the Live Word-Count Editor.',
      hi: 'हर प्रारूप का नंबर-वार ढाँचा, मुख्य नियम, परीक्षा सावधानियाँ, कॉपी करने योग्य उदाहरण और प्रिंट सुविधा एक ही जगह!'
    }, { noExpand: true }));

    const filterRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:10px 0; align-items:center;' });
    const searchIn = U.el('input', {
      type: 'text',
      id: 'wb-search-input',
      class: 'input-field',
      style: 'max-width:220px; min-height:36px; padding:4px 10px;',
      placeholder: 'Search letter, cv, notice...'
    });
    const listWrap = U.el('div', { class: 'wb-pill-grid', id: 'wb-format-pills' });
    const viewHost = U.el('div', { id: 'wb-detail-host', style: 'margin-top:12px;' });

    function drawPills() {
      listWrap.innerHTML = '';
      const ql = searchQ.trim().toLowerCase();
      const filtered = BLUEPRINTS.filter((bp) => {
        if (activeCat !== 'All' && bp.cat !== activeCat) return false;
        if (ql && !(bp.titleEn + ' ' + bp.titleHi + ' ' + bp.cat).toLowerCase().includes(ql)) return false;
        return true;
      });
      if (filtered.length && !filtered.some((x) => x.id === activeId)) activeId = filtered[0].id;
      filtered.forEach((bp) => {
        listWrap.appendChild(U.el('button', {
          type: 'button',
          class: 'wb-format-pill' + (bp.id === activeId ? ' is-active' : ''),
          'data-wb-id': bp.id,
          text: bp.icon + ' ' + bp.titleEn.split('(')[0].trim(),
          onClick: () => { activeId = bp.id; drawPills(); drawDetail(); }
        }));
      });
      if (!filtered.length) listWrap.appendChild(U.el('span', { style: 'color:var(--text-muted); font-size:0.84rem;', text: 'No matching format.' }));
    }

    function drawDetail() {
      viewHost.innerHTML = '';
      const bp = BLUEPRINTS.find((x) => x.id === activeId) || BLUEPRINTS[0];
      const box = U.el('article', { class: 'wb-sheet', id: 'wb-active-sheet' });
      const head = U.el('div', { class: 'wb-sheet-head' }, [
        U.el('div', {}, [
          U.el('h3', { style: 'margin:0; font-size:1.12rem; color:var(--text-primary);', text: bp.icon + ' ' + bp.titleEn }),
          U.el('div', { lang: 'hi', style: 'font-size:0.88rem; color:var(--text-secondary); margin-top:2px;', text: bp.titleHi })
        ]),
        U.el('span', { class: 'badge badge-primary', text: bp.marks })
      ]);
      box.appendChild(head);

      // Annotated Visual Layout Skeleton
      const skel = U.el('div', { class: 'wb-blueprint-box wb-style-' + bp.boxStyle });
      skel.appendChild(U.el('div', { class: 'wb-blueprint-label', text: '📐 Visual Structure Blueprint / सटीक ढाँचा (ऊपर से नीचे क्रम)' }));
      bp.layout.forEach(([part, hint, align]) => {
        skel.appendChild(U.el('div', { class: 'wb-skel-row wb-align-' + (align || 'left') }, [
          U.el('strong', { class: 'wb-skel-part', text: part }),
          U.el('span', { lang: 'hi', class: 'wb-skel-hint', text: hint })
        ]));
      });
      box.appendChild(skel);

      // Common Traps / Rules
      if (bp.trapsHi && bp.trapsHi.length) {
        const trap = U.el('div', { class: 'wb-trap-box' });
        trap.appendChild(U.el('strong', { text: '⚠️ Golden Rules & Common Traps / ध्यान रखने योग्य बातें:' }));
        const ul = U.el('ul', { style: 'margin:6px 0 0 18px; padding:0;' });
        bp.trapsHi.forEach((ln) => ul.appendChild(U.el('li', { lang: 'hi', style: 'margin:3px 0; font-size:0.84rem;', text: ln })));
        trap.appendChild(ul);
        box.appendChild(trap);
      }

      // Ready Copyable Sample
      const sampleBox = U.el('div', { class: 'wb-sample-box' });
      sampleBox.appendChild(U.el('div', { style: 'font-weight:800; font-size:0.84rem; margin-bottom:6px; color:var(--primary);', text: '📄 Ready Model Sample / तैयार आदर्श उदाहरण:' }));
      sampleBox.appendChild(U.el('pre', { class: 'wb-sample-pre', text: bp.sample }));
      box.appendChild(sampleBox);

      // Action Buttons
      const acts = U.el('div', { class: 'no-print', style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
        U.el('button', {
          type: 'button', class: 'btn btn-sm btn-primary', id: 'wb-copy-btn', text: '📋 Copy Sample',
          onClick: () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(bp.sample).then(() => U.toast('Sample copied to clipboard!', 'success')).catch(() => U.toast('Copy failed — select text manually.', 'info'));
            } else {
              U.toast('Select sample text above to copy.', 'info');
            }
          }
        }),
        U.el('button', {
          type: 'button', class: 'btn btn-sm btn-secondary', id: 'wb-open-editor-btn', text: '✍️ Edit in Live Writer',
          onClick: () => {
            try { localStorage.setItem('gs_wb_pending_draft', bp.sample); } catch (_) {}
            window.location.hash = '#/lab?tab=writer';
          }
        }),
        U.el('button', {
          type: 'button', class: 'btn btn-sm btn-outline', id: 'wb-print-btn', text: '🖨 Print / Save PDF',
          onClick: () => {
            if (U.openPrintableWorksheet) {
              U.openPrintableWorksheet({ en: bp.titleEn + ' — Layout & Sample', hi: bp.titleHi }, bp.layout.map(([p, h]) => ({ promptEn: p, promptHi: h, answer: 'Included in Blueprint' })).concat([{ promptEn: 'Model Sample', promptHi: bp.sample, answer: bp.marks }]));
            } else {
              window.print();
            }
          }
        }),
        U.createBilingualAudioCell(bp.titleEn + '. ' + bp.layout.map((x) => x[0]).join(', ') + '.', bp.titleHi + '। ' + bp.trapsHi.join(' '))
      ]);
      box.appendChild(acts);
      viewHost.appendChild(box);
    }

    cats.forEach((cat) => {
      filterRow.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (activeCat === cat ? 'btn-primary' : 'btn-outline'),
        text: cat,
        onClick: () => {
          activeCat = cat;
          filterRow.querySelectorAll('button').forEach((b) => { b.className = 'btn btn-xs ' + (b.textContent === activeCat ? 'btn-primary' : 'btn-outline'); });
          drawPills();
          drawDetail();
        }
      }));
    });
    filterRow.appendChild(searchIn);
    searchIn.addEventListener('input', () => { searchQ = searchIn.value || ''; drawPills(); drawDetail(); });

    card.appendChild(filterRow);
    card.appendChild(listWrap);
    card.appendChild(viewHost);
    container.appendChild(card);
    drawPills();
    drawDetail();
  }

  global.GrammarWritingBlueprints = {
    BLUEPRINTS,
    renderWritingBlueprints
  };
})(window);
