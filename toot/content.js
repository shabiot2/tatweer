/* محتوى قطار توت: الشرح والجمل والقطع مكتوبة خصيصاً لهذا البرنامج.
   صيغة الأسئلة المختصرة:
   *جملة فيها ___ و[إشارة]|خيار/خيار/خيار|رقم الصحيح|السبب      (N: نفي ، Q: سؤال)
   ?جملة فيها [الكلمة المطلوبة]|السبب
   #جملة للترتيب|المعنى                                      (_ تربط كلمتين في عربة واحدة) */
const C = {};

C.verbs = {
  play:  { b:'play',  s:'plays',   g:'playing',  p:'played',  pp:'played',  o:'football', ar:'تلعب كرة القدم' },
  eat:   { b:'eat',   s:'eats',    g:'eating',   p:'ate',     pp:'eaten',   o:'lunch',    ar:'تأكل الغداء' },
  write: { b:'write', s:'writes',  g:'writing',  p:'wrote',   pp:'written', o:'a story',  ar:'تكتب قصة' },
  study: { b:'study', s:'studies', g:'studying', p:'studied', pp:'studied', o:'English',  ar:'تدرس الإنجليزي' }
};
C.passive = {
  honey:   { s:'Honey',   x:'is',  v:'made',    r:'by bees',   act:['Bees','make','honey'],     ar:'العسل يصنعه النحل' },
  stories: { s:'Stories', x:'are', v:'written', r:'by Sara',   act:['Sara','writes','stories'], ar:'القصص تكتبها سارة' },
  fish:    { s:'Fish',    x:'are', v:'eaten',   r:'by sharks', act:['Sharks','eat','fish'],     ar:'السمك تأكله القروش' }
};
C.couple = [
  { a:['This is','the doctor.'], b:['She','helped me.'], w:'who', full:'This is the doctor who helped me.', why:'the doctor إنسانة: نحذف She ونركّب who.' },
  { a:['This is','the camera.'], b:['It','takes great photos.'], w:'which', full:'This is the camera which takes great photos.', why:'the camera شيء: نحذف It ونركّب which.' },
  { a:['I saw','an eagle.'], b:['It','was flying.'], w:'that', full:'I saw an eagle that was flying.', why:'that تنفع للناس وللحيوانات وللأشياء.' }
];

/* محرك الجمل: يرجّع عربات الجملة بالترتيب */
C.make = (t, subj, vb, form) => {
  const out = (a) => {
    a = a.filter(x => x && x.t);
    a[0] = { ...a[0], t: a[0].t[0].toUpperCase() + a[0].t.slice(1) };
    const z = a.length - 1; a[z] = { ...a[z], t: a[z].t + (form === 'q' ? '?' : '.') };
    return a;
  };
  const neg = (x) => form !== 'n' ? { k:'aux', r:'aux', t:x } :
    x === 'am' ? { k:'aux', r:'aux', t:'am not', n:' not' } : { k:'aux', r:'aux', t:x + "n't", n:"n't" };
  if (t === 'pv') {
    const p = C.passive[vb], S = { k:'o', r:'obj', t: form === 'q' ? (p.s === 'English' ? p.s : p.s.toLowerCase()) : p.s };
    const v = { k:'v', r:'verb', t:p.v }, r = { k:'doer', r:'sub', t:p.r };
    return out(form === 'q' ? [neg(p.x), S, v, r] : [S, neg(p.x), v, r]);
  }
  const V = C.verbs[vb], who = form === 'q' && subj === 'I' ? 'you' : subj, third = who === 'She';
  const S = { k:'s', r:'sub', t: who === 'I' ? 'I' : form === 'q' ? who.toLowerCase() : who };
  const O = { k:'ob', r:'obj', t:V.o }, sg = (x, k) => ({ k:k || 'sig', r:'sig', t:x });
  const v = (x) => ({ k:'v', r:'verb', t:x });
  const be = who === 'I' ? 'am' : third ? 'is' : 'are', was = who === 'I' || third ? 'was' : 'were';
  const line = (x, vv, rest) => form === 'q' ? out([neg(x), S, vv, ...rest]) : out([S, neg(x), vv, ...rest]);
  if (t === 'ps')  return form === 'a' ? out([S, v(third ? V.s : V.b), O, sg('every day')]) : line(third ? 'does' : 'do', v(V.b), [O, sg('every day')]);
  if (t === 'pas') return form === 'a' ? out([S, v(V.p), O, sg('yesterday')]) : line('did', v(V.b), [O, sg('yesterday')]);
  if (t === 'pc')  return line(be, v(V.g), [O, sg('now')]);
  if (t === 'pac') return line(was, v(V.g), [O, sg('when Mom called')]);
  if (t === 'pp')  return form === 'a' ? out([S, neg(third ? 'has' : 'have'), sg('just', 'just'), v(V.pp), O]) : line(third ? 'has' : 'have', v(V.pp), [O, sg('yet')]);
};
C.text = (a) => a.map(x => x.t).join(' ');

/* وش اللي تغيّر؟ */
C.why = (t, subj, vb, form) => {
  const she = subj === 'She', y = form === 'q' && subj === 'I' ? ' ولما نسأل أحد، I تصير you.' : '';
  const W = {
    ps: { a: she ? 'مع She الفعل ياخذ s.' : 'مع ' + subj + ' الفعل يبقى مثل ما هو، بدون s.',
          n: she ? 'ما فيه عربة صفراء، فطلبنا does. أخذت حرف s من الفعل، ولصقنا فيها not.' : 'ما فيه عربة صفراء، فطلبنا do ولصقنا فيها not.',
          q: (she ? 'طلبنا Does وحطيناها قدام. أخذت حرف s من الفعل.' : 'طلبنا Do وحطيناها قدام.') + y },
    pc: { a: 'مع ' + subj + ' نستخدم ' + (subj === 'I' ? 'am' : she ? 'is' : 'are') + '، والفعل ياخذ ing.',
          n: 'العربة الصفراء موجودة، فلصقنا فيها not وبس.', q: 'العربة الصفراء راحت قدام وبس.' + y },
    pp: { a: 'مع ' + subj + ' نستخدم ' + (she ? 'has' : 'have') + '، والفعل بالتصريف الثالث.',
          n: 'لصقنا not بالصفراء، و just صارت yet آخر الجملة.', q: 'الصفراء راحت قدام، و just صارت yet آخر الجملة.' + y },
    pas:{ a: 'الماضي نفسه مع كل الفاعلين. ما فيه s هنا.',
          n: 'طلبنا did ولصقنا فيها not. أخذت الماضي كله، فرجع الفعل لأصله.', q: 'طلبنا Did وحطيناها قدام، فرجع الفعل لأصله.' + y },
    pac:{ a: 'مع ' + subj + ' نستخدم ' + (subj === 'They' ? 'were' : 'was') + '، والفعل ياخذ ing.',
          n: 'العربة الصفراء موجودة، فلصقنا فيها not وبس.', q: 'العربة الصفراء راحت قدام وبس.' + y },
    pv: { a: (C.passive[vb] || {}).x === 'is' ? 'شيء واحد أو ما ينعد، فمعه is، ثم التصريف الثالث.' : 'جمع، فمعه are، ثم التصريف الثالث.',
          n: 'لصقنا not بالعربة الصفراء وبس.', q: 'العربة الصفراء راحت قدام وبس.' }
  };
  return W[t][form];
};

const ST = ['الفكرة', 'الإشارات', 'النفي', 'السؤال', 'التحدي'], SW = ['البطاقات', 'اسمعي', 'التهجئة'];
C.days = [
  { t:'اليوم الأول', p:'المضارع بأنواعه الثلاثة', l:['go', 'ps', 'pc', 'pp', 'w1'] },
  { t:'اليوم الثاني', p:'الماضي والمبني للمجهول', l:['pas', 'pac', 'pv', 'w2'] },
  { t:'اليوم الثالث', p:'الوصلات ثم الاختبار الكبير', l:['rel', 'qk', 'w3', 'w4'] }
];

C.lines = {
go: { n:'محطة البداية', e:'The golden rule', st:['الجملة قطار', 'النفي', 'السؤال'], s:[
  [ { k:'show', h:'الجملة قطار، وكل كلمة عربة', p:'العربة الصفراء اسمها المساعد، وهي أهم عربة: هي اللي تسوي النفي والسؤال.', tn:'pc', sb:'She', vb:'eat', lab:1 },
    { k:'signs', h:'العربات الصفراء', p:'المسي كل وحدة واسمعيها. هذي كل المساعدات اللي تحتاجينها.', l:[['am, is, are','للآن'],['was, were','للماضي'],['have, has','للتام'],['do, does, did','نطلبها إذا ما فيه صفراء']] },
    '?They [are] playing football.|are هي العربة الصفراء.', '?She [has] finished her homework.|has هي العربة الصفراء.', '?He [was] sleeping.|was هي العربة الصفراء.' ],
  [ { k:'train', h:'النفي: not تركب على الصفراء', p:'المسي زر النفي وشوفي وش يصير.', tn:'pc', vb:'play', m:'an' },
    { k:'train', h:'وإذا ما فيه عربة صفراء؟', p:'نطلب وحدة من المستودع: do أو does أو did.', tn:'ps', vb:'play', m:'an' },
    "*N:They are playing.|They aren't playing./They don't playing./They not playing.|1|are صفراء موجودة، فنلصق فيها not.",
    "*N:She likes tea.|She isn't like tea./She doesn't likes tea./She doesn't like tea.|3|ما فيه صفراء، فطلبنا does، وهي أخذت حرف s." ],
  [ { k:'train', h:'السؤال: الصفراء تروح قدام', p:'المسي زر السؤال وتابعي العربة الصفراء.', tn:'pc', vb:'eat', m:'aq' },
    { k:'train', h:'ما فيه صفراء؟ نطلب وحدة', p:'نفس الفكرة: do أو does أو did تجي وتوقف قدام.', tn:'ps', vb:'eat', m:'aq' },
    '#Are they playing football?|هل يلعبون كرة القدم؟', '#Does she like tea?|هل تحب الشاي؟',
    "*Q:He is reading.|Does he reading?/Is he reading?/He is reading?|2|is صفراء موجودة، فتروح قدام." ] ] },

ps: { n:'المضارع البسيط', e:'Present Simple', w:'شيء يتكرر: عادة أو حقيقة', s:[
  [ { k:'idea', h:'شيء يتكرر', p:'نستخدمه للعادات والحقائق: شيء تسوينه كل يوم، أو شيء صحيح دائماً.', ex:['I drink milk every day.','أشرب الحليب كل يوم.'] },
    { k:'train', h:'مين ياخذ s؟', p:'غيّري الفاعل وراقبي الفعل.', tn:'ps', vb:'play', m:'a' },
    { k:'tip', h:'حيلة الحفظ', p:'كلمة she فيها حرف s، فالفعل معها ياخذ s. ومثلها he و it.', bad:'She play football.', good:'She plays football.', why:'بعض الأفعال تاخذ es أو ies: go ← goes ، watch ← watches ، study ← studies' },
    '*My sister ___ tea every day.|drink/drinks/drinking|2|My sister = she، فالفعل ياخذ s.',
    '*They ___ to school by bus.|go/goes/going|1|مع they الفعل بدون s.',
    '*A tortoise ___ slowly.|walk/walking/walks|3|A tortoise = it، فالفعل ياخذ s.' ],
  [ { k:'signs', h:'إشارات المضارع البسيط', p:'المسي كل إشارة واسمعيها.', l:[['every day','كل يوم'],['always','دائماً'],['usually','عادةً'],['often','كثيراً'],['sometimes','أحياناً'],['never','أبداً']], trick:'كلها تجاوب على سؤال واحد: كم مرة؟ إذا الكلمة تقول لك كم مرة يتكرر الشيء، فهو مضارع بسيط.' },
    '?Sara [always] drinks milk.|always = دائماً، تقول لنا كم مرة.', '?We [usually] play chess at home.|usually = عادةً، تقول لنا كم مرة.', '?My father reads [every day].|every day = كل يوم، تقول لنا كم مرة.', '?He [never] eats fish.|never = أبداً، يعني ولا مرة.' ],
  [ { k:'train', h:'don’t و doesn’t', p:'جرّبي النفي مع She وشوفي وين راح حرف s.', tn:'ps', vb:'eat', m:'an' },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'حرف s ينكتب مرة وحدة بس.', bad:'She doesn’t plays chess.', good:"She doesn't play chess.", why:'does أخذت حرف s من الفعل، فما نعيده.' },
    "*He ___ like milk.|don't/doesn't/isn't|2|He ياخذ doesn't.", "*We ___ go to school on Fridays.|don't/doesn't/aren't|1|We تاخذ don't.",
    "#She doesn't eat fish.|هي لا تأكل السمك.", "#They don't play chess.|هم لا يلعبون الشطرنج." ],
  [ { k:'train', h:'Do و Does قدام', p:'جرّبي السؤال مع They، ثم مع She.', tn:'ps', vb:'write', m:'aq' },
    { k:'tip', h:'الجواب القصير', p:'نرد بنفس العربة الصفراء اللي في السؤال.', good:'Does she like tea? Yes, she does.', why:'Does ← does ، Do ← do' },
    '*___ she play football?|Do/Does/Is|2|she تاخذ Does.', '*Do you like insects? — Yes, I ___.|do/does/am|1|نرد بنفس المساعد: Do ← do',
    '#Do you like insects?|هل تحبين الحشرات؟', '#Does he go to_school?|هل يذهب إلى المدرسة؟' ],
  `*The sun ___ in the east.|rise/rises/rising|2|حقيقة دائمة، و The sun = it.
   *Eagles ___ fish.|eat/eats/eating|1|Eagles جمع = they، بدون s.
   *My brother ___ his teeth [every day].|brush/brushing/brushes|3|My brother = he، والفعل آخره sh فياخذ es.
   *She [never] ___ coffee.|drink/drinks/drinking|2|never إشارة مضارع بسيط، و she معها s.
   *They ___ live in the desert.|don't/doesn't/isn't|1|They تاخذ don't.
   *___ your mother work in a hospital?|Do/Is/Does|3|your mother = she، فالسؤال بـ Does.
   *He doesn't ___ football.|plays/play/playing|2|بعد doesn't الفعل يرجع لأصله بدون s.
   *[How often] do you read? — I read ___.|now/every day/yesterday|2|السؤال: كم مرة؟ والجواب every day.` ] },

pc: { n:'المضارع المستمر', e:'Present Continuous', w:'شيء يصير الآن', s:[
  [ { k:'idea', h:'يصير الآن', p:'اسألي نفسك: أقدر أصوّره بالجوال هذي اللحظة؟ إذا نعم، فهو مضارع مستمر.', ex:['I am reading a book now.','أنا أقرأ كتاباً الآن.'] },
    { k:'train', h:'am أو is أو are ، ثم ing', p:'غيّري الفاعل وراقبي العربة الصفراء.', tn:'pc', vb:'write', m:'a' },
    { k:'tip', h:'لا تنسين الصفراء', p:'الفعل مع ing ما يمشي لحاله، لازم معه مساعد.', bad:'She playing now.', good:'She is playing now.', why:'إملاء ing: write ← writing بدون e ، swim ← swimming بحرفين m' },
    '*I ___ writing a story now.|is/am/are|2|I دائماً معها am.', '*Look! The bird ___ flying.|are/am/is|3|The bird = it، ومعها is.', '*The boys are ___ football.|play/plays/playing|3|بعد are الفعل ياخذ ing.' ],
  [ { k:'signs', h:'إشارات المضارع المستمر', p:'المسي كل إشارة واسمعيها.', l:[['now','الآن'],['right now','الآن حالاً'],['at the moment','في هذه اللحظة'],['Look!','انظري!'],['Listen!','اسمعي!'],['today','اليوم']], trick:'كلها تقول لك: الآن! حتى Look و Listen، لأن أحد يناديك تشوفين شيء يصير قدامك.' },
    '?She is cooking [now].|now = الآن.', '?[Listen!] The baby is crying.|Listen! يعني الصوت الآن.', '?They are playing chess [at the moment].|at the moment = في هذه اللحظة.', '?[Look!] The swan is swimming.|Look! يعني شوفي الآن.' ],
  [ { k:'train', h:'not على am و is و are', p:'الصفراء موجودة، ما نحتاج نطلب شيء.', tn:'pc', vb:'eat', m:'an' },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'ما نخلط بين عربتين صفراء.', bad:'She doesn’t playing.', good:"She isn't playing.", why:'عندنا is جاهزة، فما نطلب does.' },
    "*They ___ sleeping now.|don't/aren't/isn't|2|They معها are، ونفيها aren't.", "*I ___ eating now.|am not/don't/isn't|1|I معها am، ونفيها am not.",
    "#He isn't reading now.|هو لا يقرأ الآن.", "#We aren't playing chess.|نحن لا نلعب الشطرنج." ],
  [ { k:'train', h:'am و is و are تروح قدام', p:'بس نبدّل الأماكن.', tn:'pc', vb:'study', m:'aq' },
    '*___ they swimming now?|Do/Is/Are|3|they معها are، وتروح قدام.', '*Is she cooking? — Yes, she ___.|is/does/cooks|1|نرد بنفس المساعد: Is ← is',
    '#Are you studying now?|هل تدرسين الآن؟', '#Is the_camel drinking water?|هل يشرب الجمل الماء؟' ],
  `*[Listen!] Someone ___ at the door.|knocks/is knocking/knock|2|Listen! يعني يصير الآن.
   *My mother ___ dinner [at the moment].|is cooking/cooks/cook|1|at the moment = الآن.
   *We ___ TV [now].|watch/are watching/is watching|2|We معها are، والفعل ياخذ ing.
   *I usually walk to school, but [today] I ___ the bus.|take/takes/am taking|3|العادة walk، لكن اليوم شيء مؤقت يصير الآن.
   *The children ___ sleeping.|isn't/aren't/don't|2|The children = they، ونفيها aren't.
   *___ it raining [now]?|Does/Are/Is|3|it معها is.
   *She is ___ a letter.|writing/writeing/writting|1|نحذف e ونضيف ing.
   *He ___ football [every Friday].|is playing/plays/play|2|انتبهي! every Friday يعني يتكرر، فهو مضارع بسيط.` ] },

pp: { n:'المضارع التام', e:'Present Perfect', w:'صار قبل، وأثره باقي الآن', s:[
  [ { k:'idea', h:'صار قبل، وأثره باقي', p:'ضاع مفتاحي قبل، وللحين ما لقيته. الفعل صار في الماضي، بس نتيجته قدامك الآن.', ex:['I have lost my key.','أضعتُ مفتاحي، وما زال ضائعاً.'] },
    { k:'train', h:'have أو has ، ثم التصريف الثالث', p:'مع she و he و it نستخدم has، ومع الباقي have.', tn:'pp', vb:'eat', m:'a' },
    { k:'tip', h:'وش يعني التصريف الثالث؟', p:'كل فعل له ثلاث صور، مثل go, went, gone. المضارع التام ياخذ الصورة الثالثة دائماً.', bad:'She has went home.', good:'She has gone home.', why:'كل التصاريف موجودة بالصوت في دفتر الأفعال.' },
    '*She ___ finished her homework.|have/has/is|2|she معها has.', '*They have ___ lunch.|eat/ate/eaten|3|بعد have التصريف الثالث: eat, ate, eaten', '*I ___ seen this movie before.|have/has/am|1|I معها have.' ],
  [ { k:'signs', h:'إشارات المضارع التام', p:'المسي كل إشارة واسمعيها.', l:[['just','للتو'],['already','انتهى من قبل'],['yet','حتى الآن'],['ever','من قبل؟'],['since','منذ'],['for','لمدة']], trick:'since تجاوب: متى بدأ؟ مثل since 2020 و since Monday. أما for فتجاوب: كم المدة؟ مثل for two years و for three days.' },
    '?He has [just] arrived.|just = للتو.', '?Have you [ever] seen an octopus?|ever = من قبل؟ وتجي في السؤال.', "?I haven't finished [yet].|yet = حتى الآن، وتجي آخر الجملة.", '?She has lived here [since] 2020.|since = منذ، وبعدها وقت البداية.',
    '*I have studied English ___ five years.|since/for/ago|2|five years مدة، فنستخدم for.' ],
  [ { k:'train', h:'haven’t و hasn’t', p:'راقبي كلمة just: في النفي تصير yet.', tn:'pp', vb:'write', m:'an' },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'العربة الصفراء هنا هي has نفسها.', bad:'She doesn’t have finished.', good:"She hasn't finished.", why:'نلصق not في has مباشرة، وما نطلب does.' },
    "*We ___ eaten yet.|hasn't/haven't/don't|2|We معها have، ونفيها haven't.", "*He hasn't ___ the letter yet.|write/wrote/written|3|بعد hasn't التصريف الثالث: written",
    "#She hasn't finished her homework.|هي لم تنتهِ من واجبها.", "#I haven't seen an_octopus.|لم أرَ أخطبوطاً." ],
  [ { k:'train', h:'Have و Has تروح قدام', p:'نفس القاعدة الذهبية.', tn:'pp', vb:'play', m:'aq' },
    '*___ you ever ridden a camel?|Have/Did/Do|1|ever مع التصريف الثالث ridden يعني Have.', "*Has she arrived? — No, she ___.|didn't/haven't/hasn't|3|نرد بنفس المساعد: Has ← hasn't",
    '#Have you finished yet?|هل انتهيتِ؟', '#Has he ever seen a_tiger?|هل رأى نمراً من قبل؟' ],
  `*She has lived here ___ 2020.|for/since/ago|2|2020 وقت البداية، فنستخدم since.
   *We have known her ___ three years.|for/since/last|1|three years مدة، فنستخدم for.
   *I have [already] ___ my homework.|do/did/done|3|بعد have التصريف الثالث: do, did, done
   *He ___ [just] left.|have/has/is|2|He معها has.
   *They haven't arrived ___.|yet/just/already|1|في النفي نستخدم yet آخر الجملة.
   *I ___ him [yesterday].|have seen/saw/seen|2|yesterday وقت انتهى، فهو ماضي بسيط مو تام.
   *Have you ___ been to Jeddah?|yet/ago/ever|3|ever = من قبل؟ وتجي في السؤال.
   *She ___ collected stamps [since] she was six.|has/have/was|1|since إشارة المضارع التام، و she معها has.` ] },

pas: { n:'الماضي البسيط', e:'Past Simple', w:'شيء صار وانتهى', s:[
  [ { k:'idea', h:'صار وانتهى', p:'شيء صار في وقت معروف في الماضي وخلص.', ex:['I visited my grandmother yesterday.','زرتُ جدتي أمس.'] },
    { k:'train', h:'أسهل زمن', p:'غيّري الفاعل: الفعل ما يتغيّر أبداً.', tn:'pas', vb:'write', m:'a' },
    { k:'tip', h:'ed أو شكل خاص', p:'أغلب الأفعال تاخذ ed مثل played. وبعضها له شكل خاص ينحفظ: go ← went ، eat ← ate ، see ← saw', bad:'I goed to school.', good:'I went to school.', why:'وماضي am و is هو was، وماضي are هو were.' },
    '*We ___ football yesterday.|play/played/plays|2|yesterday يعني ماضي، فنضيف ed.', '*She ___ to Makkah last week.|goes/goed/went|3|go له شكل خاص: went', '*They ___ at home last night.|were/was/are|1|They في الماضي معها were.' ],
  [ { k:'signs', h:'إشارات الماضي البسيط', p:'المسي كل إشارة واسمعيها.', l:[['yesterday','أمس'],['last night','الليلة الماضية'],['last week','الأسبوع الماضي'],['two days ago','قبل يومين'],['in 2020','في سنة 2020'],['when I was five','لما كان عمري خمس']], trick:'كلها تجاوب على سؤال: متى صار؟ والوقت خلص وانتهى.' },
    '?I saw a fox [yesterday].|yesterday = أمس، وقت انتهى.', '?He bought a camera two days [ago].|ago = قبل، وتجي بعد المدة.', '?We went to Abha [last summer].|last summer = الصيف الماضي.', '?She learned to swim [in 2020].|in 2020 سنة انتهت.' ],
  [ { k:'train', h:'didn’t مع كل الفاعلين', p:'راقبي الفعل: كيف يرجع لأصله.', tn:'pas', vb:'eat', m:'an' },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'الماضي ينكتب مرة وحدة بس.', bad:'I didn’t went.', good:"I didn't go.", why:'did أخذت الماضي كله، فالفعل يرجع لأصله. أما was و were فهي صفراء جاهزة: wasn’t و weren’t' },
    "*He didn't ___ his lunch.|ate/eat/eaten|2|بعد didn't الفعل يرجع لأصله.", "*They ___ at school yesterday.|didn't/wasn't/weren't|3|ما فيه فعل ثاني، فننفي were.",
    "#She didn't write the_story.|هي لم تكتب القصة.", "#We didn't go to_school.|لم نذهب إلى المدرسة." ],
  [ { k:'train', h:'Did قدام دائماً', p:'Did وحدة لكل الفاعلين.', tn:'pas', vb:'play', m:'aq' },
    '*___ you see the eagle yesterday?|Did/Do/Were|1|yesterday يعني ماضي، فالسؤال بـ Did.', '*Did she ___ a story?|wrote/write/written|2|بعد Did الفعل يرجع لأصله.',
    '#Did you visit your_grandmother?|هل زرتِ جدتك؟', '#Did he buy a_camera?|هل اشترى كاميرا؟' ],
  `*I ___ a butterfly in the garden [yesterday].|see/saw/seen|2|see ماضيه saw.
   *They ___ in Riyadh [in 2019].|live/lives/lived|3|in 2019 وقت انتهى.
   *She ___ her elbow [last week].|hurt/hurts/hurting|1|hurt ما يتغيّر: hurt, hurt, hurt
   *We didn't ___ TV [last night].|watched/watch/watching|2|بعد didn't الفعل يرجع لأصله.
   *___ he break his toe [last week]?|Does/Was/Did|3|last week يعني ماضي، فالسؤال بـ Did.
   *He took medicine two hours ___.|ago/since/last|1|ago = قبل، وتجي بعد المدة.
   *The weather ___ hot [yesterday].|were/is/was|3|The weather = it، وماضي is هو was.
   *I ___ my key. I can't open the door now.|have lost/lose/was losing|1|النتيجة موجودة الآن، فهو مضارع تام.` ] },

pac: { n:'الماضي المستمر', e:'Past Continuous', w:'كان يصير لما قطعه شيء', s:[
  [ { k:'idea', h:'كنتِ في النص، وفجأة', p:'شيء طويل كان شغّال في الماضي، وقطعه شيء قصير.', ex:['I was sleeping when the phone rang.','كنتُ نائمة عندما رنّ الهاتف.'] },
    { k:'train', h:'was أو were ، ثم ing', p:'مع I و she نستخدم was، ومع they نستخدم were.', tn:'pac', vb:'study', m:'a' },
    { k:'tip', h:'قارني', p:'نفس المضارع المستمر بالضبط، بس العربة الصفراء لبست ملابس الماضي.', bad:'They was playing.', good:'They were playing.', why:'am و is ← was ، are ← were' },
    '*She ___ cooking when I came home.|were/was/is|2|she في الماضي معها was.', '*They were ___ when it rained.|swim/swam/swimming|3|بعد were الفعل ياخذ ing.', "*I ___ reading at 8 o'clock last night.|was/were/am|1|I في الماضي معها was." ],
  [ { k:'signs', h:'إشارات الماضي المستمر', p:'المسي كل إشارة واسمعيها.', l:[['while','بينما'],['when','عندما'],["at 8 o'clock last night",'الساعة 8 أمس']], trick:'while أطول من when: الكلمة الطويلة مع الحدث الطويل (was أو were مع ing)، والكلمة القصيرة مع الحدث القصير (ماضي بسيط).' },
    '?[While] I was walking, I saw a fox.|while مع الحدث الطويل: was walking', '?He was sleeping [when] the phone rang.|when مع الحدث القصير: rang', "?We were studying [at 8 o'clock last night].|وقت محدد في الماضي، والشيء كان شغّال.",
    '*[While] she ___, she fell over.|runs/is running/was running|3|بعد while الحدث الطويل: was running', '*He was sleeping [when] the phone ___.|rings/rang/is ringing|2|بعد when الحدث القصير: ماضي بسيط.' ],
  [ { k:'train', h:'wasn’t و weren’t', p:'الصفراء موجودة، نلصق فيها not.', tn:'pac', vb:'play', m:'an' },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'did ما تجي مع ing أبداً.', bad:'I didn’t sleeping.', good:"I wasn't sleeping.", why:'عندنا was جاهزة، فما نطلب did.' },
    "*He ___ playing when I called.|didn't/wasn't/weren't|2|He معها was، ونفيها wasn't.", "*We ___ sleeping at 10 last night.|weren't/wasn't/didn't|1|We معها were، ونفيها weren't.",
    "#She wasn't reading a_book.|هي لم تكن تقرأ كتاباً.", "#They weren't playing football.|هم لم يكونوا يلعبون كرة القدم." ],
  [ { k:'train', h:'Was و Were تروح قدام', p:'نفس القاعدة الذهبية.', tn:'pac', vb:'eat', m:'aq' },
    '*___ they playing when it rained?|Was/Were/Did|2|they معها were.', "*Was he sleeping? — No, he ___.|didn't/isn't/wasn't|3|نرد بنفس المساعد: Was ← wasn't",
    '#Were you sleeping?|هل كنتِ نائمة؟', '#Was she cooking dinner?|هل كانت تطبخ العشاء؟' ],
  `*[While] we ___ dinner, the phone rang.|are eating/were eating/eat|2|while مع الحدث الطويل: were eating
   *I was reading [when] my friend ___.|was calling/calls/called|3|بعد when الحدث القصير: ماضي بسيط.
   *He ___ running [when] he broke his toe.|were/was/did|2|He معها was.
   *The firefighters ___ working [at 3 o'clock last night].|were/was/are|1|The firefighters = they، ومعها were.
   *She was walking home [when] it ___ to rain.|starts/is starting/started|3|الحدث القصير ماضي بسيط.
   *___ you studying [at 9 last night]?|Was/Did/Were|3|you معها were.
   *___ I was drawing, my brother was playing.|While/Ago/Since|1|حدثان طويلان في نفس الوقت، فنستخدم while.
   *[Yesterday] I ___ lunch, then I washed the dishes.|was eating/ate/eaten|2|حدثان ورا بعض وكل واحد انتهى، فهو ماضي بسيط.` ] },

pv: { n:'المبني للمجهول', e:'Present Passive', w:'الشيء أهم من اللي سواه', st:['الفكرة', 'الإشارات', 'النفي', 'السؤال', 'التحدي'], s:[
  [ { k:'swap', h:'القطار يلف', p:'المسي «حوّلي»: المفعول يروح قدام، والفاعل يروح ورا مع by.' },
    { k:'tip', h:'الوصفة', p:'am أو is أو are ، ثم التصريف الثالث. نستخدمه لما يهمنا الشيء، أو ما نعرف مين سواه.', bad:'Honey is make by bees.', good:'Honey is made by bees.', why:'is للمفرد وللشيء اللي ما ينعد، و are للجمع.' },
    '*Stories ___ written by Sara.|is/are/am|2|Stories جمع، ومعها are.', '*Honey is ___ by bees.|make/making/made|3|بعد is التصريف الثالث: make, made, made', '*Insects ___ eaten by birds.|are/is/do|1|Insects جمع، ومعها are.' ],
  [ { k:'signs', h:'إشارات المبني للمجهول', p:'المسي كل إشارة واسمعيها.', l:[['by','بواسطة'],['is made','يُصنع'],['are found','توجد'],['is spoken','يُتحدث بها'],['are eaten','تُؤكل'],['is grown','يُزرع']], trick:'اسألي: هل الفاعل يقدر يسوي الفعل بنفسه؟ الرز ما يطبخ نفسه! إذا الجواب لا، فهو مبني للمجهول.' },
    '?Honey is made [by] bees.|by تقول لنا مين سوى الشيء.', '*Rice ___ in hot water.|cook/is cooked/are cooked|2|الرز ما يطبخ نفسه، فهو مبني للمجهول.', '*My mother ___ rice every day.|cooks/is cooked/are cooked|1|الأم تطبخ بنفسها، فهي جملة عادية.', '*English ___ in many countries.|speaks/is spoken/speak|2|اللغة ما تتكلم بنفسها: is spoken' ],
  [ { k:'train', h:'isn’t و aren’t', p:'الصفراء موجودة، نلصق فيها not.', tn:'pv', vb:'honey', m:'an' },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'ما نطلب do ولا does، لأن الصفراء موجودة.', bad:'Tigers don’t found in the sea.', good:"Tigers aren't found in the sea.", why:'aren’t ثم التصريف الثالث found.' },
    "*Sharks ___ found in the desert.|isn't/don't/aren't|3|Sharks جمع، ونفيها aren't.", "*Milk isn't ___ in the oven.|keep/kept/keeping|2|التصريف الثالث: keep, kept, kept",
    "#Honey isn't made by butterflies.|العسل لا تصنعه الفراشات.", "#Sharks aren't found in the_desert.|القروش لا توجد في الصحراء." ],
  [ { k:'train', h:'Is و Are تروح قدام', p:'نفس القاعدة الذهبية.', tn:'pv', vb:'fish', m:'aq' },
    '*___ English spoken in Canada?|Is/Are/Does|1|English مفرد، ومعها is.', '*Are eagles found in Saudi Arabia? — Yes, they ___.|do/is/are|3|نرد بنفس المساعد: Are ← are',
    '#Is honey made by bees?|هل يصنع النحل العسل؟', '#Are camels found in the_desert?|هل توجد الجمال في الصحراء؟' ],
  `*Beetles ___ [by] birds.|eat/are eaten/is eaten|2|فيه by، و Beetles جمع: are eaten
   *Nests ___ [by] birds.|are built/is built/build|1|Nests جمع: are built
   *Medicine ___ at the pharmacy.|sells/are sold/is sold|3|الدواء ما يبيع نفسه، و Medicine مفرد.
   *Crocodiles ___ found in the mountains.|isn't/aren't/don't|2|Crocodiles جمع، ونفيها aren't.
   *___ these photos taken [by] a journalist?|Is/Do/Are|3|these photos جمع، ومعها Are.
   *This story ___ [by] many children.|is read/reads/are read|1|This story مفرد: is read
   *The pilot ___ the airplane.|is flown/flies/are flown|2|الطيار يقود بنفسه، فهي جملة عادية.
   *Arabic is ___ in Saudi Arabia.|speak/spoke/spoken|3|التصريف الثالث: speak, spoke, spoken` ] },

rel: { n:'who و which و that', e:'Relative Pronouns', w:'وصلات تربط جملتين', st:['الوصلة', 'who', 'which', 'that', 'التحدي'], s:[
  [ { k:'couple', h:'وصلة بين قطارين', p:'بدل ما نعيد الكلام، نشيل She أو It ونركّب وصلة. المسي «اربطي».' },
    { k:'tip', h:'حيلة الحفظ', p:'who نسمعها «هو»، يعني إنسان. و which آخرها «تش»، يعني شيء.', good:'A pilot is a person who flies airplanes.', why:'who للناس ، which للأشياء والحيوانات ، that للاثنين' },
    '*A chef is a person ___ cooks food.|which/who/where|2|person إنسان: who', '*A camera is a thing ___ takes photos.|which/who/when|1|thing شيء: which' ],
  [ { k:'say', h:'who للناس', p:'الكلمة اللي قبل الفراغ إنسان؟ مثل teacher أو girl أو person. اختاري who.', ex:['The nurse who helped me was kind.','الممرضة التي ساعدتني كانت لطيفة.'] },
    '*The teacher ___ helps us is kind.|who/which/where|1|The teacher إنسان: who', '*I know a girl ___ plays chess.|which/who/it|2|a girl إنسانة: who', '*A firefighter is a person who ___.|fights fires/takes photos/flies airplanes|1|firefighter = رجل الإطفاء، يطفئ الحرائق.',
    '#She is the_nurse who helped me.|هي الممرضة التي ساعدتني.' ],
  [ { k:'say', h:'which للأشياء والحيوانات', p:'الكلمة اللي قبل الفراغ شيء أو حيوان؟ مثل book أو camel. اختاري which.', ex:['The book which I bought is funny.','الكتاب الذي اشتريته مضحك.'] },
    '*An octopus is an animal ___ lives in the sea.|who/which/where|2|animal حيوان: which', '*I have a book ___ has many pictures.|which/who/she|1|a book شيء: which', '*The bus ___ goes to school is yellow.|who/when/which|3|The bus شيء: which',
    '#This is the_key which opens the_door.|هذا هو المفتاح الذي يفتح الباب.' ],
  [ { k:'say', h:'that تنفع للاثنين', p:'للناس وللأشياء وللحيوانات. إذا ما لقيتي who أو which المناسبة، اختاري that.', ex:['The camel that won the race is mine.','الجمل الذي فاز بالسباق لي.'] },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'الوصلة أخذت مكان الضمير، فما نعيده.', bad:'The girl who she plays chess.', good:'The girl who plays chess.', why:'who هي نفسها she هنا.' },
    '*The doctor ___ works here is my aunt.|that/which/where|1|إنسانة: who أو that، و which غلط هنا.', '*The story ___ I read was funny.|who/that/where|2|شيء: which أو that، و who غلط هنا.', '*The boy who ___ is my brother.|he is running/is running/running he|2|who أخذت مكان he، فما نكررها.' ],
  `*A journalist is a person ___ writes news.|which/who/where|2|person إنسان: who
   *A pharmacy is a shop ___ sells medicine.|which/who/when|1|shop شيء، وبعد الفراغ فعل: which
   *Tortoises are animals ___ live for many years.|who/where/that|3|حيوانات: which أو that
   *The architect ___ designed this school is from Abha.|which/who/it|2|The architect إنسان: who
   *The bandage ___ is on my knee is white.|who/she/which|3|The bandage شيء: which
   *She is the girl ___ won the race.|that/which/where|1|إنسانة: who أو that
   *I like people who ___ kind.|they are/are/is|2|who أخذت مكان they، و people جمع.
   *Where is the spoon ___ was on the table?|who/which/he|2|the spoon شيء: which` ] },

qk: { n:'محطات سريعة', e:'where, if, a few, a little', w:'قواعد قصيرة موجودة في الكتاب', st:['where', 'if حقيقة', 'if مستقبل', 'few, little', 'التحدي'], s:[
  [ { k:'say', h:'where للمكان', p:'where نسمعها «وير» ومعناها وين. نستخدمها بعد كلمة مكان.', ex:['A library is a place where we read books.','المكتبة مكان نقرأ فيه الكتب.'] },
    { k:'tip', h:'where أو which؟', p:'شوفي وش بعد الفراغ: إذا جا فعل مباشرة نختار which، وإذا جا فاعل نختار where.', good:'The desert is a place where camels live.', why:'بعد الفراغ camels، وهي فاعل، فاخترنا where.' },
    '*A hospital is a place ___ doctors work.|where/who/when|1|مكان، وبعد الفراغ فاعل: where', '*A forest is a place ___ foxes live.|who/what/where|3|مكان، وبعد الفراغ فاعل: where' ],
  [ { k:'say', h:'if مع شيء صحيح دائماً', p:'الجهتين مضارع بسيط، لأنها حقيقة ما تتغيّر.', ex:['If you heat ice, it melts.','إذا سخّنتِ الثلج فإنه يذوب.'] },
    '*If you mix blue and yellow, you ___ green.|get/getting/got|1|حقيقة: مضارع بسيط في الجهتين.', "*Plants die if they ___ water.|doesn't get/don't get/not get|2|they نفيها don't." ],
  [ { k:'say', h:'if مع شيء ممكن يصير', p:'جهة if مضارع بسيط، والجهة الثانية will ثم الفعل.', ex:['If it rains, we will stay home.','إذا أمطرت سنبقى في البيت.'] },
    { k:'tip', h:'انتبهي لهذي الغلطة', p:'will ما تجلس جنب if.', bad:'If it will rain, we will stay home.', good:'If it rains, we will stay home.', why:'if معها مضارع بسيط، و will في الجهة الثانية.' },
    '*If you study tonight, you ___ the test tomorrow.|passed/will pass/passing|2|tomorrow مستقبل: will ثم الفعل.', '*If she ___ over, she will hurt her knee.|falls/will fall/fell|1|جهة if مضارع بسيط، و she معها s.' ],
  [ { k:'say', h:'few للي ينعد', p:'a few مع الجمع اللي ينعد: apples و books. و a little مع اللي ما ينعد: milk و water و salt.', ex:['I have a few apples and a little milk.','عندي بعض التفاح وقليل من الحليب.'] },
    '*I need ___ milk.|a few/a little/many|2|الحليب ما ينعد: a little', '*There are ___ strawberries in the bowl.|a few/a little/much|1|الفراولة تنعد: a few', '*Add ___ salt, please.|a few/many/a little|3|الملح ما ينعد: a little' ],
  `*A zoo is a place ___ we see animals.|where/which/who|1|مكان، وبعد الفراغ فاعل: where
   *If you eat too much candy, your teeth ___.|hurting/hurt/hurts|2|حقيقة، و teeth جمع بدون s.
   *If it ___ [tomorrow], we will not go out.|rains/will rain/rained|1|جهة if مضارع بسيط، و it معها s.
   *I have ___ friends at school.|a little/a few/much|2|friends تنعد: a few
   *There is ___ water in the glass.|a few/many/a little|3|الماء ما ينعد: a little
   *If he doesn't sleep, he ___ tired [tomorrow].|was/will be/is being|2|مستقبل: will ثم الفعل.
   *Water ___ if you heat it to 100 degrees.|boil/boils/boiling|2|حقيقة علمية: مضارع بسيط، و Water = it.
   *The forest is the place ___ the fox lives.|where/who/when|1|مكان، وبعد الفراغ فاعل: where` ] }
};

/* الكلمات: الكلمة|المعنى|الصورة|جملة|معنى الجملة|تهجئة غلط/تهجئة غلط */
const words = (t) => t.trim().split('\n').map(r => { const [en, ar, pic, ex, exar, bad] = r.trim().split('|'); return { en, ar, pic, ex, exar, bad: bad ? bad.split('/') : [] }; });
C.words = {
w1: { n:'كلمات الوحدة 1', e:'Living Things', l: words(`
  creature|كائن حي|paw-prints|A beetle is a small creature.|الخنفساء كائن صغير.|creatur/creture
  insect|حشرة|ant|This insect has six legs.|هذه الحشرة لها ست أرجل.|insekt/incect
  beetle|خنفساء|beetle|The beetle is on a leaf.|الخنفساء على ورقة شجر.|beetel/betle
  butterfly|فراشة|butterfly|The butterfly has bright wings.|الفراشة لها أجنحة زاهية.|buterfly/butterflie
  tortoise|سلحفاة برية|turtle|A tortoise walks slowly.|السلحفاة تمشي ببطء.|tortois/tortuse
  crocodile|تمساح|crocodile|A crocodile has strong teeth.|التمساح له أسنان قوية.|crocodil/krocodile
  octopus|أخطبوط|octopus|An octopus has eight arms.|الأخطبوط له ثمان أذرع.|octobus/octopos
  eagle|نسر|eagle|An eagle can see very far.|النسر يرى مسافات بعيدة.|eagel/egle
  nest|عُشّ|nest-with-eggs|The eggs are in the nest.|البيض في العش.|nist/nast
  wings|أجنحة|wing|Birds fly with their wings.|الطيور تطير بأجنحتها.|wengs/winges
  fur|فرو|fox|The fox has soft fur.|الثعلب له فرو ناعم.|fure/fer
  desert|صحراء|desert|Camels live in the desert.|الجمال تعيش في الصحراء.|desrt/dezert
  forest|غابة|evergreen-tree|Many birds live in the forest.|تعيش طيور كثيرة في الغابة.|forst/forist
  habitat|موطن|national-park|The sea is the shark's habitat.|البحر موطن القرش.|habitate/hapitat
  endangered|مهدد بالانقراض|tiger|Tigers are endangered animals.|النمور حيوانات مهددة بالانقراض.|endangerd/indangered
  extinct|منقرض|sauropod|Dinosaurs are extinct.|الديناصورات منقرضة.|extinkt/exstinct`) },
w2: { n:'كلمات الوحدة 2', e:'Lifestyles', l: words(`
  lifestyle|أسلوب حياة|calendar|She has a healthy lifestyle.|أسلوب حياتها صحي.|lifstyle/lifestile
  healthy|صحي|green-salad|Vegetables are healthy.|الخضروات صحية.|helthy/healthey
  exercise|تمرين رياضي|running-shoe|Exercise makes you strong.|الرياضة تقوّيك.|excercise/exersise
  vegetarian|نباتي|carrot|A vegetarian doesn't eat meat.|النباتي لا يأكل اللحم.|vegitarian/vegeterian
  medicine|دواء|pill|Take this medicine after lunch.|تناولي هذا الدواء بعد الغداء.|medecine/medicin
  pharmacy|صيدلية|medical-symbol|The pharmacy is near the school.|الصيدلية قريبة من المدرسة.|farmacy/pharmcy
  bandage|ضمادة|adhesive-bandage|Put a bandage on the cut.|ضعي ضمادة على الجرح.|bandege/bandag
  cast|جبيرة|crutch|He has a cast on his leg.|على رجله جبيرة.|kast/caste
  broken|مكسور|bone|Her finger is broken.|إصبعها مكسور.|brokin/borken
  knee|ركبة|leg|My knee hurts.|ركبتي تؤلمني.|nee/kne
  elbow|مرفق (كوع)|flexed-biceps|I hurt my elbow yesterday.|آذيت مرفقي أمس.|elpow/elbo
  toe|إصبع القدم|foot|He broke his toe.|كسر إصبع قدمه.|tow/teo
  finger|إصبع اليد|index-pointing-up|We have ten fingers.|لدينا عشر أصابع.|fingar/finjer
  hurt|يؤلم أو يؤذي|face-with-head-bandage|Be careful! Don't hurt your hand.|انتبهي! لا تؤذي يدك.|hert/hurte
  fall over|يتعثر ويسقط|roller-skate|Walk slowly and don't fall over.|امشي ببطء ولا تتعثري.|fal over/fall ovir
  crowded|مزدحم|bus|The bus is crowded today.|الباص مزدحم اليوم.|croweded/crouded
  noisy|مزعج|loudspeaker|This street is very noisy.|هذا الشارع مزعج جداً.|noizy/noysi`) },
w3: { n:'كلمات الوحدة 3', e:'Interests', l: words(`
  hobby|هواية|kite|My hobby is flying kites.|هوايتي تطيير الطائرات الورقية.|hoby/hopby
  interested in|مهتم بـ|telescope|I am interested in stars.|أنا مهتمة بالنجوم.|intrested in/interestd in
  reading|القراءة|open-book|Reading is fun.|القراءة ممتعة.|reeding/readng
  drawing|الرسم|artist-palette|She enjoys drawing animals.|تستمتع برسم الحيوانات.|draweng/drowing
  photography|التصوير|camera|He studies photography.|هو يدرس التصوير.|fotography/photografy
  chess|الشطرنج|chess-pawn|They play chess after school.|يلعبون الشطرنج بعد المدرسة.|ches/chees
  swimming|السباحة|goggles|Swimming is good exercise.|السباحة تمرين جيد.|swiming/swimmin
  football|كرة القدم|soccer-ball|My brother loves football.|أخي يحب كرة القدم.|futball/footbal
  collect stamps|يجمع الطوابع|envelope|I collect stamps from many countries.|أجمع طوابع من دول كثيرة.|colect stamps/collekt stamps
  play the piano|يعزف البيانو|musical-keyboard|He can play the piano.|يستطيع عزف البيانو.|play the pianno/play the pianu
  invention|اختراع|light-bulb|The phone is a great invention.|الهاتف اختراع عظيم.|invension/envention
  good at|جيد في|trophy|She is good at chess.|هي جيدة في الشطرنج.|god at/good it
  prefer|يفضّل|thumbs-up|I prefer tea to coffee.|أفضّل الشاي على القهوة.|prefar/perfer`) },
w4: { n:'كلمات الوحدة 4', e:'Professions', l: words(`
  profession|مهنة|briefcase|Teaching is a great profession.|التعليم مهنة عظيمة.|profesion/proffesion
  teacher|معلم|books|The teacher explains the lesson.|المعلم يشرح الدرس.|techer/teatcher
  doctor|طبيب|stethoscope|The doctor helps sick people.|الطبيب يساعد المرضى.|docter/doktor
  nurse|ممرض|thermometer|The nurse works at night.|الممرضة تعمل ليلاً.|ners/nurs
  engineer|مهندس|gear|An engineer solves problems.|المهندس يحل المشكلات.|enginer/enjineer
  architect|مهندس معماري|building-construction|An architect designs buildings.|المهندس المعماري يصمم المباني.|arcitect/arkitect
  pilot|طيار|airplane|The pilot flies the airplane.|الطيار يقود الطائرة.|pilet/bilot
  astronaut|رائد فضاء|rocket|The astronaut went to space.|رائد الفضاء ذهب إلى الفضاء.|astronot/astranaut
  journalist|صحفي|newspaper|A journalist writes news.|الصحفي يكتب الأخبار.|jornalist/journalest
  chef|طاهٍ|cooking|The chef cooks delicious food.|الطاهي يطبخ طعاماً لذيذاً.|shef/chief
  farmer|مزارع|tractor|The farmer grows dates.|المزارع يزرع التمر.|farmar/fermer
  police officer|ضابط شرطة|police-car|The police officer keeps us safe.|ضابط الشرطة يحافظ على سلامتنا.|polise officer/police oficer
  firefighter|رجل إطفاء|fire-engine|The firefighter is very brave.|رجل الإطفاء شجاع جداً.|firefiter/fairfighter
  community|مجتمع|houses|We help our community.|نحن نساعد مجتمعنا.|comunity/communety`) }
};
for (const k in C.words) C.lines[k] = { n:C.words[k].n, e:C.words[k].e, st:SW, word:1 };
for (const k in C.lines) C.lines[k].st = C.lines[k].st || ST;

/* دفتر الأفعال: مجموعات حسب الشكل */
C.irr = [
  { h:'كلها نفس الشكل', l:'cut,cut,cut,يقطع|put,put,put,يضع|hurt,hurt,hurt,يؤذي|read,read,read,يقرأ' },
  { h:'الثاني مثل الثالث', l:'buy,bought,bought,يشتري|find,found,found,يجد|make,made,made,يصنع|have,had,had,يملك|build,built,built,يبني|sell,sold,sold,يبيع|keep,kept,kept,يحفظ|lose,lost,lost,يضيّع|sleep,slept,slept,ينام|feel,felt,felt,يشعر' },
  { h:'الأول مثل الثالث', l:'come,came,come,يأتي|run,ran,run,يركض' },
  { h:'كل واحد مختلف', l:'go,went,gone,يذهب|eat,ate,eaten,يأكل|see,saw,seen,يرى|write,wrote,written,يكتب|speak,spoke,spoken,يتحدث|take,took,taken,يأخذ|break,broke,broken,يكسر|drink,drank,drunk,يشرب|swim,swam,swum,يسبح|give,gave,given,يعطي|know,knew,known,يعرف|do,did,done,يفعل|fall,fell,fallen,يسقط|grow,grew,grown,ينمو|fly,flew,flown,يطير|ride,rode,ridden,يركب' }
].map(g => ({ h:g.h, l:g.l.split('|').map(r => r.split(',')) }));

/* الاختبار الكبير */
C.exam = {
  read: [
    { t:"Reem is twelve years old. She lives in Abha. Every morning, she walks to school with her brother. Reem loves animals. Yesterday, she visited the zoo with her family. While they were walking near the lake, she saw a white swan. Reem took ten photos. She has loved photography since she was eight.",
      q:`*Where does Reem live?|in Abha/in Jeddah/near the zoo|1|القطعة تقول: She lives in Abha
         *What did Reem visit yesterday?|the school/the zoo/the lake|2|دوّري على yesterday: she visited the zoo
         *What did she see near the lake?|a fox/a camel/a swan|3|القطعة تقول: she saw a white swan
         *Reem has loved photography since she was ___.|six/eight/ten|2|since she was eight` },
    { t:"My uncle Fahad is a pilot. A pilot is a person who flies airplanes. He usually works five days a week. He has visited thirty countries. Last year, he fell over and broke his elbow. He didn't fly for two months. The doctor put a cast on his arm. Now he is healthy again, and he is flying to London at the moment.",
      q:`*What is Fahad's job?|He is a doctor./He is a pilot./He is a farmer.|2|القطعة تقول: My uncle Fahad is a pilot
         *How many countries has he visited?|two/five/thirty|3|القطعة تقول: He has visited thirty countries
         *Why didn't he fly for two months?|He broke his elbow./He was on vacation./He was in London.|1|دوّري على two months، والسبب قبلها: broke his elbow
         *What is he doing now?|He is sleeping./He is flying to London./He is visiting the doctor.|2|at the moment = الآن: he is flying to London` }
  ],
  g: {
    ps:`*Camels ___ in the desert.|live/lives/living|1|Camels جمع = they، بدون s.
        *He ___ to school by car [every day].|go/going/goes|3|every day إشارة، و He معها s: goes
        *___ your sister speak English?|Do/Does/Is|2|your sister = she: Does`,
    pc:`*[Look!] The butterfly ___ on the flower.|sit/sits/is sitting|3|Look! يعني الآن.
        *They ___ playing chess [right now].|are/is/do|1|They معها are.
        *We ___ watching TV [at the moment].|don't/aren't/isn't|2|We معها are، ونفيها aren't.`,
    pp:`*He has ___ his arm.|break/broke/broken|3|بعد has التصريف الثالث: broken
        *I have lived here ___ ten years.|since/for/ago|2|ten years مدة: for
        *___ she finished her lunch [yet]?|Has/Have/Did|1|yet مع التصريف الثالث، و she معها Has.`,
    pas:`*We ___ to the zoo [last week].|go/gone/went|3|last week ماضي: went
        *She didn't ___ the medicine [yesterday].|took/take/taken|2|بعد didn't الفعل يرجع لأصله.
        *___ you see the eagle [two days ago]?|Did/Have/Do|1|ago إشارة ماضي بسيط: Did`,
    pac:`*He ___ sleeping [when] the phone rang.|were/is/was|3|حدث طويل في الماضي، و He معها was.
        *[While] I ___ my bike, I fell over.|was riding/rode/am riding|1|while مع الحدث الطويل: was riding
        *They were eating [when] the doctor ___.|comes/came/was coming|2|when مع الحدث القصير: came`,
    pv:`*Fish ___ [by] sharks.|are eating/are eaten/eat|2|فيه by: are eaten
        *This medicine ___ in the pharmacy.|is sold/sells/are sold|1|الدواء ما يبيع نفسه، وهو مفرد: is sold
        *Tigers ___ found in Saudi Arabia.|isn't/don't/aren't|3|Tigers جمع: aren't`,
    rel:`*The man ___ grows dates is a farmer.|which/who/where|2|The man إنسان: who
        *I have a phone ___ takes great photos.|which/who/he|1|a phone شيء: which
        *A nest is a thing ___ birds build.|who/when/that|3|شيء: which أو that`,
    qk:`*If you ___ hard, you will pass.|study/will study/studied|1|جهة if مضارع بسيط.
        *There is ___ milk in the glass.|a few/a little/many|2|الحليب ما ينعد: a little
        *The sea is the place ___ sharks live.|who/what/where|3|مكان، وبعد الفراغ فاعل: where`
  }
};

/* ملخص ليلة الاختبار: الإشارات لكل زمن */
C.sum = {
  ps:{ q:'كم مرة؟', s:'every day, always, usually, often, sometimes, never' },
  pc:{ q:'يصير الآن؟', s:'now, right now, at the moment, Look!, Listen!' },
  pp:{ q:'أثره باقي؟', s:'just, already, yet, ever, never, since, for' },
  pas:{ q:'متى صار؟', s:'yesterday, last night, last week, ago, in 2020' },
  pac:{ q:'وش كان يصير؟', s:"while, when, at 8 o'clock last night" },
  pv:{ q:'مين سواه؟ مو مهم', s:'by, is made, are found, is spoken' }
};

/* تحليل صيغة الأسئلة */
C.parse = (r, id) => {
  const k = r[0], f = r.slice(1).split('|');
  if (k === '*') {
    const m = f[0].match(/^([NQ]):(.*)$/), o = f[1].split('/'), a = +f[2] - 1, raw = m ? m[2] : f[0], clean = raw.replace(/[\[\]]/g, '');
    return { k:'pick', id, ask: m ? (m[1] === 'N' ? 'اختاري النفي الصحيح' : 'اختاري السؤال الصحيح') : 0, s:raw, o, a, why:f[3], full: m ? o[a] : clean.includes('___') ? clean.replace('___', o[a]) : o[a] };
  }
  if (k === '?') return { k:'find', id, s:f[0], why:f[1], full:f[0].replace(/[\[\]]/g, '') };
  if (k === '#') return { k:'build', id, w:f[0].replace(/[?.]$/, '').split(' ').map(x => x.replace(/_/g, ' ')), end:f[0].slice(-1), ar:f[1], full:f[0].replace(/_/g, ' ') };
};
C.block = (t, id) => t.trim().split('\n').map((r, i) => C.parse(r.trim(), id + '.' + i));
C.steps = (line, i) => { const s = C.lines[line].s[i]; return typeof s === 'string' ? C.block(s, line + (i + 1)) : s.map((x, j) => typeof x === 'string' ? C.parse(x, line + (i + 1) + '.' + j) : x); };

/* كل ما يحتاج صوت */
C.voices = () => {
  const V = new Set(), add = (x) => x && V.add(x);
  for (const t of ['ps', 'pc', 'pp', 'pas', 'pac']) for (const s of ['I', 'She', 'They']) for (const v in C.verbs) for (const f of 'anq') add(C.text(C.make(t, s, v, f)));
  for (const v in C.passive) { for (const f of 'anq') add(C.text(C.make('pv', '', v, f))); add(C.passive[v].act.join(' ') + '.'); }
  C.couple.forEach(c => add(c.full));
  for (const k in C.lines) if (!C.lines[k].word) C.lines[k].s.forEach((_, i) => C.steps(k, i).forEach(x => { add(x.full); add(x.good); if (x.ex) add(x.ex[0]); if (x.l) x.l.forEach(y => add(y[0])); }));
  for (const k in C.words) C.words[k].l.forEach(w => { add(w.en); add(w.ex); });
  C.irr.forEach(g => g.l.forEach(v => add(v.slice(0, 3).join(', '))));
  C.exam.read.forEach((p, i) => { add(p.t); C.block(p.q, 'r' + i).forEach(q => add(q.full)); });
  for (const k in C.exam.g) C.block(C.exam.g[k], 'x' + k).forEach(q => add(q.full));
  return [...V];
};
if (typeof module !== 'undefined') module.exports = C;
