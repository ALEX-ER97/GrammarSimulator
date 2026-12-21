/* ==========================================================================
   GrammarSimulator Studio — Extended 12 Tenses Sentences for Spices, Daal & Cooking
   Adds 12 Flagged Sentences (1 across all 12 Tenses) under "Spices, Pulses & Cooking"
   ========================================================================== */
(function (global) {
  'use strict';

  const bank = global.GrammarData && global.GrammarData.tensesBank;
  if (!bank || !bank.tenseMap) return;

  // Tuple: [tenseId, mood, category, en, pronHi, hi, roman, signalFlag]
  const SPICE_TENSE_SENTENCES = [
    ['present-indefinite','Affirmative','Spices, Pulses & Cooking','A tiny pinch of turmeric always adds warm colour and immunity to dal.','अ टाइनी पिंच ऑफ़ टरमेरिक ऑलवेज़ ऐड्स वॉर्म कलर ऐंड इम्युनिटी टू दाल।','एक चुटकी हल्दी हमेशा दाल को सुनहरा रंग और रोग-प्रतिरोधक शक्ति देती है।','Ek chutki haldi hamesha dal ko sunahara rang aur rog-pratirodhak shakti deti hai.','Spice Habit'],
    ['present-continuous','Affirmative','Spices, Pulses & Cooking','Mother is tempering boiled toor dal with sizzling cumin and hing right now.','मदर इज़ टेम्परिंग बॉइल्ड तुअर दाल विद सिज़लिंग क्यूमिन ऐंड हींग राइट नाउ।','माँ अभी उबली अरहर दाल में जीरे और हींग का तड़का लगा रही हैं।','Maan abhi ubli arhar dal mein jeere aur heeng ka tadka laga rahi hain.','Live Tadka'],
    ['present-perfect','Affirmative','Spices, Pulses & Cooking','We have stored all roasted spices inside airtight glass jars cleanly.','वी हैव स्टोर्ड ऑल रोस्टेड स्पाइसेज़ इनसाइड एयरटाइट ग्लास जार्ज़ क्लीनली।','हमने सभी भुने मसालों को साफ़ एयरटाइट काँच की बरनियों में रख दिया है।','Humne sabhi bhune masaalon ko saaf airtight kaanch ki barniyon mein rakh diya hai.','Pantry Done'],
    ['present-perfect-continuous','Affirmative','Spices, Pulses & Cooking','Grandmother has been soaking rajma and black chickpeas neatly since last night.','ग्रैंडमदर हैज़ बीन सोकिंग राजमा ऐंड ब्लैक चिकपीज़ नीटली सिंस लास्ट नाइट।','दादी कल रात से ही राजमा और काले चने भिगोकर रख रही हैं।','Daadi kal raat se hi raajma aur kaale chane bhigokar rakh rahi hain.','Soaking Span'],
    ['past-indefinite','Affirmative','Spices, Pulses & Cooking','I dry-roasted whole coriander seeds and fennel patiently for samosa masala.','आई ड्राय-रोस्टेड होल कॉरिएंडर सीड्स ऐंड फ़ेनेल पेशेंटली फ़ॉर समोसा मसाला।','मैंने समोसा मसाले के लिए साबुत धनिया और सौंफ़ को धैर्य से सूखा भूना।','Maine samosa masaale ke liye saabut dhaniya aur saunf ko dhairya se sookha bhoona.','Dry Roasting'],
    ['past-continuous','Negative','Spices, Pulses & Cooking','The cook was not burning garlic while stirring curry leaves in mustard oil.','द कुक वॉज़ नॉट बर्निंग गार्लिक व्हाइल स्टरिंग करी लीव्ज़ इन मस्टर्ड ऑयल।','सरसों के तेल में कड़ी पत्ता चलाते समय रसोइया लहसुन को जलने नहीं दे रहा था।','Sarson ke tel mein kadi patta chalaate samay rasoiya lahsun ko jalne nahin de raha tha.','Tempering Care'],
    ['past-perfect','Affirmative','Spices, Pulses & Cooking','She had washed basmati rice three times before soaking it for dinner pulao.','शी हैड वॉश्ड बासमती राइस थ्री टाइम्स बिफ़ोर सोकिंग इट फ़ॉर डिनर पुलाव।','पुलाव के लिए भिगोने से पहले उसने बासमती चावल तीन बार अच्छी तरह धो लिए थे।','Pulao ke liye bhigone se pahle usne baasmati chaawal teen baar achchhi tarah dho liye the.','Grain Prep'],
    ['past-perfect-continuous','Affirmative','Spices, Pulses & Cooking','Aunt Meera had been simmering thick dal makhani on low heat for four hours.','आंट मीरा हैड बीन सिमरिंग थिक दाल मखनी ऑन लो हीट फ़ॉर फ़ोर आवरज़।','मीरा चाची चार घंटे से धीमी आँच पर गाढ़ी दाल मखनी पका रही थीं।','Meera chaachi chaar ghante se dheemi aanch par gaadhi dal makhani paka rahi theen.','Slow Cooking'],
    ['future-indefinite','Affirmative','Spices, Pulses & Cooking','One spoon of crushed dry mango powder will brighten stuffed bhindi instantly.','वन स्पून ऑफ़ क्रश्ड ड्राय मैंगो पाउडर विल ब्राइटन स्टफ़्ड भिंडी इंस्टैंटली।','एक चम्मच अमचूर पाउडर भरवाँ भिंडी का स्वाद तुरंत निखार देगा।','Ek chammach amchoor powder bharwaan bhindi ka swaad turant nikhaar degi.','Flavour Tip'],
    ['future-continuous','Affirmative','Spices, Pulses & Cooking','Tomorrow morning, shopkeepers will be weighing fresh cloves and cardamom sacks early.','टुमॉरो मॉर्निंग, शॉपकीपर्स विल बी वेइंग फ़्रेश क्लोव्ज़ ऐंड कार्डामम सैक्स अर्ली।','कल सुबह दुकानदार तड़के ताज़ी लौंग और इलायची की बोरियाँ तौल रहे होंगे।','Kal subah dukaandaar tadke taazi laung aur elaichi ki boriyaan taul rahe honge.','Spice Market'],
    ['future-perfect','Affirmative','Spices, Pulses & Cooking','By 1 PM, our kitchen will have cooked moong dal khichdi and coriander chutney cleanly.','बाय 1 PM, आवर किचन विल हैव कुक्ड मूँग दाल खिचड़ी ऐंड कॉरिएंडर चटनी क्लीनली।','दोपहर 1 बजे तक हमारी रसोई में मूँग दाल खिचड़ी और धनिया चटनी पक चुकी होगी।','Dopahar 1 baje tak hamaari rasoi mein moong dal khichdi aur dhaniya chutney pak chuki hogi.','Lunch Ready'],
    ['future-perfect-continuous','Affirmative','Spices, Pulses & Cooking','Next Diwali, this heritage kirana shop will have been selling pure spices for sixty years.','नेक्स्ट दिवाली, दिस हेरिटेज किराना शॉप विल हैव बीन सेलिंग प्योर स्पाइसेज़ फ़ॉर सिक्सटी इयरज़।','अगली दिवाली तक यह पुरानी किराना दुकान साठ वर्षों से शुद्ध मसाले बेच रही होगी।','Agli Diwali tak yah puraani kiraana dukaan saath varshon se shuddh masaale bech rahi hogi.','Shop Legacy']
  ];

  const offset = bank.sentences.length;
  SPICE_TENSE_SENTENCES.forEach((r, idx) => {
    const def = bank.tenseMap[r[0]];
    if (!def) return;
    bank.sentences.push({
      id: 'ts-' + (offset + idx + 1),
      tenseId: r[0],
      time: def.time,
      aspect: def.aspect,
      tenseName: def.nameEn,
      tenseNameHi: def.nameHi,
      markerHi: def.markerHi,
      formula: def.rules[r[1] === 'Affirmative' ? 'affirmative' : r[1] === 'Negative' ? 'negative' : r[1] === 'Interrogative' ? 'interrogative' : 'wh'],
      mood: r[1],
      category: r[2],
      en: r[3],
      pronHi: r[4],
      hi: r[5],
      roman: r[6],
      signalFlag: r[7]
    });
  });

  bank.categories = Array.from(new Set(bank.sentences.map((s) => s.category))).sort();
})(window);
