/* ==========================================================================
   GrammarSimulator Studio — Complete Spices, Pulses (Daal), Flours & Dry Fruits
   Category: "Spices, Pulses & Grains" (मसाले, दालें, आटा व सूखे मेवे)
   Includes Devanagari Pronunciation, Hindi Meaning, Romanized, Usage, Examples + 4-Col Phrases
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};
  global.GrammarData.vocabParts = global.GrammarData.vocabParts || {};

  // Tuple: [Word, PronHi, MeaningHi, Romanized, Category, POS, UsageEn, ExampleEn, ExampleHi]
  const SPICES_PULSES_RAW = [
    // --- Pulses / Daal (दालें व दलहन — 13) ---
    ['Pigeon Pea (Toor Dal)','पिजन पी (तुअर दाल)','अरहर / तुअर दाल','Arhar / Toor dal','Spices, Pulses & Grains','Noun','Everyday yellow split lentil used for comforting Indian tadka dal and sambar.','Soak toor dal for twenty minutes before pressure cooking.','प्रेशर कुकर में पकाने से पहले अरहर दाल को बीस मिनट भिगो दें।'],
    ['Green Gram (Moong Dal)','ग्रीन ग्राम (मूँग दाल)','मूँग दाल (साबुत या धुली)','Moong dal','Spices, Pulses & Grains','Noun','Light, easy-to-digest green or yellow lentil great for khichdi and cheela.','Moong dal khichdi is gentle on digestion when recovering from fever.','बुखार से उबरते समय मूँग दाल खिचड़ी पाचन के लिए हल्की होती है।'],
    ['Split Black Gram (Urad Dal)','स्प्लिट ब्लैक ग्राम (उड़द दाल)','उड़द दाल','Urad dal','Spices, Pulses & Grains','Noun','Rich creamy lentil used in dal makhani, idli batter, and papad.','Soak white urad dal overnight before grinding smooth idli batter.','मुलायम इडली घोल पीसने से पहले धुली उड़द दाल रात भर भिगोएँ।'],
    ['Red Lentil (Masoor Dal)','रेड लेंटिल (मसूर दाल)','मसूर दाल (लाल दाल)','Masoor dal','Spices, Pulses & Grains','Noun','Quick-cooking pink-orange split lentil rich in iron and protein.','Red masoor dal cooks cleanly within just ten minutes.','लाल मसूर दाल केवल दस मिनट में अच्छी तरह पक जाती है।'],
    ['Bengal Gram (Chana Dal)','बंगाल ग्राम (चना दाल)','चना दाल','Chana dal','Spices, Pulses & Grains','Noun','Nutty yellow split chickpeas used in curries, halwa, and lauki chana.','Roast chana dal slightly to add crunch inside South Indian chutneys.','दक्षिण भारतीय चटनी में कुरकुरापन लाने के लिए चना दाल हल्की भून लें।'],
    ['Chickpeas (Kabuli Chana)','चिकपीज़ (काबुली चना)','काबुली चना / छोले','Kaabuli chana / Chhole','Spices, Pulses & Grains','Noun','Large cream-coloured beans cooked as Amritsari chole and salads.','Boiled chickpeas tossed with lemon and cumin make a healthy snack.','नींबू और जीरा मिले उबले काबुली चने एक पौष्टिक नाश्ता हैं।'],
    ['Black Chickpeas (Kala Chana)','ब्लैक चिकपीज़ (काला चना)','काला देसी चना','Kaala chana','Spices, Pulses & Grains','Noun','Small brown protein-packed chickpeas great for sprouts and chaat.','Sprouted kala chana provides lasting morning energy.','अंकुरित काला चना सुबह के लिए भरपूर ऊर्जा देता है।'],
    ['Kidney Beans (Rajma)','किडनी बीन्स (राजमा)','राजमा','Raajma','Spices, Pulses & Grains','Noun','Deep-red kidney-shaped beans simmered slowly in spiced tomato gravy.','Rajma chawal is a beloved Sunday lunch across North India.','राजमा चावल उत्तर भारत में रविवार दोपहर का प्रिय भोजन है।'],
    ['Black-eyed Peas (Lobia)','ब्लैक-आइड पीज़ (लोबिया)','लोबिया / चौला दाल','Lobia / Chaula','Spices, Pulses & Grains','Noun','Creamy oval beans marked with a small dark eye spot.','Lobia curry pairs wonderfully with hot jeera rice.','लोबिया की करी गरम जीरा चावल के साथ बहुत स्वादिष्ट लगती है।'],
    ['Horse Gram (Kulthi)','हॉर्स ग्राम (कुलथी दाल)','कुलथी / गहथ दाल','Kulthi dal','Spices, Pulses & Grains','Noun','Earthy mountain pulse known traditionally in Uttarakhand and South India.','Hot kulthi soup keeps villagers warm in winter hills.','गरम कुलथी सूप पहाड़ी सर्दियों में शरीर को गरम रखता है।'],
    ['Moth Bean (Matki)','मॉथ बीन (मोठ दाल)','मोठ / मटकी दाल','Moth dal','Spices, Pulses & Grains','Noun','Drought-hardy tiny desert bean used for spicy usal and bikaneri bhujia.','Sprouted moth bean chaat is popular across Maharashtra and Rajasthan.','अंकुरित मोठ चाट महाराष्ट्र और राजस्थान में बहुत लोकप्रिय है।'],
    ['Dried Green Peas (Vatana)','ड्राइड ग्रीन पीज़','सूखे हरे मटर','Sookhe hare matar','Spices, Pulses & Grains','Noun','Dried peas boiled into soft ragda chaat and samosa filling.','Boil soaked white or green peas softly with turmeric for ragda.','रगड़ा बनाने के लिए भीगे हुए मटर को हल्दी के साथ नरम उबाल लें।'],
    ['Yellow Split Peas (Matar Dal)','येलो स्प्लिट पीज़','पीली मटर दाल','Peeli matar dal','Spices, Pulses & Grains','Noun','Mild yellow split peas cooked into Bengali ghugni and street chaat.','Spiced yellow peas garnished with coriander make tasty evening chaat.','धनिये से सजी मसालेदार मटर दाल स्वादिष्ट शाम की चाट बनती है।'],

    // --- Indian Spices, Seeds & Masalas (भारतीय मसाले — 27) ---
    ['Asafoetida (Hing)','ऐसफ़ेटिडा (हींग)','हींग','Heeng','Spices, Pulses & Grains','Noun','Strong aromatic resin powder added in tiny pinches to hot dal tadka.','Add just one pinch of hing to sizzling cumin for digestive aroma.','सुपाच्य सुगंध के लिए चटकते जीरे में बस एक चुटकी हींग डालें।'],
    ['Carom Seeds (Ajwain)','कैरम सीड्स (अजवाइन)','अजवाइन','Ajwain','Spices, Pulses & Grains','Noun','Sharp thyme-like spice seeds rolled inside parathas, puris, and pakoras.','Crush carom seeds between your palms before kneading puri dough.','पूरी का आटा गूँथने से पहले अजवाइन को हथेलियों से मसलकर डालें।'],
    ['Fenugreek Seeds (Methi Dana)','फ़ेनुग्रीक सीड्स (मेथी दाना)','मेथी दाना','Methi daana','Spices, Pulses & Grains','Noun','Small golden bitter-sweet seeds essential for kadhi and mango pickle.','Temper kadhi carefully with fenugreek seeds without burning them.','कढ़ी में मेथी दाने का तड़का बिना जलाए सावधानी से लगाएँ।'],
    ['Dry Fenugreek Leaves (Kasuri Methi)','कसूरी मेथी','कसूरी मेथी (सूखे पत्ते)','Kasoori methi','Spices, Pulses & Grains','Noun','Sun-dried fragrant fenugreek leaves crushed gently over paneer curries.','Sprinkle roasted kasuri methi on dal makhani right before serving.','परोसने से ठीक पहले दाल मखनी पर भुनी कसूरी मेथी छिड़कें।'],
    ['Coriander Seeds','कॉरिएंडर सीड्स (साबुत धनिया)','साबुत धनिया के दाने','Saabut dhaniya','Spices, Pulses & Grains','Noun','Round citrusy seeds roasted whole for spice blends and samosa masala.','Crush toasted coriander seeds coarsely for crispy potato samosas.','कुरकुरे आलू समोसे के लिए भुना साबुत धनिया दरदरा कूट लें।'],
    ['Coriander Powder','कॉरिएंडर पाउडर','पिसा धनिया पाउडर','Pisa dhaniya','Spices, Pulses & Grains','Noun','Cool earthy ground spice forming the base thickness of Indian gravies.','Dry-roast coriander seeds slowly before grinding fresh powder at home.','घर पर ताज़ा पाउडर पीसने से पहले धनिया दानों को धीमी आँच पर भूनें।'],
    ['Dry Mango Powder (Amchoor)','ऐमचूर पाउडर','अमचूर पाउडर (सूखे आम का चूर्ण)','Amchoor','Spices, Pulses & Grains','Noun','Tangy pale-beige spice adding sour brightness to dry bhindi and aloo.','One teaspoon of dry mango powder brightens stuffed bhindi instantly.','एक चम्मच अमचूर पाउडर भरवाँ भिंडी का स्वाद तुरंत निखार देता है।'],
    ['Nigella Seeds (Kalonji)','नाइजेला सीड्स (कलौंजी)','कलौंजी / मंगरैल','Kalonji / Mangrail','Spices, Pulses & Grains','Noun','Tiny jet-black teardrop seeds sprinkled on naan, kachori, and pickles.','Bakers press black kalonji seeds gently onto warm tandoori naan.','नान बनाते समय ऊपर से काली कलौंजी हल्के से दबाकर लगाते हैं।'],
    ['Star Anise','स्टार ऐनीस (चक्रफूल)','चक्रफूल मसाला','Chakraphool','Spices, Pulses & Grains','Noun','Eight-pointed woody star spice lending sweet licorice aroma to biryani.','Drop one whole star anise into simmering vegetable pulao water.','उबलते वेज पुलाव के पानी में एक साबुत चक्रफूल डालें।'],
    ['Black Cardamom (Badi Elaichi)','ब्लैक कार्डामम (बड़ी इलायची)','बड़ी काली इलायची','Badi elaichi','Spices, Pulses & Grains','Noun','Smoky brown pod crushed lightly into whole-spice curries and pulao.','Lightly bruise black cardamom pods so smoky warmth flavours the stew.','सब्ज़ी में सोंधी महक के लिए बड़ी इलायची को हल्का कूटकर डालें।'],
    ['Green Cardamom','ग्रीन कार्डामम (छोटी इलायची)','हरी छोटी इलायची','Chhoti elaichi','Spices, Pulses & Grains','Noun','Sweet fragrant green pod crushed into masala chai, kheer, and sweets.','Simmer crushed green cardamom pods inside ginger masala tea.','अदरक मसाला चाय में कुटी हुई हरी इलायची उबालें।'],
    ['Dry Ginger Powder (Sonth)','ड्राय जिंजर पाउडर (सोंठ)','सोंठ (सूखे अदरक का चूर्ण)','Sonth','Spices, Pulses & Grains','Noun','Warm spicy powder essential for saunth chutney, laddoo, and winter kadha.','Warm milk with turmeric and dry ginger powder soothes sore throats.','हल्दी और सोंठ वाला गरम दूध गले की खराश में आराम देता है।'],
    ['Curry Leaves (Kadi Patta)','करी लीव्ज़ (कड़ी पत्ता)','कड़ी पत्ता / मीठा नीम','Kadi patta','Spices, Pulses & Grains','Noun','Glossy aromatic green leaves crackling in mustard oil for poha and sambar.','Keep a small curry leaf plant thriving on a sunny balcony.','धूप वाली बालकनी में एक छोटा कड़ी पत्ते का पौधा ज़रूर लगाएँ।'],
    ['Red Chilli Powder','रेड चिली पाउडर','लाल मिर्च पाउडर','Laal mirch powder','Spices, Pulses & Grains','Noun','Fiery ground dried red peppers balancing heat across sabzi and curries.','Store red chilli powder inside airtight glass jars away from sunlight.','लाल मिर्च पाउडर को धूप से दूर एयरटाइट काँच की बरनी में रखें।'],
    ['Kashmiri Red Chilli','कश्मीरी रेड चिली','कश्मीरी लाल मिर्च (रंग व हल्का तीखापन)','Kashmiri mirch','Spices, Pulses & Grains','Noun','Mild fruity pepper prized for giving rich bright crimson gravy colour.','Kashmiri chilli adds glowing colour without harsh burning heat.','कश्मीरी मिर्च ज़्यादा तीखेपन के बिना करी को सुंदर लाल रंग देती है।'],
    ['Garam Masala','गरम मसाला','गरम मसाला (साबुत मसालों का मिश्रण)','Garam masala','Spices, Pulses & Grains','Noun','Fragrant roasted blend of cardamom, cinnamon, cloves, pepper, and cumin.','Add a pinch of homemade garam masala during the final simmer.','पकने के अंतिम मिनट में एक चुटकी घर का बना गरम मसाला डालें।'],
    ['Chaat Masala','चाट मसाला','चाट मसाला (खट्टा-चटपटा मिश्रण)','Chaat masala','Spices, Pulses & Grains','Noun','Tangy salty-spicy sprinkle combining black salt, cumin, and amchoor.','Dust crisp chaat masala lightly over sliced guava and watermelon.','कटे अमरूद और तरबूज पर हल्का चाट मसाला छिड़कें।'],
    ['Black Salt (Kala Namak)','ब्लैक सॉल्ट (काला नमक)','काला नमक','Kaala namak','Spices, Pulses & Grains','Noun','Mineral pink-grey volcanic rock salt flavouring raita, jaljeera, and fruit.','A pinch of black salt makes summer mint jaljeera refreshing.','एक चुटकी काला नमक गर्मियों के पुदीना जलजीरा को ताज़गी भरा बनाता है।'],
    ['Flax Seeds (Alsi)','फ़्लैक्स सीड्स (अलसी)','अलसी के बीज','Alsi beej','Spices, Pulses & Grains','Noun','Shiny brown omega-3 rich seeds dry-roasted as healthy mukhwas.','Dry-toast flax seeds lightly and chew one spoonful after lunch.','दोपहर भोजन के बाद हल्की भुनी अलसी का एक चम्मच खाएँ।'],
    ['Poppy Seeds (Khus-Khus)','पॉपी सीड्स (खसखस)','खसखस / पोस्ता दाना','Khus-khus','Spices, Pulses & Grains','Noun','Tiny creamy white nutty seeds ground smoothly for thandai and gravies.','Soak poppy seeds in warm water before grinding into creamy paste.','खसखस को क्रीमी पेस्ट बनाने से पहले गुनगुने पानी में भिगो लें।'],
    ['Pomegranate Seeds (Anardana)','अनारदाना','अनारदाना (सूखे खट्टे बीज)','Anaardaana','Spices, Pulses & Grains','Noun','Sun-dried tangy pomegranate seeds ground cleanly into aloo paratha mix.','Crushed anardana adds bright tartness to stuffed paratha filling.','कुटा हुआ अनारदाना भरवाँ पराठे में बढ़िया खट्टापन लाता है।'],
    ['Caraway Seeds (Shah Jeera)','कैरावे सीड्स (शाही जीरा)','शाही जीरा','Shaahi jeera','Spices, Pulses & Grains','Noun','Slender dark sweet-earthy cumin prized inside royal pulao and biryani.','Sauté shah jeera gently in pure ghee before adding soaked basmati rice.','भीगे बासमती चावल डालने से पहले शुद्ध घी में शाही जीरा हल्का भूनें।'],
    ['Turmeric Powder','टरमेरिक पाउडर (हल्दी)','हल्दी पाउडर','Haldi powder','Spices, Pulses & Grains','Noun','Golden antiseptic root powder used in nearly every Indian dal and sabzi.','Keep golden turmeric powder handy—half a spoon adds warmth and colour.','आधा चम्मच सुनहरी हल्दी दाल और सब्ज़ी को रंग व सेहत देती है।'],
    ['White Mustard (Pili Sarson)','व्हाइट मस्टर्ड (पीली सरसों)','पीली सरसों','Peeli sarson','Spices, Pulses & Grains','Noun','Golden milder mustard seeds ground cleanly for mango pickle and Bengali mustard gravy.','Sun-dry yellow mustard seeds briefly before making traditional pickle.','पारंपरिक अचार डालने से पहले पीली सरसों को थोड़ी धूप दिखाएँ।'],
    ['Tamarind Pulp','टैमरिंड पल्प','इमली का गाढ़ा गूदा','Imli gooda','Spices, Pulses & Grains','Noun','Sweet-sour brown puree extracted from soaked pods for sambar and pani puri.','Strain soaked tamarind pulp cleanly to thicken sour sambar broth.','खट्टा सांभर बनाने के लिए भीगी इमली का गूदा छानकर मिलाएँ।'],
    ['Dry Coconut (Copra)','ड्राय कोकोनट (खोपरा/गरी)','सूखा नारियल / खोपरा','Sookha naariyal','Spices, Pulses & Grains','Noun','Dried white coconut shell grated neatly for kheer, chutneys, and spice mixes.','Grate fresh dry copra cleanly for sweet sesame-jaggery ladoos.','तिल-गुड़ के लड्डुओं के लिए सूखा नारियल बारीक कद्दूकस कर लें।'],
    ['Panch Phoran','पंच फोरन','पचफोरन (पाँच साबुत मसालों का तड़का)','Pachphoran','Spices, Pulses & Grains','Noun','Classic five-spice tempering: cumin, fenugreek, mustard, fennel, and kalonji.','Heat mustard oil and crackle panch phoran before cooking pumpkin sabzi.','कद्दू की सब्ज़ी से पहले सरसों के तेल में पचफोरन चटकाएँ।'],

    // --- Flours, Grains & Pantry Staples (आटा व अनाज — 11) ---
    ['Gram Flour (Besan)','ग्राम फ़्लावर (बेसन)','बेसन (चने का आटा)','Besan','Spices, Pulses & Grains','Noun','Fine golden split chickpea flour used for pakoras, kadhi, and laddoo.','Roast gram flour patiently on low heat until sweet aroma rises.','बेसन को धीमी आँच पर खुशबू आने तक धैर्यपूर्वक भूनें।'],
    ['Semolina (Suji / Rava)','सेमोलिना (सूजी / रवा)','सूजी / रवा','Sooji / Rava','Spices, Pulses & Grains','Noun','Coarse golden wheat granules perfect for breakfast upma, idli, and halwa.','Roast coarse suji lightly before adding hot water for fluffy upma.','खिला-खिला उपमा बनाने के लिए मोटी सूजी को पहले हल्का भून लें।'],
    ['Flattened Rice (Poha)','फ़्लैटन्ड राइस (पोहा)','पोहा / चिवड़ा','Poha / Chivda','Spices, Pulses & Grains','Noun','Thin parboiled rice flakes cooked quickly with mustard seeds and curry leaves.','Rinse thick poha gently under running water and drain right away.','मोटे पोहे को बहते पानी में हल्के से धोकर तुरंत छान लें।'],
    ['Puffed Rice (Murmura)','पफ़्ड राइस (मुरमुरा)','मुरमुरा / परमल / लाई','Murmura / Laai','Spices, Pulses & Grains','Noun','Crisp airy rice puffs tumbled into crunchy evening bhelpuri and chikki.','Mix crispy murmura with chopped onions, lemon, and green chutney.','कुरकुरे मुरमुरे में कटा प्याज़, नींबू और हरी चटनी मिलाएँ।'],
    ['Broken Wheat (Dalia)','ब्रोकन व्हीट (दलिया)','दलिया (टुटे गेहूँ का पौष्टिक दाना)','Daliya','Spices, Pulses & Grains','Noun','Coarsely cracked whole wheat cooked as sweet or vegetable breakfast porridge.','Vegetable dalia offers wholesome fibre for morning breakfast.','सब्ज़ी वाला दलिया सुबह के नाश्ते में भरपूर फ़ाइबर देता है।'],
    ['Refined Flour (Maida)','रिफ़ाइन्ड फ़्लावर (मैदा)','मैदा','Maida','Spices, Pulses & Grains','Noun','Smooth finely milled white flour used for samosas, naan, and bakery loaves.','Mix melted ghee calmly into maida so samosa crusts turn flaky.','समोसे की परत खस्ता बनाने के लिए मैदे में मोयन घी अच्छे से मिलाएँ।'],
    ['Finger Millet (Ragi / Nachni)','फ़िंगर मिलेट (रागी)','रागी / मड़ुआ आटा','Raagi / Madua','Spices, Pulses & Grains','Noun','Calcium-rich dark red traditional millet grain grown across Karnataka and hills.','Warm ragi malt keeps children strong during winter mornings.','गर्म रागी माल्ट सर्दियों की सुबह में बच्चों को ताक़त देता है।'],
    ['Pearl Millet (Bajra)','पर्ल मिलेट (बाजरा)','बाजरा अनाज / आटा','Baajra','Spices, Pulses & Grains','Noun','Nutritious drought-resilient grey winter grain baked into crisp rotis.','Enjoy hot bajra roti topped with butter and jaggery in January.','जनवरी में मक्खन और गुड़ के साथ गरम बाजरे की रोटी का आनंद लें।'],
    ['Sago (Sabudana)','सागो (साबूदाना)','साबूदाना','Saabudaana','Spices, Pulses & Grains','Noun','Tiny white tapioca pearls soaked gently for crisp vada and fasting khichdi.','Soak sabudana with just enough water so pearls stay separate.','साबूदाना उतने ही पानी में भिगोएँ कि दाने खिले-खिले रहें।'],
    ['Basmati Rice','बासमती राइस','सुगंधित लंबा बासमती चावल','Baasmati chaawal','Spices, Pulses & Grains','Noun','Slender long-grain aromatic Himalayan rice fluffing cleanly for biryani.','Wash aged basmati rice gently and soak thirty minutes before boiling.','पुराने बासमती चावल को हल्के हाथ से धोकर तीस मिनट भिगो दें।'],
    ['Whole Wheat Flour (Atta)','होल व्हीट फ़्लावर (गेहूँ आटा)','चक्की का साबुत गेहूँ आटा','Gehoon aata','Spices, Pulses & Grains','Noun','Stone-milled nutritious wheat flour kneaded daily for soft phulka chapatis.','Let kneaded wheat dough rest ten minutes under a damp cloth.','गूँथे हुए गेहूँ के आटे को गीले कपड़े से ढँककर दस मिनट रख दें।'],

    // --- Dry Fruits & Nuts (सूखे मेवे — 9) ---
    ['Pistachio (Pista)','पिस्टैशियो (पिस्ता)','पिस्ता','Pista','Spices, Pulses & Grains','Noun','Vibrant green nutty seed inside split shell decorating kulfi and barfi.','Slice unsalted pistachios thinly over saffron-scented rice kheer.','केसरिया चावल की खीर पर बिना नमक वाले बारीक पिस्ते सजाएँ।'],
    ['Walnut (Akhrot)','वॉलनट (अखरोट)','अखरोट','Akhrot','Spices, Pulses & Grains','Noun','Brain-shaped crunchy nut packed with healthy omega fats.','Eating two soaked walnuts every morning supports brain memory.','रोज़ सुबह दो भीगे अखरोट खाना याददाश्त के लिए लाभकारी है।'],
    ['Dried Fig (Anjeer)','ड्राइड फ़िग (अंजीर)','अंजीर','Anjeer','Spices, Pulses & Grains','Noun','Chewy honey-sweet dried fruit rich in iron and natural fibre.','Simmer chopped anjeer inside warm milk before winter bedtime.','सर्दियों में सोने से पहले गरम दूध में कटे अंजीर उबाल कर लें।'],
    ['Dates (Khajoor)','डेट्स (खजूर)','खजूर','Khajoor','Spices, Pulses & Grains','Noun','Soft caramel-sweet energy fruit enjoyed whole or in chutneys.','Seedless soft khajoor naturally sweetens homemade dry-fruit rolls.','बीज-रहित नरम खजूर घर के ड्राई-फ़्रूट रोल को प्राकृतिक मिठास देता है।'],
    ['Dry Dates (Chuara)','ड्राय डेट्स (छुहारा)','छुहारा (सूखा खजूर)','Chhuhaara','Spices, Pulses & Grains','Noun','Firm sun-dried dates soaked and boiled in festive milk blends.','Soak hard dry dates overnight before chopping them for sweets.','कठोर छुहारों को मिठाई के लिए काटने से पहले रात भर भिगो लें।'],
    ['Fox Nuts (Makhana)','फ़ॉक्स नट्स (मखाना)','मखाना (कमल बीज लावा)','Makhaana','Spices, Pulses & Grains','Noun','Crisp puffed white lotus seeds dry-roasted lightly in ghee with pepper.','Roasted makhana tossed in ghee and rock salt beats fried chips.','घी और सेंधा नमक में भुना मखाना तले चिप्स से कहीं बेहतर है।'],
    ['Charoli / Chironji','चिरौंजी (चारोली)','चिरौंजी दाना','Chiraunji','Spices, Pulses & Grains','Noun','Tiny almond-like forest seeds prized inside kheer, halwa, and panjiri.','Roast tiny chironji seeds briefly so they crunch cleanly inside kheer.','खीर में हल्के कुरकुरेपन के लिए चिरौंजी दानों को थोड़ा भून लें।'],
    ['Pine Nuts (Chilgoza)','पाइन नट्स (चिलगोज़ा)','चिलगोज़ा','Chilgoza','Spices, Pulses & Grains','Noun','Delicate buttery Himalayan pine kernel eaten toasted in winter.','Warm roasted chilgoza nuts are an authentic Himalayan winter treat.','हल्के भुने चिलगोज़ा सर्दियों का एक विशिष्ट पहाड़ी मेवा है।'],
    ['Pumpkin Seeds (Magaj)','पम्पकिन सीड्स (कद्दू बीज)','कद्दू के भुने बीज','Kaddu beej','Spices, Pulses & Grains','Noun','Flat dark-green crunchy seeds rich in zinc, magnesium, and protein.','Sprinkle toasted pumpkin seeds over morning oats or salads.','सुबह के ओट्स या सलाद पर भुने हुए कद्दू के बीज छिड़कें।']
  ];

  const spicesPulsesWords = SPICES_PULSES_RAW.map((t) => ({
    letter: t[0].charAt(0).toUpperCase(),
    word: t[0],
    pronHi: t[1],
    meaningHi: t[2],
    roman: t[3],
    category: t[4],
    pos: t[5],
    usageEn: t[6],
    exampleEn: t[7],
    exampleHi: t[8]
  }));

  // 20 4-Column Kitchen, Spice-Shop & Cooking Phrases
  const SPICES_PHRASES_RAW = [
    ['Spices, Pulses & Grains','Give me one kilogram of organic toor dal, please.','गिव मी वन किलोग्राम ऑफ़ ऑर्गेनिक तुअर दाल, प्लीज़।','कृपया मुझे एक किलो अच्छी अरहर की दाल दे दीजिए।','Kripaya mujhe ek kilo achchhi arhar ki dal de deejiye.'],
    ['Spices, Pulses & Grains','Please pack half a kilo of split yellow moong dal.','प्लीज़ पैक हाफ़ अ किलो ऑफ़ स्प्लिट येलो मूँग दाल।','कृपया आधा किलो धुली मूँग दाल पैक कर दें।','Kripaya aadha kilo dhuli moong dal pack kar dein.'],
    ['Spices, Pulses & Grains','Dry-roast cumin and coriander seeds before grinding them.','ड्राई-रोस्ट क्यूमिन ऐंड कॉरिएंडर सीड्स बिफ़ोर ग्राइंडिंग देम।','जीरा और साबुत धनिया पीसने से पहले सूखा भून लें।','Jeera aur saabut dhaniya peesne se pahle sookha bhoon lein.'],
    ['Spices, Pulses & Grains','Add a tiny pinch of hing to the hot ghee tempering.','ऐड अ टाइनी पिंच ऑफ़ हींग टू द हॉट घी टेम्परिंग।','गरम घी के तड़के में बस एक चुटकी हींग डालें।','Garam ghee ke tadke mein bas ek chutki heeng daalein.'],
    ['Spices, Pulses & Grains','Crush green cardamom pods gently for fragrant morning chai.','क्रश ग्रीन कार्डामम पॉड्स जेंटली फ़ॉर फ़्रेग्रेंट मॉर्निंग चाय।','सुबह की सुगंधित चाय के लिए हरी इलायची हल्के से कूट लें।','Subah ki sugandhit chai ke liye hari elaichi halke se koot lein.'],
    ['Spices, Pulses & Grains','Store spices in airtight glass jars away from steam.','स्टोर स्पाइसेज़ इन एयरटाइट ग्लास जार्ज़ अवे फ़्रॉम स्टीम।','मसालों को भाप से दूर एयरटाइट काँच की बरनी में रखें।','Masaalon ko bhaap se door airtight kaanch ki barni mein rakhein.'],
    ['Spices, Pulses & Grains','Wash basmati rice gently and soak it for thirty minutes.','वॉश बासमती राइस जेंटली ऐंड सोक इट फ़ॉर थर्टी मिनट्स।','बासमती चावल को हल्के से धोकर तीस मिनट भिगो दें।','Baasmati chaawal ko halke se dhokar tees minute bhigo dein.'],
    ['Spices, Pulses & Grains','Sprinkle crushed kasuri methi over hot paneer curry.','स्प्रिंकल क्रश्ड कसूरी मेथी ओवर हॉट पनीर करी।','गरम पनीर करी के ऊपर मसली हुई कसूरी मेथी छिड़कें।','Garam paneer curry ke oopar masali hui kasoori methi chhidkein.'],
    ['Spices, Pulses & Grains','Mix a spoonful of dry mango powder for tangy taste.','मिक्स अ स्पूनफ़ुल ऑफ़ ड्राय मैंगो पाउडर फ़ॉर टैंगी टेस्ट।','खट्टेपन के लिए एक चम्मच अमचूर पाउडर मिलाएँ।','Khattepan ke liye ek chammach amchoor powder milaayein.'],
    ['Spices, Pulses & Grains','Do not burn mustard seeds or garlic inside hot oil.','डू नॉट बर्न मस्टर्ड सीड्स ऑर गार्लिक इनसाइड हॉट ऑयल।','गरम तेल में राई या लहसुन को जलने न दें।','Garam tel mein raai ya lahsun ko jalne na dein.'],
    ['Spices, Pulses & Grains','Roast gram flour slowly on a low flame for laddoos.','रोस्ट ग्राम फ़्लावर स्लोली ऑन अ लो फ़्लेम फ़ॉर लड्डूज़।','लड्डू बनाने के लिए बेसन को धीमी आँच पर आराम से भूनें।','Laddoo banaane ke liye besan ko dheemi aanch par aaraam se bhoonein.'],
    ['Spices, Pulses & Grains','Two soaked walnuts and four almonds make a healthy start.','टू सोक्ड वॉलनट्स ऐंड फ़ोर आमंड्स मेक अ हेल्दी स्टार्ट।','दो भीगे अखरोट और चार बादाम से सेहतमंद शुरुआत होती है।','Do bheege akhrot aur chaar baadaam se sehatmand shuruaat hoti hai.'],
    ['Spices, Pulses & Grains','Sieve wheat flour cleanly before kneading chapati dough.','सीव व्हीट फ़्लावर क्लीनली बिफ़ोर नीडिंग चपाती डो।','रोटी का आटा गूँथने से पहले गेहूँ का आटा साफ़ छान लें।','Roti ka aata goonthne se pahle gehoon ka aata saaf chhaan lein.'],
    ['Spices, Pulses & Grains','Season fresh cucumber raita with black salt and roasted cumin.','सीज़न फ़्रेश क्युकम्बर रायता विद ब्लैक सॉल्ट ऐंड रोस्टेड क्यूमिन।','ताज़े खीरे के रायते में काला नमक और भुना जीरा डालें।','Taaze kheere ke raayte mein kaala namak aur bhuna jeera daalein.'],
    ['Spices, Pulses & Grains','Dry curry leaves crackle loudly when dropped in hot oil.','ड्राय करी लीव्ज़ क्रैकल लाउडली व्हेन ड्रॉप्ड इन हॉट ऑयल।','गरम तेल में डालने पर कड़ी पत्ता तेज़ी से चटकता है।','Garam tel mein daalne par kadi patta tezi se chatakta hai.'],
    ['Spices, Pulses & Grains','Roast makhana in pure ghee for an evening tea snack.','रोस्ट मखाना इन प्योर घी फ़ॉर ऐन ईवनिंग टी स्नैक।','शाम की चाय के साथ शुद्ध घी में मखाना भूनकर खाएँ।','Shaam ki chai ke saath shuddh ghee mein makhaana bhoonkar khaayein.']
  ];

  const spicesPulsesPhrases = SPICES_PHRASES_RAW.map((p) => ({
    category: p[0],
    en: p[1],
    pronHi: p[2],
    meaningHi: p[3],
    roman: p[4]
  }));

  global.GrammarData.vocabParts.spicesPulsesWords = spicesPulsesWords;
  global.GrammarData.vocabParts.spicesPulsesPhrases = spicesPulsesPhrases;
})(window);
