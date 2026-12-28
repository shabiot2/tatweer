/* حلقات العم مسافر وتوت. كل لقطة: [الكلام، الحركات]
   م: العم مسافر ، ت: توت ، E: توت يقول الجملة بالإنجليزي. {المكتوب|المنطوق}
   الحركات تفصلها ; وقبلها @ثانية إذا تأخرت:
   bg مشهد | g حركة العم | t مزاج توت | cars القطار | cars2 قطار ثاني | fly شيء من إلى > القطار بعده
   p اسم صورة x y مقاس دخلة | m اسم x y زمن | w اسم x y كلام شكل | o اسم | glow/shake عربة | clr | fx صوت | conf */
const FILMS = {
go1: [
  ['م:أَهْلاً يَا بَطَلَة! أَنَا العَمُّ مُسَافِر، وَهَذَا صَدِيقِي تُوت.', 'bg valley;g wave;fx whistle;@2.6 t joy;@2.6 fx toot;p a rainbow 180 84 120 pop'],
  ['م:فِي الإِنْجِلِيزِيَّة، الجُمْلَةُ قِطَار، وَكُلُّ كَلِمَةٍ عَرَبَة.', 'o a;g point;@1.3 cars s:She;@1.8 cars s:She x:is;@2.3 cars s:She x:is v:eating;@2.8 cars s:She x:is v:eating o:lunch;@3.3 cars s:She x:is v:eating o:lunch g:now.'],
  ['E:She is eating lunch now.', 't joy;p a cooked-rice 180 90 84 pop;g clap'],
  ['ت:وَلِمَاذَا هَذِهِ العَرَبَةُ صَفْرَاء؟', 't wow;o a;glow x;w q 180 80 ؟ ar'],
  ['م:هَذِهِ أَهَمُّ عَرَبَة! اِسْمُهَا المُسَاعِد. هِيَ الَّتِي تَصْنَعُ النَّفْيَ وَالسُّؤَال.', 'o q;g up;glow x;@1.6 w h 180 62 المساعد ar;@3.6 w n 105 126 النفي sig;@4.4 w k 255 126 السؤال sig;@4.6 conf'] ],
go2: [
  ['م:نُرِيدُ أَنْ نَقُولَ: لَا! كَيْفَ نَنْفِي الجُمْلَة؟', 'bg valley;g think;cars s:They x:are v:playing o:football g:now.;p a soccer-ball 180 84 70 drop'],
  ['م:سَهْلَة! نَرْمِي كَلِمَةَ {not|نُوتْ} عَلَى العَرَبَةِ الصَّفْرَاءِ فَتَلْتَصِقُ بِهَا.', 'g point;@1.7 fly not U x > s:They x:aren\'t v:playing o:football g:now.'],
  ["E:They aren't playing football now.", 't joy;o a;glow x'],
  ['ت:وَإِذَا لَمْ نَجِدْ عَرَبَةً صَفْرَاء؟', 't wow;cars s:She v:plays o:football g:every_day.;w q 180 80 ؟ ar'],
  ['م:نَطْلُبُ وَاحِدَةً مِنَ المُسْتَوْدَع: {do|دُو} أَوْ {does|دَزْ} أَوْ {did|دِدْ}.', 'o q;g up;w a 80 80 do sig;@1.9 w b 180 80 does sig;@2.7 w c 280 80 did sig;@3.4 cars s:She x:do v:plays o:football g:every_day.;@4.3 fly s v x > s:She x:does v:play o:football g:every_day.'],
  ["E:She doesn't play football every day.", 'clr;t joy;cars s:She x:doesn\'t v:play o:football g:every_day.;fx pop;glow x'] ],
go3: [
  ['م:وَالآن، كَيْفَ نَسْأَل؟ شَاهِدِي السِّحْر!', 'bg valley;g up;cars s:She x:is v:eating o:lunch g:now.;p a sparkles 180 84 90 pop'],
  ['م:العَرَبَةُ الصَّفْرَاءُ تَقْفِزُ إِلَى الأَمَام، وَصَارَتِ الجُمْلَةُ سُؤَالاً!', 'g point;glow x;@1.5 cars x:Is s:she v:eating o:lunch g:now?;@1.5 fx boing;@2.6 o a;@2.6 p b red-question-mark 180 84 84 pop'],
  ['E:Is she eating lunch now?', 't joy;glow x'],
  ['ت:وَإِذَا لَمْ نَجِدْ صَفْرَاء، نَطْلُبُهَا وَتَقِفُ فِي الأَمَام!', 't wow;o b;cars s:They v:eat o:lunch g:every_day.;@2.6 cars x:Do s:they v:eat o:lunch g:every_day?;@2.6 fx boing'],
  ['E:Do they eat lunch every day?', 't joy;glow x'],
  ['م:أَحْسَنْتَ يَا تُوت! هَذِهِ هِيَ القَاعِدَةُ الذَّهَبِيَّة.', 'g clap;p a trophy 180 86 96 pop;conf;fx win'] ],

ps1: [
  ['م:كُلَّ صَبَاحٍ تُشْرِقُ الشَّمْس. وَكُلَّ صَبَاحٍ أَشْرَبُ الشَّاي.', 'bg valley;g wave;p sun sun-with-face 95 190 86 rise;m sun 95 74 1800;@2.4 p tea hot-beverage 250 90 74 pop;@3 fx pop'],
  ['م:هَذَا شَيْءٌ يَتَكَرَّر، فَنَسْتَخْدِمُ المُضَارِعَ البَسِيط.', 'clr;g point;p a calendar 80 84 62 pop;@.5 p b calendar 180 84 62 pop;@1 p c calendar 280 84 62 pop;@2 w t 180 146 يتكرر ar'],
  ['E:I play football every day.', 'clr;t joy;cars s:I v:play o:football g:every_day.;p a soccer-ball 180 84 70 drop'],
  ['م:اِنْتَبِهِي! مَعَ {she|شِي} وَ {he|هِي} وَ {it|إِتْ}، يَلْبَسُ الفِعْلُ حَرْفَ {s|إِسْ}.', 'o a;g think;w a 80 84 she sig;@.9 w b 180 84 he sig;@1.7 w c 280 84 it sig;@1.9 cars s:She v:play o:football g:every_day.;@3 fly s sky v > s:She v:plays o:football g:every_day.'],
  ['E:She plays football every day.', 'clr;t joy;glow v;g clap'] ],
ps2: [
  ['ت:يَا عَمّ، كَيْفَ أَعْرِفُ أَنَّهُ مُضَارِعٌ بَسِيط؟', 'bg valley;t wow;g think;w q 180 86 ؟ ar'],
  ['م:مِنَ الإِشَارَات! دَائِماً، عَادَةً، أَحْيَاناً، كُلَّ يَوْم.', 'o q;g point;@1.2 w a 92 66 always sig;@1.2 fx pop;@2.1 w b 262 66 usually sig;@2.1 fx pop;@3 w c 92 136 sometimes sig;@3 fx pop;@3.9 w d 262 136 every_day sig;@3.9 fx pop'],
  ['م:كُلُّهَا تُجِيبُ عَنْ سُؤَالٍ وَاحِد: كَمْ مَرَّة؟', 'g up;@1.9 w h 180 206 كم_مرة؟ ar;@1.9 fx coin'],
  ['E:My father reads every day.', 'clr;t joy;cars s:My_father v:reads g:every_day.;p a open-book 180 84 80 pop;glow g'],
  ['م:وَجَدْنَا كُلَّ يَوْم، إِذَنْ مُضَارِعٌ بَسِيط. مُمْتَاز!', 'g clap;glow g;conf;fx win'] ],
ps3: [
  ['م:هِيَ تَأْكُلُ الغَدَاءَ كُلَّ يَوْم. نُرِيدُ النَّفْي، لَكِنْ لَا تُوجَدُ عَرَبَةٌ صَفْرَاء.', 'bg valley;g think;cars s:She v:eats o:lunch g:every_day.;p a cooked-rice 180 86 80 pop'],
  ['م:نَطْلُبُ وَاحِدَةً مِنَ المُسْتَوْدَع.', 'o a;g up;@.7 cars s:She x:do v:eats o:lunch g:every_day.;@.7 fx whistle'],
  ['ت:شَاهِدُوا! حَرْفُ {s|الإِسْ} هَرَبَ مِنَ الفِعْلِ وَرَكِبَ فِي العَرَبَةِ الصَّفْرَاء!', 't wow;@1.6 fly s v x > s:She x:does v:eat o:lunch g:every_day.'],
  ['م:ثُمَّ نُلْصِقُ {not|نُوتْ}، وَانْتَهَيْنَا.', 'g point;@.7 fly not U x > s:She x:doesn\'t v:eat o:lunch g:every_day.'],
  ["E:She doesn't eat lunch every day.", 't joy;glow x;conf'] ],
ps4: [
  ['م:نُرِيدُ أَنْ نَسْأَل: هَلْ هِيَ تَكْتُبُ قِصَّةً كُلَّ يَوْم؟', 'bg valley;g think;cars s:She v:writes o:a_story g:every_day.;p a notebook 180 86 80 pop'],
  ['م:نَطْلُبُ العَرَبَةَ الصَّفْرَاء، وَتَقِفُ أَمَامَ الجَمِيع.', 'o a;g point;@1.2 cars x:Do s:she v:writes o:a_story g:every_day?;@1.2 fx whistle;@2.3 fly s v x > x:Does s:she v:write o:a_story g:every_day?'],
  ['E:Does she write a story every day?', 't joy;glow x'],
  ['ت:وَمَعَ {they|ذِي} نَسْتَخْدِمُ {do|دُو}، بِدُونِ {s|إِسْ}!', 't ok;@1 cars x:Do s:they v:write o:a_story g:every_day?'],
  ['E:Do they write a story every day?', 't joy;glow x;g clap;conf'] ],

pc1: [
  ['م:هُدُوء! تُوت يَلْعَبُ الكُرَةَ الآن. أَيْنَ الكَامِيرَا؟', 'bg valley;t joy;p a soccer-ball 84 200 58 drop;m a 84 96 420;@.5 m a 84 210 420;@1 m a 84 96 420;@1.5 m a 84 210 420;@2.4 p c camera-with-flash 262 90 86 pop;@3.1 flash;@3.1 fx flip'],
  ['م:إِذَا كُنْتِ تَقْدِرِينَ أَنْ تُصَوِّرِيهِ هَذِهِ اللَّحْظَة، فَهُوَ مُضَارِعٌ مُسْتَمِرّ.', 'g point;@1.6 flash;@1.6 fx flip;@3 w t 180 146 الآن! ar'],
  ['E:I am playing football now.', 'clr;t joy;cars s:I x:am v:playing o:football g:now.;p a soccer-ball 180 84 70 drop'],
  ['م:نَحْتَاجُ العَرَبَةَ الصَّفْرَاء، وَالفِعْلُ يَأْخُذُ {ing|إِنْغْ}.', 'o a;g up;glow x;@2 glow v;@2 w i 180 84 +_ing en;@2 fx pop'],
  ['E:They are playing football now.', 'clr;t joy;cars s:They x:are v:playing o:football g:now.;g clap'] ],
pc2: [
  ['م:اُنْظُرِي! اِسْمَعِي! شَيْءٌ يَحْدُثُ الآن!', 'bg valley;g wave;w a 92 66 Look! sig;fx pop;@.9 w b 262 66 Listen! sig;@.9 fx pop'],
  ['E:Look! The bird is flying.', 't wow;cars s:The_bird x:is v:flying.;p v bird 390 150 64 fade;m v -40 60 2600'],
  ['م:هَذِهِ الإِشَارَاتُ كُلُّهَا تَقُول: الآن!', 'g point;cars ;w c 92 136 now sig;@.6 w d 252 136 at_the_moment sig;@1.8 w h 180 206 الآن! ar;@1.8 fx coin'],
  ['ت:الآن! لَيْسَ أَمْسِ، وَلَيْسَ غَداً!', 't joy;g clap;conf'] ],
pc3: [
  ['م:العَرَبَةُ الصَّفْرَاءُ مَوْجُودَة. مَاذَا نَفْعَلُ يَا تُوت؟', 'bg valley;g think;cars s:She x:is v:eating o:lunch g:now.;glow x'],
  ['ت:نَرْمِي عَلَيْهَا {not|نُوتْ}!', 't joy;@.6 fly not T x > s:She x:isn\'t v:eating o:lunch g:now.'],
  ["E:She isn't eating lunch now.", 't joy;glow x'],
  ['م:صَحِيح! وَلَا نَطْلُبُ {does|دَزْ} هُنَا، لِأَنَّ الصَّفْرَاءَ مَوْجُودَة.', 'g point;@.8 w a 180 84 doesn\'t bad;@1.6 shake a;@1.6 fx no;@3 o a;@3.2 conf'] ],
pc4: [
  ['م:جَاهِزَة لِلْقَفْزَة؟ وَاحِد، اِثْنَان، ثَلَاثَة!', 'bg valley;g wave;cars s:She x:is v:studying o:English g:now.;@1.3 w n 180 84 1 ar;@1.9 w n 180 84 2 ar;@2.6 w n 180 84 3 ar;@3 cars x:Is s:she v:studying o:English g:now?;@3 fx boing;@3.1 o n'],
  ['E:Is she studying English now?', 't joy;g up;glow x;p a red-question-mark 180 84 80 pop'],
  ['ت:وَالجَوَاب: نَعَم، ثُمَّ نَفْسُ العَرَبَةِ الصَّفْرَاء.', 't ok;o a;@1.6 w y 180 84 Yes,_she_is. good;@1.6 fx ok'],
  ['م:قَفْزَةٌ رَائِعَة!', 'g up;conf;fx win'] ],

pp1: [
  ['ت:يَا عَمّ! ضَاعَ مِفْتَاحِي!', 'bg room;t sad;p k key 84 120 70 pop;@.7 m k -60 250 900;@.8 fx no;p d door 262 96 116 pop'],
  ['م:لَا يُهِمُّ مَتَى ضَاع. المُهِمُّ أَنَّ البَابَ مُغْلَقٌ الآن.', 'g think;@1.8 shake d;@1.8 p l locked 262 104 50 pop;@1.8 fx flip'],
  ['م:حَدَثَ مِنْ قَبْل، وَأَثَرُهُ بَاقٍ الآن. هَذَا هُوَ المُضَارِعُ التَّامّ.', 'g point;w a 96 60 قبل sig;@1.6 w b 96 136 الآن ar;@1.6 fx coin'],
  ['E:I have lost my key.', 'clr;t sad;cars s:I x:have v:lost o:my_key.;p k key 180 86 78 pop'],
  ['م:العَرَبَةُ الصَّفْرَاءُ {have|هَافْ} أَوْ {has|هَازْ}، ثُمَّ التَّصْرِيفُ الثَّالِث.', 'g up;o k;glow x;w a 100 84 have sig;@1.7 w b 250 84 has sig;@3 glow v'],
  ['E:She has just eaten lunch.', 'clr;t joy;cars s:She x:has g:just v:eaten o:lunch.;p a cooked-rice 180 86 80 pop;g clap'] ],
pp2: [
  ['م:كَلِمَتَانِ تُحَيِّرَانِ النَّاس: {since|سِنْسْ} وَ {for|فُورْ}.', 'bg room;g think;@1.7 w a 92 74 since sig;@1.7 fx pop;@2.8 w b 262 74 for sig;@2.8 fx pop'],
  ['م:{since|سِنْسْ} لِوَقْتِ البِدَايَة. مَتَى بَدَأ؟', 'g point;o b;p f triangular-flag 262 80 76 drop;@1.4 w t 180 146 متى_بدأ؟ ar'],
  ['E:She has lived here since 2020.', 'clr;t joy;cars s:She x:has v:lived_here g:since_2020.;p h house 180 84 92 pop;glow g'],
  ['م:وَ {for|فُورْ} لِلْمُدَّة. كَمِ المُدَّة؟', 'o h;cars ;g point;w b 92 74 for sig;p r hourglass-not-done 262 80 76 pop;@1.3 w t 180 146 كم_المدة؟ ar'],
  ['E:I have studied English for five years.', 'clr;t joy;cars s:I x:have v:studied o:English g:for_five_years.;glow g'],
  ['ت:وَمَعَهَا إِشَارَاتٌ ثَانِيَة. اُنْظُرِي إِلَيْهَا!', 't ok;cars ;w a 92 66 just sig;@.5 w b 262 66 already sig;@1 w c 92 136 yet sig;@1.5 w d 262 136 ever sig;@1.6 conf'] ],
pp3: [
  ['م:كَلِمَةُ {has|هَازْ} هِيَ العَرَبَةُ الصَّفْرَاء. نُلْصِقُ فِيهَا {not|نُوتْ} مُبَاشَرَةً.', 'bg room;g point;cars s:She x:has g:just v:written o:a_story.;glow x;@2.6 fly not U x > s:She x:hasn\'t v:written o:a_story g:yet.'],
  ["E:She hasn't written a story yet.", 't joy;p a notebook 180 86 78 pop;glow x'],
  ['ت:وَأَيْنَ ذَهَبَتْ {just|جَسْتْ}؟', 't wow;o a;w q 180 84 just? en'],
  ['م:تَحَوَّلَتْ إِلَى {yet|يِتْ}، وَذَهَبَتْ إِلَى آخِرِ القِطَار.', 'g up;@.8 o q;@.8 w y 180 84 yet sig;@.8 fx pop;@1.6 glow g;@2.6 conf'] ],
pp4: [
  ['م:نُرِيدُ أَنْ نَسْأَل: هَلْ كَتَبَتِ القِصَّة؟', 'bg room;g think;cars s:She x:has g:just v:written o:a_story.;p a notebook 180 86 78 pop'],
  ['م:وَالآن، تَقْفِزُ كَلِمَةُ {has|هَازْ} إِلَى الأَمَام!', 'g point;o a;@.8 cars x:Has s:she v:written o:a_story g:yet?;@.8 fx boing'],
  ['E:Has she written a story yet?', 't joy;glow x'],
  ['ت:وَكَلِمَةُ {ever|إِيفَرْ} مَعْنَاهَا: هَلْ سَبَقَ لَكِ؟', 't wow;w e 180 84 ever sig;fx pop'],
  ['E:Have you ever ridden a camel?', 'clr;bg desert;t joy;cars x:Have s:you g:ever v:ridden o:a_camel?;p c two-hump-camel 390 84 92 fade;m c 180 84 1500;g up;conf'] ],

pas1: [
  ['م:كَانَ يَا مَا كَان، قَبْلَ مَلَايِينِ السِّنِين، عَاشَتِ الدِّينَاصُورَات.', 'bg desert;g wave;@1.4 p a volcano 284 84 96 rise;@2.2 p b sauropod 92 100 104 left;@2.9 p c t-rex 190 104 84 rise'],
  ['م:وَانْتَهَى زَمَنُهَا! شَيْءٌ حَدَثَ وَانْتَهَى، يَعْنِي: مَاضِي بَسِيط.', 'g think;@.6 o b;@.9 o c;@1.1 p e bone 140 110 64 drop;@3 w t 180 60 انتهى! ar;@3 fx coin'],
  ['E:I ate lunch yesterday.', 'clr;t joy;cars s:I v:ate o:lunch g:yesterday.;p a cooked-rice 180 86 80 pop'],
  ['م:أَغْلَبُ الأَفْعَالِ تَأْخُذُ {ed|إِي دِي}، وَبَعْضُهَا يُغَيِّرُ شَكْلَهُ كُلَّه.', 'clr;g point;w a 180 66 play_→_played en;@2.4 w b 180 134 eat_→_ate en;@2.4 fx flip'],
  ['ت:وَالجَمِيلُ أَنَّهُ لَا يَتَغَيَّرُ مَعَ أَحَد!', 't joy;clr;cars s:She v:ate o:lunch g:yesterday.;@1.2 cars s:They v:ate o:lunch g:yesterday.;conf;g clap'] ],
pas2: [
  ['ت:مَتَى انْقَرَضَتِ الدِّينَاصُورَات؟', 'bg desert;t wow;p b sauropod 180 92 110 pop'],
  ['م:سُؤَالٌ ذَكِيّ! مَتَى؟ هَذَا هُوَ سُؤَالُ المَاضِي البَسِيط.', 'g up;o b;@1.1 w t 180 84 متى؟ ar;@1.1 fx coin'],
  ['م:أَمْسِ، الأُسْبُوعَ المَاضِي، قَبْلَ يَوْمَيْن.', 'g point;o t;w a 92 66 yesterday sig;fx pop;@.9 w b 262 66 last_week sig;@.9 fx pop;@2.1 w c 180 136 two_days_ago sig;@2.1 fx pop'],
  ['E:He bought a camera two days ago.', 'clr;t joy;cars s:He v:bought o:a_camera g:two_days_ago.;p c camera 180 86 82 pop;glow g'],
  ['م:كُلُّهَا أَوْقَاتٌ انْتَهَتْ. مُمْتَاز!', 'g clap;conf;fx win'] ],
pas3: [
  ['م:هِيَ أَكَلَتِ الغَدَاءَ أَمْسِ. وَالنَّفْيُ يَحْتَاجُ إِلَى {did|دِدْ}.', 'bg desert;g think;cars s:She v:ate o:lunch g:yesterday.;@2.7 cars s:She x:did v:ate o:lunch g:yesterday.;@2.7 fx whistle'],
  ['ت:شَاهِدُوا! {did|دِدْ} أَخَذَتِ المَاضِي، فَرَجَعَ الفِعْلُ إِلَى أَصْلِه!', 't wow;@1.8 fly past v x > s:She x:did v:eat o:lunch g:yesterday.;@2.8 glow v'],
  ['م:ثُمَّ نُلْصِقُ {not|نُوتْ}.', 'g point;@.6 fly not U x > s:She x:didn\'t v:eat o:lunch g:yesterday.'],
  ["E:She didn't eat lunch yesterday.", 't joy;glow x;conf'] ],
pas4: [
  ['م:وَفِي السُّؤَال، تَقِفُ {did|دِدْ} أَمَامَ الجَمِيع.', 'bg desert;g point;cars s:They v:played o:football g:yesterday.;@1.8 cars x:Did s:they v:play o:football g:yesterday?;@1.8 fx boing;p a soccer-ball 180 84 70 drop'],
  ['E:Did they play football yesterday?', 't joy;glow x'],
  ['ت:{did|دِدْ} مَعَ الجَمِيع؟', 't wow;o a;w q 180 84 I_/_she_/_they en'],
  ['م:نَعَم! هَذَا أَسْهَلُ زَمَنٍ فِي الرِّحْلَةِ كُلِّهَا.', 'g up;o q;p t trophy 180 86 90 pop;conf;fx win'] ],

pac1: [
  ['م:كُنْتُ نَائِماً نَوْماً طَوِيلاً جِدّاً.', 'bg night;g sleep;t ok;p z zzz 210 200 54 pop;m z 180 90 2600;p m full-moon-face 70 66 70 fade'],
  ['ت:رِنّ! رِنّ! الهَاتِف!', 't wow;fx ring;o z;p f telephone 180 96 90 drop;@.3 shake f;@.7 g up;@.9 shake f'],
  ['م:النَّوْمُ حَدَثٌ طَوِيل، قَطَعَهُ الهَاتِفُ فَجْأَةً. هَذَا هُوَ المَاضِي المُسْتَمِرّ.', 'g point;o m;m f 180 60 500;bar b 60 300 140;@2 p x high-voltage 180 138 60 drop;@2 fx no'],
  ['E:I was sleeping when the phone rang.', 'clr;t joy;cars s:I x:was v:sleeping g:when_the_phone_rang.'],
  ['م:{was|وُوزْ} أَوْ {were|وِيرْ}، ثُمَّ {ing|إِنْغْ}.', 'g up;w a 78 80 was sig;@.9 w b 180 80 were sig;@2 w c 288 80 +_ing en;glow x;@2 glow v;@2.4 conf'] ],
pac2: [
  ['م:{while|وَايِلْ} كَلِمَةٌ طَوِيلَة، وَ {when|وِنْ} كَلِمَةٌ قَصِيرَة.', 'bg night;g think;w a 180 60 while sig;fx pop;@2.1 w b 180 134 when sig;@2.1 fx pop'],
  ['م:الطَّوِيلَةُ مَعَ الحَدَثِ الطَّوِيل.', 'g point;o b;bar c 60 300 130;@1 glow a'],
  ['E:While I was walking, I saw a fox.', 'clr;t joy;cars g:While s:I x:was v:walking o:...;p f fox 390 96 84 fade;@.9 m f 180 96 700;@1.6 shake f'],
  ['م:وَالقَصِيرَةُ مَعَ الحَدَثِ القَصِير.', 'clr;g point;w b 180 60 when sig;p x high-voltage 180 136 66 drop;fx no'],
  ['E:He was sleeping when the phone rang.', 'clr;t joy;cars s:He x:was v:sleeping g:when_the_phone_rang.;p f telephone 180 90 84 drop;@1 shake f;conf'] ],
pac3: [
  ['م:مَنْ هِيَ العَرَبَةُ الصَّفْرَاءُ هُنَا؟', 'bg night;g think;cars s:She x:was v:playing o:football.;w q 180 84 ؟ ar'],
  ['ت:{was|وُوزْ}! نَرْمِي عَلَيْهَا {not|نُوتْ}.', 't joy;o q;glow x;@1.2 fly not T x > s:She x:wasn\'t v:playing o:football.'],
  ["E:She wasn't playing football when Mom called.", 't joy;cars s:She x:wasn\'t v:playing o:football g:when_Mom_called.'],
  ['م:وَمَعَ {they|ذِي} تَصِير {were|وِيرْ}، ثُمَّ {not|نُوتْ}.', 'g point;@.9 cars s:They x:were v:playing o:football.;@2 fly not U x > s:They x:weren\'t v:playing o:football.'],
  ["E:They weren't playing football when Mom called.", 't joy;cars s:They x:weren\'t v:playing o:football g:when_Mom_called.;conf'] ],
pac4: [
  ['م:قَفْزَةٌ جَدِيدَة! {was|وُوزْ} إِلَى الأَمَام!', 'bg night;g up;cars s:She x:was v:eating o:lunch.;@1.6 cars x:Was s:she v:eating o:lunch?;@1.6 fx boing'],
  ['E:Was she eating lunch when Mom called?', 't joy;cars x:Was s:she v:eating o:lunch g:when_Mom_called?;glow x'],
  ['ت:وَالجَوَاب: نَعَم، ثُمَّ {was|وُوزْ}.', 't ok;@1.3 w y 180 84 Yes,_she_was. good;@1.3 fx ok'],
  ['م:نَفْسُ القَاعِدَةِ الذَّهَبِيَّة. رَائِع!', 'g clap;conf;fx win'] ],

pv1: [
  ['م:النَّحْلُ يَصْنَعُ العَسَل. هَذِهِ جُمْلَةٌ عَادِيَّة.', 'bg valley;g wave;p b honeybee 90 80 76 left;p h honey-pot 270 90 86 pop;@1 m b 200 70 900;cars d:Bees v:make o:honey.'],
  ['E:Bees make honey.', 't ok;glow d'],
  ['ت:لَكِنَّنِي أُحِبُّ العَسَل! أُرِيدُهُ فِي الأَمَام.', 't joy;glow o;shake h'],
  ['م:حَاضِر! العَسَلُ إِلَى الأَمَام، وَالنَّحْلُ إِلَى الخَلْفِ مَعَ {by|بَايْ}.', 'g point;@1.4 cars o:Honey x:is v:made d:by_bees.;@1.4 fx boing'],
  ['E:Honey is made by bees.', 't joy;glow o'],
  ['م:العَرَبَةُ الصَّفْرَاء، ثُمَّ التَّصْرِيفُ الثَّالِث.', 'g up;glow x;@1.6 glow v;@2.2 conf'] ],
pv2: [
  ['م:الرُّزُّ فِي القِدْر. هَلْ يَطْبُخُ الرُّزُّ نَفْسَه؟', 'bg room;g think;p r pot-of-food 180 90 110 drop;@1.8 shake r;@2 w q 280 70 ؟ ar'],
  ['ت:هَا هَا هَا! لَا طَبْعاً!', 't joy;o q;hop'],
  ['م:إِذَنْ هُوَ مَبْنِيٌّ لِلْمَجْهُول.', 'g up;@.6 fx coin;w t 180 172 مبني_للمجهول ar'],
  ['E:Rice is cooked in hot water.', 'o t;t joy;cars o:Rice x:is v:cooked r:in_hot_water.;glow x'],
  ['م:وَإِذَا رَأَيْتِ {by|بَايْ}، فَهِيَ إِشَارَةٌ قَوِيَّة.', 'o r;g point;@.9 w b 180 84 by sig;@.9 fx pop;@2.4 conf'] ],
pv3: [
  ['م:العَسَلُ يَصْنَعُهُ النَّحْل، وَلَيْسَ الفَرَاشَات!', 'bg valley;g think;p h honey-pot 270 90 84 pop;p f butterfly 96 84 78 left;@1.8 shake f;@1.8 fx no'],
  ['م:نُلْصِقُ {not|نُوتْ} بِالعَرَبَةِ الصَّفْرَاء.', 'g point;cars o:Honey x:is v:made d:by_butterflies.;@.9 fly not U x > o:Honey x:isn\'t v:made d:by_butterflies.'],
  ["E:Honey isn't made by butterflies.", 't joy;glow x'],
  ['ت:مِسْكِينَةٌ الفَرَاشَة!', 't sad;m f 180 120 700;@1 t joy;@1 conf'] ],
pv4: [
  ['م:سُؤَالٌ مِنَ البَحْر: هَلِ السَّمَكُ تَأْكُلُهُ القُرُوش؟', 'bg sea;g think;cars o:Fish x:are v:eaten d:by_sharks.;p s shark 300 80 104 right;p f tropical-fish 110 96 60 left'],
  ['م:تَقْفِزُ {are|آرْ} إِلَى الأَمَام.', 'g point;@.7 cars x:Are o:fish v:eaten d:by_sharks?;@.7 fx boing'],
  ['E:Are fish eaten by sharks?', 't ok;glow x;m s 220 80 1500'],
  ['ت:نَعَم! اُهْرُبِي يَا سَمَكَة!', 't wow;@.6 m f -60 60 700;@.6 m s 150 80 900;fx pop;@1.4 conf'] ],

rel1: [
  ['م:قِطَارَانِ قَصِيرَان، وَالكَلَامُ مُكَرَّر.', 'bg valley;g think;cars2 y:She r:helped_me.;cars a:This_is b:the_doctor.;p d stethoscope 180 36 56 pop;@1.8 glow b;@1.8 glow y'],
  ['ت:نَرْبِطُ الجُمْلَتَيْنِ بِوَصْلَة!', 't joy;hop;fx pop'],
  ['م:نَحْذِفُ كَلِمَةَ {she|شِي}، وَنُرَكِّبُ كَلِمَةَ {who|هُو}.', 'g point;@.8 shake y;@1.5 cars2 r:helped_me.;@2.2 cars a:This_is b:the_doctor c:who r:helped_me.;@2.26 cars2 ;@2.2 fx boing'],
  ['E:This is the doctor who helped me.', 't joy;glow c'],
  ['م:جُمْلَةٌ وَاحِدَة، طَوِيلَةٌ وَجَمِيلَة!', 'g up;conf;fx win'] ],
rel2: [
  ['م:{who|هُو} تُشْبِهُ كَلِمَةَ هُوَ. يَعْنِي: إِنْسَان!', 'bg room;g point;w a 110 74 who sig;fx pop;@1 w b 250 74 هو ar;@1 fx pop;@2.2 p p bust-in-silhouette 180 142 64 pop'],
  ['ت:مُعَلِّم، طَبِيب، طَبَّاخ. كُلُّهُمْ {who|هُو}!', 't joy;clr;p a books 80 84 66 pop;@.8 p b stethoscope 180 84 66 pop;@1.6 p c cooking 280 84 66 pop;@2.4 w h 180 146 who sig'],
  ['E:I know a girl who plays chess.', 'clr;t ok;cars a:I_know b:a_girl c:who v:plays o:chess.;p k chess-pawn 180 86 76 pop;glow c'],
  ['م:مُمْتَاز! لِلنَّاسِ نَخْتَارُ {who|هُو}.', 'g clap;conf'] ],
rel3: [
  ['م:{which|وِتْشْ} لِلْأَشْيَاءِ وَالحَيَوَانَات.', 'bg valley;g point;w h 180 40 which sig;fx pop;@1.2 p a camera 80 120 64 pop;@1.7 p b key 180 126 60 pop;@2.2 p c octopus 280 120 66 pop'],
  ['E:An octopus is an animal which lives in the sea.', 'clr;bg sea;t ok;cars b:an_animal c:which v:lives r:in_the_sea.;p c octopus 180 88 96 pop;glow c'],
  ['ت:أَنَا قِطَار! هَلْ أَنَا {which|وِتْشْ}؟', 't wow;o c;hop;w q 180 84 ؟ ar'],
  ['م:هَا هَا! نَعَمْ يَا تُوت، أَنْتَ {which|وِتْشْ}.', 'o q;g clap;t joy;p l locomotive 180 88 90 pop;conf'] ],
rel4: [
  ['م:{that|ذَاتْ} صَدِيقَةُ الجَمِيع: لِلنَّاسِ، وَالأَشْيَاء، وَالحَيَوَانَات.', 'bg room;g up;w h 180 40 that sig;fx pop;@1.6 p a bust-in-silhouette 80 120 62 pop;@2.4 p b package 180 124 62 pop;@3.2 p c cat-face 280 120 64 pop'],
  ['E:The camel that won the race is mine.', 'clr;bg desert;t joy;cars b:The_camel c:that v:won o:the_race...;p f chequered-flag 70 80 70 pop;p c two-hump-camel 390 100 96 fade;m c 150 100 1600'],
  ['م:وَانْتَبِهِي! لَا تُكَرِّرِي الضَّمِيرَ بَعْدَهَا.', 'clr;g think;cars b:The_girl c:who y:she v:plays o:chess.;@1.3 shake y;@1.3 fx no;@2.2 cars b:The_girl c:who v:plays o:chess.;@2.2 fx pop'],
  ['E:The girl who plays chess.', 't joy;glow c;conf'] ],

qk1: [
  ['م:{where|وِيرْ} يَعْنِي: أَيْن. نَسْتَخْدِمُهَا لِلْأَمَاكِن.', 'bg night;g point;w a 110 74 where sig;fx pop;@1 w b 250 74 أين؟ ar;@1 fx pop;@2 p p round-pushpin 180 146 62 drop'],
  ['E:A library is a place where we read books.', 'clr;t joy;cars b:a_place c:where s:we v:read o:books.;p k books 180 86 84 pop;glow c'],
  ['م:إِذَا جَاءَ بَعْدَ الفَرَاغِ أَحَدٌ يَفْعَل، اِخْتَارِي {where|وِيرْ}.', 'g think;o k;glow s;@2.6 glow c'],
  ['E:The desert is a place where camels live.', 'clr;bg desert;t joy;cars b:a_place c:where s:camels v:live.;p c two-hump-camel 110 92 90 left;p d cactus 270 92 76 pop;conf'] ],
qk2: [
  ['م:مَعِي قِطْعَةُ ثَلْج! مَاذَا يَحْدُثُ إِذَا سَخَّنَّاهَا؟', 'bg valley;g wave;p i ice 180 80 90 drop;@2 p f fire 180 160 60 rise;@2 fx no'],
  ['ت:تَذُوب! دَائِماً تَذُوب!', 't joy;@.4 o i;@.5 p w droplet 180 84 76 pop;@.5 fx pop'],
  ['E:If you heat ice, it melts.', 't ok;o f;cars g:If s:you v:heat o:ice, b:it w:melts.;glow w'],
  ['م:حَقِيقَةٌ ثَابِتَة، إِذَنْ مُضَارِعٌ بَسِيطٌ فِي الجِهَتَيْن.', 'g point;o w;w a 100 84 بسيط sig;@1.6 w b 260 84 بسيط sig;@2.4 conf'] ],
qk3: [
  ['م:غُيُومٌ فِي السَّمَاء! رُبَّمَا تُمْطِر.', 'bg valley;g think;p c cloud-with-rain 180 74 104 right;@1.4 p u umbrella-with-rain-drops 262 150 60 pop'],
  ['E:If it rains, we will stay home.', 't ok;o u;cars g:If s:it v:rains, b:we x:will w:stay_home.;m c 100 74 700;@.8 p h house 260 88 90 pop'],
  ['م:جِهَةُ {if|إِفْ} مُضَارِعٌ بَسِيط، وَ {will|وِلْ} فِي الجِهَةِ الثَّانِيَة.', 'clr;g point;glow g;glow v;w a 100 84 بسيط sig;@2 glow x;@2 w b 260 84 will sig'],
  ['ت:لَا تَجْلِسُ {will|وِلْ} بِجَانِبِ {if|إِفْ} أَبَداً!', 't wow;clr;w a 180 84 If_it_will bad;@.8 shake a;@.8 fx no;@2 o a;@2 t joy;@2 conf'] ],
qk4: [
  ['م:تُفَّاحَة، اِثْنَتَان، ثَلَاث! أَقْدِرُ أَنْ أَعُدَّهَا.', 'bg valley;g point;p a red-apple 90 84 66 drop;fx pop;@.8 p b red-apple 180 84 66 drop;@.8 fx pop;@1.6 p c red-apple 270 84 66 drop;@1.6 fx pop'],
  ['م:الأَشْيَاءُ الَّتِي نَعُدُّهَا، مَعَهَا {a few|أَ فْيُو}.', 'g up;@1.6 w f 180 156 a_few sig;@1.6 fx coin'],
  ['ت:وَالحَلِيب؟ كَمْ حَلِيبَة عِنْدَك؟', 'clr;t wow;p m glass-of-milk 180 86 90 pop;w q 270 70 ؟ ar'],
  ['م:هَا هَا! الحَلِيبُ لَا نَعُدُّه. مَعَهُ {a little|أَ لِتِلْ}.', 'o q;g clap;@2.2 w l 180 152 a_little sig;@2.2 fx coin'],
  ['E:I have a few apples and a little milk.', 'clr;t joy;cars s:I v:have g:a_few o:apples...;p a red-apple 120 86 66 pop;p m glass-of-milk 240 86 70 pop;conf'] ]
};
const FTAG = (t) => t.replace(/\{([^|]+)\|[^}]+\}/g, '$1'), FSAY = (t) => t.replace(/\{[^|]+\|([^}]+)\}/g, '$1'), FBARE = (t) => FTAG(t).replace(/[\u064B-\u0652\u0670]/g, '');
if (typeof module !== 'undefined') module.exports = { FILMS, FTAG, FSAY, FBARE };
