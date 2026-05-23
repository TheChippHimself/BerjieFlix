/**
 * BERJIEFLIX - Core Application Controller
 * Handles SPA Routing, Episode database, background music, details preview, overview, essay and lightbox.
 */

// 1. EPISODE DATABASE
const episodesData = [
    {
        id: 1,
        title: "THERE'SDAY",
        subtitle: "Episode 1",
        dur: "10m",
        hook: "It was a random day, or was it? A Thursday and further more, it just clicked.",
        description: "Where it all began. With no intentions at first, but God planted it eventually. The start of a greater forever.",
        type: "gallery",
        story: `<p class="essay-lead">Nakakagulat din eh 'noh</p><p>One entrance exam later at pagkapasa ko sa BSU, nagdesisyon akong lumipat dito sa Batangas. Syempre, ang goal ko lang naman is to ensure convenience para malapit lang din sa school while starting a new chapter in my life. Pero aminado ako, hindi naging madali ang pag-alis. Bawat damit at pants na aking nilalagay sa maleta that time, kasama ng mga gamit, kailangan ko ring bitawan ang aking home church sa Bucayao. It was a hard pill to swallow, sadami ng efforts na binuhos ko for them and for God, and how they treated me, parang pamilya na ang turing ko sa kanila, but for my dreams, I need to spread my wings and fly where I was destined to perch.</p><p>Pagdating ko rito, naramdaman ko yung pagiging probinsyano ko talaga. Everything was new, and I was completely lost in the shuffle. Hindi ko alam ang mga kalsada, ang mga landmarks, at kahit ang simpleng mga signages o tindahan ay parang banyagang tanawin sa akin. Na-starstruck pa nga ako noong unang beses kong makita ang skyway sa Balagtas; para bang ang laki-laki ng mundo at napakaliit ko sa gitna nito. Noong ika-17 ng Agosto, 2025, sinundo kami ni Tito Noel Harina para dalhin sa simbahan. Maagang-maaga pa noon, at habang tinatahak namin ang matarik na daan, ramdam ko ang malamig na simoy ng hangin. The early morning dew clung to my skin, parang isang paalala na may sisimulan akong bago. Sa totoo lang, I thought it was just another Sunday, isa lang normal na araw ng pagsamba. Pero nang tumapak na ako sa simbahan, everything changed.</p><p>Biglang huminto ang mundo ko nang makita ko siya, babaeng nakasuot ng parang blue na damit, mahabang palda. I thought na siguro part sya ng Prayer and Praise team kasi sa iba. Pinanood ko lang siya, oblivious to the fact that I was standing on the precipice of something life-changing. Pumasok ako sa sandaling iyon nang walang kamuwang-muwang, parang taong dumaan lang sa pinto nang hindi alam na yun na simula ng isang kwentong hindi ko malilimutan.</p><p>Lumipas ang isang buwan at unti-unti na akong naging part ng church ng Mahabang Parang. Naging habit ko na ang pag-attend, at unti-unti silang naging familiar sa akin. Akala ko noon, hanggang doon lang.</p><p>Hanggang sa dumating ang umaga ng September 14, 2025. Isang Sunday school session, "Magbigay ng mga kantang may mensahe ng pasasalamat." Akala ko susulat lang ako sa isang yellow paper na parang notepad. Pero hindi pala. Nandoon siya, nakaupo sa bandang alas-tres ko. It heated up, competition, I loved it. Naglabanan kami kung sino ang mas maraming maibibigay na kanta para sa premyong 100 pesos mula kay Kuya Matt. In the midst of those laughters, doon ko siya unang nakilala nang malapitan. Pag-uwi ko ng gabi, hindi ko na mapigilan ang sarili ko, sinabihan ko ang mga tropa ko, "Pre, I think I found a girl. Type ko ata siya." Baka naman it was just meant to be. September 18, a Thursday, sinundo ko siya sa school nila. Pumunta sa isang cafe, Inhinyero kung tawagin at doon talaga lumalim ang lahat. We had a chance to talk about life and about each other's personalities. Usapang buhay, pangarap. Habang lumalalim ang usapan, ramdam ko rin ang unti-unting pagbagsak ng loob ko sa kanya.</p><p>I wasn't looking for love, hindi ko siya hinahanap, pero dumating siya eh, and something sounded clear.</p><p>At eto pa ah, habang nasa biyahe kami papuntang Boot IEMELIF mission, magkatabi na naman kami. Inaantok na ako noon, at hindi ko inaasahan na iaalok niya ang kanyang balikat para sandal ko. My heart was racing. Sa isip ko, giusto ko nang sumigaw sa kilig dahil para sa akin, this isn't normal sa magkaibigan lang. Pero siyempre, I took the plunge, di na ako tumanggi sumandal ako. Pagkalipas ng apat na oras, sa gitna ng katahimikan at kadiliman sa loob ng sasakyan ni Tito Allan, may narinig akong nagbiro, "Ganda siguro ng love team nila, Berjie." I liked it. Pero sa mga mata niya, may bakas pa ng pag-aalinlangan, she was hesitant. But she went with that joke anyways.</p><p>There was that day, where at that look, I can feel that there was something, and there was definitely something...</p>`,
        images: [
            { src: "images/ep1_image1.jpg", caption: "The first picture of us together" },
            { src: "images/ep1_image2.jpg", caption: "Unang Away?" },
            { src: "images/ep1_image3.jpg", caption: "Ang unang Duet" },
            { src: "images/ep1_boot.mp4", caption: "First Boot" },
        ]
    },
    {
        id: 2,
        title: "SATURDATE",
        subtitle: "Episode 2",
        dur: "10m",
        hook: "Even with the highest of the heights, and lowest of the low, being wit you still and will always still make me happy",
        description: "It wasn't planned so much, I was just called to go with them sa Taal. Taal was tall, and I did enjoy being with them, with her especially.",
        type: "gallery",
        story: `<p class="essay-lead">Nasa loob lang ako ng bahay, Disyembre 6, 2025.</p><p>Nagpapahinga lang ako nang biglang may tumawag sa akin. Si Anjie. <em>"Kung gusto mo raw sumama."</em> Nagulat ako. Nagtaka. Saan ba pupunta? Bakit kasama ako? Pero bago pa man maisip ng utak ko ang tamang sagot, ang bibig ko na ang sumagot — <em>sige, sasama ako.</em> Taal daw. Napanganga ako. Hindi ko pa napupuntahan ang Taal, at wala akong ideya kung paano makakarating doon. Pero kung pinapasama naman ako, marahil may dahilan.</p><p>Tumakbo ako mula sa bahay. Sumakay ng jeep papuntang Balagtas, tumakbo papuntang bypass, at doon ko sila nakita — nakapark na, nakatayo na si Kuya Renz, hinihintay ako. Sumakay kami sa jeep papuntang Taal, at sa loob ng sasakyan, naisip ko: <em>gabi na, anong meron kaya?</em> May pailaw daw doon. Pasko na kasi noon.</p><p>Pero higit sa pailaw, may isang bagay na pinaka-nagpasaya sa akin — <em>naisip nila ako.</em> Baguhan pa lang ako sa kanilang church, hindi pa rin matagal, pero naisip nila akong isama. Nararamdaman ko ang pagiging espesyal sa simpleng bagay na iyon.</p><p>At sa biyahe paunta doon, nangyari na naman ang isang bagay na pamilyar — ang parehong kilig ng unang beses na pumunta kami sa Boot. Nakita niya na antok na ako. Nakita niya ang pagod na nakasulat sa aking mukha mula sa lahat ng mga ginagawa ko. At nang walang salita, iniabot niya ang kanyang balikat — muli. Sumandal ako. Nakita ito ng iba sa jeep, at naramdaman ko ang kanilang mga ngiti kahit nagkukunwari akong hindi ko napapansin. May earphones ako, pero ang katotohanang tumibok nang malakas ang puso ko? Walang earphones na makakatulong doon.</p><p>Pagdating sa Taal, napatigil ako. Kahanga-hanga ang mga pailaw. Ferris wheel, mga tindahan, ang buhay na kalye ng Batangas sa panahon ng Pasko — parang isang eksena mula sa isang pelikula. Hindi ko mapigilan ang sariling mag-vlog kasi alam ko na, <em>core memory na ito.</em> Alam ko agad.</p><p>Habang naglibot-libot kami, may nakita kaming stand na nagbebenta ng mga singsing. Hindi ko talaga siya bibilhan — hindi naman ako gaanong mahilig sa alahas o accessories. Pero nang makita niya iyon, pumunta siya sa akin at inabot ang pagkakataon — <em>gusto mo ba?</em> Hindi siya nagpumilit. Tinanong lang niya nang dahan-dahan. At sa sandaling iyon, naisip ko kung gaano kasimple ngunit gaano kaganda ang gabing iyon — kaya pumayag ako. Pinili niya ang singsing na may nalalaro sa gilid, hindi yung magarbong may diamante o may design na paru-paro, kundi yung fidget ring — simple, praktikal, at tama para sa kanya. Para sa akin, mura ang halaga. Pero ang sentimental value nito? Walang katumbas.</p><p>Nagpatuloy ang gabi. Nakita namin ang isang magandang simbahan na pinicturan ko — <em>maangas daw ang pose ko, sabi niya.</em> May banda na nagkakanta sa tabi. Puno ng ilaw ang buong Taal. At naisip niya na makakasakay sana kami ng ferris wheel. Noon ko nalaman — <em>first time ko palang sumasakay ng ferris wheel. Buong buhay ko.</em> At kasama ko siya.</p><p>Sumakay kami, at doon ko rin nalaman na si Anjie pala ay takot sa heights. Hindi ko alam iyon noon — nalaman ko lang pagkatapos. Pero napilitan siya sa sarili niya, dahil gusto niyang ma-enjoy ang gabing iyon, gusto niyang subukan ang mga bagong karanasan — kahit may takot, kahit mahirap. At naroon ako sa tabi niya. Nag-try pa kami ng reaction challenge sa wheel. Hindi namin kinaya — bawat biglang pagbagsak ng kahon ay pakiramdam naming nahuhulog na kami. Pero sa katapusan, ako pala ang tunay na nahulog — <em>sa kanya.</em></p><p>Hindi ko pa rin makapaniwala na nangyari ang gabing iyon. Kahit may katahimikan sa dulo, kahit maraming tao, kahit overwhelming ang lahat — naging masaya naman ang lahat. At habang umuwi kami, isa lang ang naiisip ko: <em>ito ang aming unang date. Isang Sabado. Hindi namin ito pinlano nang maayos, pero inayos namin ang aming mga sarili para sa isa't isa. At kinabukasan ay Linggo — at handa kaming harapin ito nang magkasama.</em></p>`,
        images: [
            { src: "images/ep2_image1.jpg", caption: "The church of Taal" },
            { src: "images/ep2_image2.jpg", caption: "KrimasTri" },
            { src: "images/ep2_image3.jpg", caption: "I saw your beauty, candid pic indeed" },
            { src: "images/taalvlog.mp4", caption: "The worthwhile vlog" },
        ]
    },
    {
        id: 3,
        title: "PAUSE",
        subtitle: "Episode 3",
        dur: "5m",
        hook: "Time does really surprise me",
        description: "I didn't even expect that to happen, I didn't anticipate that to even occur, let alone experience.",
        type: "gallery",
        story: `<p class="essay-lead">One might say that whatever can happen, may happen. And regardless, just expect the unexpected.</p><p>That time, everything was a blur. That part made my heart crumble, at hindi ko alam kung ano ang nagawa ko para maranasan ang isang iyon.</p><p>It was a day na nagyaya ng jogging si Anjie, si Andrei, at ang kanyang kausap na si Janna. Ang dalawa, si Andrei at si Janna, masayang naglalaro at nagtatakbuhan, habang ako naman, gusto ko sanang mapag-isa. Nagkaroon kami ng tensyon ni Anjie noon. Hindi ko na maalala kung saan nanggaling ang tensyon na iyon, pero ramdam ko ang bigat nito sa dibdib ko.</p><p>Naghanap ako ng pagkakataon para kausapin siya, ngunit siya na ang nakahanap sa akin. Habang naglalakad-lakad kami, sinabi niya: <em>"Kita mo yung dalawang yun? They are already that far."</em> Parang may tinutukoy siyang higit pa sa distansya. Nalulungkot siya kasi hindi ko siya nililigawan nang tulad ng inaasahan. Ngunit sa isip ko noon, mas gusto ko talaga ang mag-take things slow. Hindi pa namin lubusang kilala ang isa't isa. Hindi ko pa napapakilala kung sino talaga ako sa kanya. Kaya hindi ko siya nililigawan, hindi dahil sa takot sa commitment, kundi kasi mas gusto ko siyang makilala bilang siya, para hindi matakpan ng romantisismo ang aking paningin sa kanya.</p><p>Marami kaming napag-usapan. Maraming napagtalunan. Maraming sinabi tungkol sa kanyang nararamdaman.</p><p>At pagkatapos ng lahat ng iyon, sinabi niya sa akin na hindi niya kaya. Na mas magandang tumigil muna kami. Hindi niya kaya akong panindigan, hindi pa, kasi marami siyang responsibilidad sa buhay. Hindi pa siya ready. Hindi niya ako maiintindi nang buo, hindi niya ako maaasikaso, hindi pa, dahil sa dami ng tinatangkilik niya sa kanyang buhay.</p><p>Nasaktan ako. Oo. Pero kailangan kong respetuhin ang kanyang desisyon. Ayaw ko ring maging balakid sa kanyang mga pangarap at kagustuhan sa buhay, kasi iba talaga kami. Habang naglalakad kami nang dahan-dahan, biglang kumirot ang puso ko. Tulala ako, parang natapilok sa gitna ng semento ng daan, habang papunta kami sa Blue Moon Cafe sa may gilid ng Eternal Gardens. Kasama rin kami ni Ken noon dahil gusto rin niyang magkape.</p><p>Sa loob ng cafe, nangangatal ang aking mga kamay. Hindi ko alam kung anong gagawin ko. I was anxious to the point na gusto ko na talagang maglaho sa mundo. Pinilit ko ang sarili kong ngumiti, kahit masakit, kahit technically wala na ang kami. Pero kitang kita sa aking mga mata ang lahat. Kahit subukan kong magpakita ng saya, ang reflection ng isang malungkot na tao ang nakita nila sa akin.</p><p>Gustong gusto ko ng lumayas. Gustong gusto ko ng umalis.</p><p>At sa katunayan, chinat ko si Ken para mag-distract ako at pinaalis ako para bumili ng envelope sa labas. Hindi naman ako nakabili. Kasi ang totoo, gusto ko na lang umiyak sa labas. At paglabas ko, napaluha na lang ako.</p><p>It was all a blur. And it was painful. Iniwan na niya ako. Ngunit kung iisipin, marahil ay para sa mas ikabubuti naming dalawa, para sa mas ikabubuti niya, at para sa mas ikabubuti ko rin.</p>`,
        images: [
        ]
    },
    {
        id: 4,
        title: "BROWNDAY",
        subtitle: "Episode 4",
        dur: "10m",
        hook: "Even when I was wearing clothes same as my skin color, she can still see me",
        description: "One of the most surprising instance that I experience. Not just any lonely word or call, but the deeper meaning of showing me as her one",
        type: "gallery",
        story: `<p class="essay-lead">I didn't know what I was gonna do. I didn't know what I will do at that point.</p><p>Tons of crying, tons of reminiscing. It hurt. It hurt so bad.</p><p>Coming in from Mindoro after a series of activities, like the 50th birthday ni Papa, birthday niya, at kung anu-ano pang mga nangyari, it was hard for me to even endure everything na naranasan ko at naramdaman ko. And ngayon nakauwi na ako sa Batangas, hindi ko pa rin maitaboy sa isip ang nangyaring iyon at yung nararamdaman ko.</p><p>It was February 18, 2026.</p><p>Nagkita kami sa isang midweek service. It was a Wednesday, a random one. There was nothing special about it. Nagpapiano lang ako, minding my own business, focusing on God, offering everything for Him and Him only. I was listening to the Pastor's message when someone messaged me.</p><p><em>"Teh makakalabas ka ga?"</em></p><p>It was Anjie.</p><p>At first, hindi ko alam kung ano ang isasagot ko kasi masakit pa yung nararamdaman ko that time. Parang gusto ko pa siyang iwasan. Nirerespeto ko ang kanyang desisyon, gusto niya ng space, so why would I go outside with her? But something in me gave in to her message. Lumabas ako.</p><p>And there I saw them, two girls standing outside. Si Janna. Si Anjie. Their tears were falling the moment they saw me, nagre-reminisce sa nangyari, nagsisisi marahil. Kinamusta ko sila. Pareho silang umiiyak. And deep inside, alam ko na ang dahilan.</p><p>Tama ang hula ko. Iyon nga ang kanilang iniiyakan. They opened up to me that night, but my full attention was on what Anjie had to say, kasi hindi ko pa napakinggan ang kanyang nararamdaman, how she was coping with everything. She hadn't settled herself yet, so I gave her my full attention. Pinakinggan ko ang kanyang mga daing.</p><p>Marami siyang what-ifs that time. Pinagsisisihan niya ang maraming bagay. And when I finally heard her perspective, naunawaan ko siya nang buo. Sa dami ng kanyang responsibilidad sa buhay, talagang natatakot siya na baka iwanan niya rin ako no matter what, because of how busy she was.</p><p>One thing led to another. Napahingan ko siya. I explained that I understood her, and slowly, unti-unti, nagbalik ang kulay ng aming relationship. Nagulat nga rin ako na naibalik pa, but now it was brighter, mas matingkad, because we had gone through something heavy that tested us and revealed who we really were to each other.</p><p>Then came February 22, four days after. Mayroon kaming love fellowship, a youth activity about love. She was the current president ng kabataan sa aming church, and she was feeling down that time, nagda-doubt kung maraming dadating. As someone who cares for her, naisipan kong mag-invite ng mga kaibigan ko kahit hindi sila sa aming church, para may dadating at hindi siya mabigo. Kinomfort ko rin siya kahit nag-aalangan pa ako, baka kailangan pa niya ng space. But I showed up for her anyway.</p><p>May introduce yourself portion ang gawain. Isa-isa, nagpapakilala sila ng pangalan, edad, at kung single ba sila o hindi. May nagsabi na single, may nagsabi na hindi, may may boyfriend, may may girlfriend. Ako nasa likod, busy sa pag-assist sa music, buti na lang hindi na nila ako tinanong.</p><p>Then tinawag ni Ate Camila si Anjie para mag-introduce bilang presidente. Pinakilala niya ang sarili niya, sinabi ang edad niya, at nag-alinlangan siya kung sabihin ba niyang single siya o hindi. Alam ko namang totoo iyon, hindi pa naman kami officially. Masakit man tanggapin, naiintindihan ko.</p><p>Pero nanaig yung kanyang nararamdaman na tawagin akong asawa.</p><p>AY. TALAGANG NAMULA ATA AKO NOON. Kitang-kita sa aking balat. Kahit naka-brown ako noon, kulay brown din ang balat ko, namula pa rin agad. Nag-highlight pa ata ako sa sobrang hiya. But deep inside, natutuwa ang puso ko. Kasi kahit papaano, kinikilala niya pa rin ako bilang kanyang potential partner.</p><p>Natuloy ang gawain. At unti-unti, nagbalik ang loob ko kay Anjie. At unti-unti, nagbalik din ang loob ni Anjie sa akin.</p><p>Hindi ko inasahan na magiging ganito ulit. After ng lahat ng sakit, after ng lahat ng luha, naibalik pa namin ang aming sarili sa isa't isa. And because of that, mas nakilala namin ang isa't isa nang mas malalim. Bilang mga taong handang lumaban para sa isa't isa. Ngayon, kung babalikan ko ang mga memory na iyon, thankful ako. Kasi kung hindi kami dumaan sa ganoong pagsubok, hindi magiging ganito katatag ang aming pundasyon. And now I know, kami lang talaga ang para sa isa't isa.</p>`,
        images: [
            { src: "images/ep4_image1.jpg", caption: "Terno pa nga suot natin" },
            { src: "images/ep4_image2.jpg", caption: "There you are hehe" },
            { src: "images/ep4_image3.jpg", caption: "Grabe nag mcdo pala tayo nun that time" },
            { src: "images/ep4_image4.jpg", caption: "We'll keep the fire burning" },
        ]
    },
    {
        id: 5,
        title: "REPLAY",
        subtitle: "Episode 5",
        dur: "10m",
        hook: "A ZIP File. Download and Replay at Your Own Time.",
        description: "I met myself as the man who will give his all for a woman that will give her all as well. Continuing was the best Part",
        type: "gallery",
        story: `<p class="essay-lead">Sa dami ng mga nangyari, mahirap itong tandaan. Pero sa puso, mahirap itong kalimutan.</p><p>Pagkalipas ng ilang mga araw at ilang linggo, bumalik na ang aming samahan. And honestly, sweeter pa nga compared dati. Bumalik na yung aming tawagan, ang mahahabang late night talks, at ang paminsan-minsang paglabas para kumain, magkita, at makapag-usap nang maayos.</p><p>Then came the IEMELIF anniversary. Doon pa lalong lumalalim ang nararamdaman ko para sa kanya, kasi dito ko siya nakilala, dito nagsimula ang lahat. Dito ko siya nakilala bilang isang babaeng talagang pahahalagahan ko, at gagawin ko ang lahat para mapasaya siya.</p><p>First time ko na naman pumunta sa Maynila para sa anniversary ng aming Iglesia. Kasama sa van ang mga miyembro, ang pastor, ang mga deacon. At muli, masaya na naman ako. Katabi ko si Anjie.</p><p>Sa biyahe, hindi ko muna inisip ang sarili ko. Iniisip ko kung paano ko magagawang komportable ang biyahe para sa kanya, kasi alam ko ayaw niya ng masikip. Ginawa ko ang best ko para hindi siya mapagod sa byahe patungong Manila. Ilang oras ng biyahe, naramdaman ko ang isang bagay sa aking gilid. Si Anjie, napakaganda, unti-unti niyang pinakikilala sa akin ang kanyang clingy side. Naramdaman ko ang kapit niya sa aking kamay at natuwa ako, hindi lang dahil gusto ko siyang mahawakan, kundi dahil komportable na siya sa akin. Tinuturing niya akong pahinga, kahit sa simpleng biyahe lang.</p><p>Doon din niya nakilala ang aking mga magulang at ang aking kapatid. Nagulat na lang ako kasi bigla na lang nag-click si Anjie at ang kapatid ko, parang sila pa ang tunay na magkapatid at ako na ang naging ampon. Nakilala rin ni Mama at Papa kung sino siya.</p><p>Fast forward, pagkatapos ng gawain, dumaan muna kami sa SM para maglakad at kumain. Medyo pagod na siya noon, maraming tao, kakatapos lang ng event, dagdag pa ang pagod. Kasama namin si Nanay Benny, ang lola ni Anjie. Hindi na ako nag-atubiling samahan sila. Imbis na iwan ko sila, mas pinili kong makasama, asikasuhin si Nanay, at kahit papaano ay mapagaan ang pakiramdam ni Anjie. Kumain kami sa Chowking. Nilibre ako ni Nanay at natouched talaga ako. Nakita ko rin si Anjie bilang isang apo sa mga sandaling iyon, at napakaganda ng tanawin na iyon.</p><p>Nakakapagod din, kasi kailangan naming alalayan si Nanay pabalik sa sasakyan. Ayaw niyang mag-elevator, mahirap na nga. Pero pinilit namin, at nakasakay na kaming lahat nang maayos sa van.</p><p>Sa sobrang pagod ni Anjie, hinayaan ko na siyang matulog. Tinakpan ko ang kanyang mukha at katawan para hindi siya mainitan, para hindi siya maging uncomfortable. And then, niyakap niya ang aking kamay habang natutulog. Kinilig ang puso ko at sa sandaling iyon, naisip ko na gusto ko talagang alagaan si Anjie, kahit ano pang mangyari sa buhay ko.</p><p>Fast forward, nakauwi na kami. Sa pagpapaalam, hindi na niya napigilan ang pagod niya at niyakap niya ako, bilang pasasalamat. Iyon ang unang beses na niyakap niya ako. At iyon din ang unang beses na may yumakap sa akin ng ganoon. Ang naramdaman ko noon? Saya. Pasasalamat. Dahil binigyan ako ng Panginoon ng isang babaeng tulad niya, at sa sandaling iyon, naalaman ko na handa ko siyang paglingkuran habang nabubuhay.</p><p>Maraming nangyari pagkatapos noon. May mga pagkakataon na nagtampo siya at gumawa ako ng sariling defense para sa kanya, buti na lang pumasa ako. Nagkaroon din kami ng date sa Libro Cafe, isa sa mga pinaka-sosyal na lugar na napuntahan ko kasama siya. Nagdate din kami ulit na kaming dalawa lang sa 232 Cafe, at yung mga sandaling iyon, kahit simple lang, sobrang halaga para sa akin.</p><p>Dumating ang anniversary ng church ng Mahabang Parang. Maraming inasikaso, lalo na siya bilang presidente ng kabataan. Tumulong ako sa technicals, sa music, sa mga ipe-print, sa mga aayusin sa loob at labas ng simbahan. At pagpatak ng araw ng anniversary, nagdala ako ng camera para kahit papaano may documentation ang church para sa kanilang mga post.</p><p>Dumating rin ang aming mga kaarawan. March 11, binati niya ako at pag-uwi ko sa Batangas, Pumunta kami sa brand new favorite cafe namin, Hiraya Cafe and nag-regalo siya ng damit, isang sundong kulay blue at isang brown polo shirt. Napakaganda ng pagkakapares, super fresh suotin, at sobrang bet ko. Pagdating ng April 1, kaarawan niya, nasa Mindoro na ako. Kaya nag-ipon ako ng mga video greetings mula sa iba't ibang tao, kahit mga hindi ko ka-close, kahit mga malapit sa kanya na hindi ko gaanong kilala. Nagulat siya. At kahit antok na siya nang matanggap iyon, pinanood pa rin niya. Thankful ako dahil na-appreciate niya ang effort.</p><p>Hindi ko sukat akalain na matutuklasan ko ang version ko na isang lalaking willing magbigay ng buong effort para sa isang babae. At ang ganda ng pakiramdam na may babaeng magbibigay ng effort pabalik sa iyo. Alam ko ang kanyang mga paghihirap. Alam ko ang mga naranasan niya bago pa namin magsimula. At dahil narito na kami ngayon, hindi ko kayang huwag gawin ang aking best bilang isang lalaking magmamahal sa kanya, hanggang dulo, para sa kanya lang, at wala nang iba.</p>`,
        images: [
            { src: "images/ep5_image1.jpg", caption: "I fell for tis girl and this girl alone" },
            { src: "images/ep5_image2.jpg", caption: "Yung pitik mo sa amin hehe" },
            { src: "images/ep5_image3.jpg", caption: "Our first 232 na tayo lang dalawa" },
            { src: "images/ep5_image4.jpg", caption: "LIBRO WAAAH" },
            { src: "images/ep5_image5.jpg", caption: "Hiraya na may konting buhok ko na totoy" },
            { src: "images/ep5_image6.jpg", caption: "Anniversary ng MPIC mwehihi" }
        ]
    },
    {
        id: 6,
        title: "ELEVEN",
        subtitle: "Episode 6",
        dur: "10m",
        hook: "My first, my last. My everything.",
        description: "It was the day that my heart was signed by God at was given to you officially. The day where the choir sang and the heavens opened up. The day you said 'Yes' to forever with me.",
        type: "gallery",
        story: `<p class="essay-lead">The day my heart was signed by God and was given to you officially.</p><p>Nagkaroon ng palibot-liham ang PKKI National para sa isang National activity, ang National Youth Sports Camp 2026, na may title na <em>"ACTIVATED: Faith that moves, lives, and serves."</em> Hindi ko itatanggi, gustong gusto kong sumama. Ngayon nasa Batangas na ako, mas abot ko na ang mga ganitong klaseng event compared noong nasa Mindoro pa ako na kailangan ko pang sumakay ng barko. Ang camp ay sa Laguna lang, malapit na malapit. Pero ang iniisip ko noon ay kung financially kaya ko ba.</p><p>Hindi ko muna ito pinilit. Hindi naman siya priority that time, mas gusto kong unahin ang pag-aaral. Hanggang nag-chat sa akin si Anjie at tinanong kung gusto ko raw sumama. Hindi dahil basta nagyaya lang siya, kundi pinipilit niya ako dahil gusto niya akong makasama. At ang tono niya ay may pahiwatig. Kapag daw hindi ako sasama, tatlong araw kaming hindi magkakausap. Malulungkot siya. At sa loob ko, alam ko na malulungkot din ako kasi mamimiss ko siya, at hindi ko iyon itatanggi.</p><p>Gumawa ako ng paraan. Nagtanong-tanong, naghanap ng mga kliyente para madagdagan ang pambaon at registration fee. Buti na lang, nagkaroon ng 1K na bigay ang District Six para sumama ako, at nagdagdag pa ang Bucayao IEMELIF church. Nagkaroon din ako ng pambili ng mga personal na bagay at souvenirs. Nagpapasalamat ako sa Panginoon dahil binigyan niya ako ng pagkakataon. Pero hindi ko pa alam noon na may mas maganda pa palang plano Siya para sa araw na iyon.</p><p>Pagkatapos ng mga araw ng praktis, pagkatapos ng biyahe papuntang San Antonio para sa opening preparations, mas naging handa ang puso ko. Mas naging pursigido mag-impake, bumili ng mga kailangan, at sumama sa camp.</p><p>Pagdating sa Laguna, nagpaganda ang paligid. Katabi ng bundok ang venue, payapa, tahimik. Mahina ang signal pero hindi naman iyon problema kasi ang pumunta naman kami doon para sa fellowship, sa sports, at sa Panginoon.</p><p>Tatlong araw, dalawang gabi. Nakakapagod, pero worth it. Sa biyahe, nakatulog nang maayos. Pagdating doon, ang una kong iniisip ay kung saan tutulog at saan ilalagay ang mga gamit ko kasi wala pa ang mga kasamahan ko. Naflatan ang District Six. Pero sinabi ni Anjie na huwag akong mag-alala, darating naman sila. Nagsimula na ang tugtugan. Ako ang nagpiano, siya ang nag-drums. Hindi ito para sa tao, para ito sa Panginoon. Dumating ang mga taga-District Six alas nuwebe ng umaga, nakausap kami, at pinakinggan ang mensahe tungkol sa sports at pagiging matatag, na ang tunay na panalo ay hindi ang score kundi ang pagpupursigi hanggang makilala ang kaluwalhatian ng Diyos.</p><p>Marami pang nangyari buong araw. May mga laro, dance competition, volleyball. Pero sa hindi inaasahang sandali, nakita ko ang isang lalaki na humawak ng kamay ni Anjie, isang tao mula sa kanyang nakaraan. Naroon siya. Nagulat ako. Nagselos. Bumigat ang damdamin ko at naisip ko kung bakit parang may ibang piniprioritize siya kaysa sa akin. Pero dahil na-open na kami sa isa't isa, naka-comfort na naman siya sa akin. Kailangan ko lang isipin ang aking sarili at huwag hayaang guluhin ng insecurity ang mensahe na pinuntahan namin rito.</p><p>At habang sumisilip ako sa kanya, napansin ko na siya mismo ang lumalayo nang kusa. Kahit hindi niya alam na nakatingin ako, ginagawa niya ang kanyang best para pangalagaan ang tiwala na ibinigay ko sa kanya. At ginawa ko rin ang tiwala niya sa akin, na hindi ako mag-o-overthink, hindi ako magko-cause ng scene. Pinangalagaan ko iyon. Lubos ang saya ko. Lubos ang pasasalamat ko sa Panginoon.</p><p>Abril 10. 11:30 PM. Nananalangin ako sa loob ng kwarto, mag-isa, kausap lang ang Panginoon. Ipinagpray ko ang aking sarili at ang lahat ng nararamdaman ko, ang kalungkutan, ang selos, ang pag-aalala. At sa tulong ng Panginoon, naibalik ko ang sarili ko sa katahimikan. Masaya na ako. Secured na naman. Pumasok siya sa kwarto. Sinabihan niya ang mga kasama niya na hayaan muna ako. Natouched ako doon. To the point na nasabi ko sa Panginoon, <em>"Lord, kapag talaga hindi na ito ang babae para sa akin, magtatampo talaga ako sa 'Yo."</em> Baka pabiro, pero baka pakinggan talaga ng Panginoon.</p><p>Abril 10. 11:59 PM. Tinawagan niya ako sa labas para kausapin, kamustain, tanungin kung anong nararamdaman ko. Okay na ba ako. Ganoon lagi siyang mag-alaga.</p><p>Pagpatak ng hatinggabi. Abril 11.</p><p>May iniabot siya sa akin. Isang bracelet, nakita ko nang pinagagawa niya ito sa isang booth doon. Na-appreciate ko ang effort niya, nasabi ko sa sarili ko na gagamitin ko ito, itatreasure ko. Pero nang sabihin niya, <em>"Basahin mo naman,"</em> binasa ko ang nakasulat sa bracelet.</p><p><em>"My Berjie, It's a Yes."</em></p><p>Hays. Eto na nga.</p><p>Hindi ko napigilan ang sarili ko na tumalon at muntik na akong mauntog sa bakal sa itaas ko. Hindi ko mapigilan na mapaupo, hindi ko maisara ang bibig ko sa sobrang gulat. Ibinigay na niya sa akin ang buong tiwala niya, ang desisyon niya na maging kami na, na maging ako ang kanyang lalaki at maging siya ang aking babae.</p><p>Ang naramdaman ko that time? Ubod ng saya. Naalala ko ang kwento ni Adan at Eva, kung paano binigay ng Panginoon si Eva kay Adan. Ganoon ang naramdaman ko. Binigay ng Panginoon si Anjie para sa akin.</p><p>Napayakap na lang ako sa kanya. Napaluha na lang din. Kasi siya ang aking unang girlfriend, at agad ko namang ipinagdasal ang aming relationship kasi ito ang simula ng panibagong chapter ng aming buhay bilang magpartner. Itinaas ko sa Panginoon ang bracelet, simbolo ng kanyang desisyon at ng aming desisyon, na kami na, kaming dalawa, habang buhay. Nawa tulungan kami ng Panginoon hanggang dulo. Bagamat hindi perpekto ang aming mga buhay at hindi rin protektado ang mangyayari sa amin, ang tulong Niya ang mananatili. At nawa ang plano Niya ang mananahi, kahit hindi ang aming sariling plano.</p>`,
        images: [
            { src: "images/tick.mp4", caption: "A tick of the clock" },
            { src: "images/ep6_image2.jpg", caption: "My hot babe nga pala" },
            { src: "images/ep6_image3.jpg", caption: "Cartoon Network" },
            { src: "images/ep6_image4.jpg", caption: "My most beautiful bluelalurl" },
            { src: "images/ep6_image5.jpg", caption: "For God is Love, So I love Him, So I love you" },
            { src: "images/ep6_image6.jpg", caption: "CHAMPION YAAAY!!!" }
        ]
    },

];

// 2. STATE VARIABLES
let selectedEpisodeIndex = 1;
let currentLightboxEpId = null;
let currentLightboxImgIdx = null;
let isMusicPlaying = false;

// 3. MUSIC PLAYER CONTROL
const bgMusic = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle-btn');
const musicBars = musicToggleBtn ? musicToggleBtn.querySelector('.music-bars') : null;

function toggleMusic(play) {
    if (!bgMusic) return;
    const shouldPlay = play !== undefined ? play : bgMusic.paused;

    if (shouldPlay) {
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicBars?.classList.add('playing');
        }).catch(err => {
            console.log("Audio play blocked by browser policies. Waiting for interaction.", err);
        });
    } else {
        bgMusic.pause();
        isMusicPlaying = false;
        musicBars?.classList.remove('playing');
    }
}

// Autoplay triggers upon first user interaction
function initAutoplay() {
    const startAudio = () => {
        if (!isMusicPlaying) {
            toggleMusic(true);
        }
        window.removeEventListener('click', startAudio);
        window.removeEventListener('keydown', startAudio);
        window.removeEventListener('touchstart', startAudio);
    };
    window.addEventListener('click', startAudio);
    window.addEventListener('keydown', startAudio);
    window.addEventListener('touchstart', startAudio);
}

// 4. SPA ROUTER
const routes = {
    'home': 'view-home',
    'episodes': 'view-episodes',
    'overview': 'view-overview',
    'essay': 'view-essay'
};

function router() {
    const hash = window.location.hash || '#/home';
    const cleanHash = hash.replace(/^#\//, '');
    const [path, queryString] = cleanHash.split('?');

    // Parse query string (e.g. ?ep=1)
    const params = {};
    if (queryString) {
        queryString.split('&').forEach(pair => {
            const [key, value] = pair.split('=');
            params[key] = decodeURIComponent(value);
        });
    }

    let targetViewId = routes[path] || 'view-home';

    // Hide all views first
    document.querySelectorAll('.spa-view').forEach(view => {
        view.classList.remove('active', 'visible');
    });

    // Show target view with animation
    const targetView = document.getElementById(targetViewId);
    if (targetView) {
        targetView.classList.add('active');
        void targetView.offsetWidth; // Force layout recalculation
        targetView.classList.add('visible');
    }

    // Update active navbar navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    if (path === 'home' || !path) {
        document.getElementById('nav-home')?.classList.add('active');
    } else {
        document.getElementById('nav-episodes')?.classList.add('active');
    }

    // Setup specific view behaviors
    if (targetViewId === 'view-episodes') {
        renderEpisodesList();
        selectEpisode(selectedEpisodeIndex);
    } else if (targetViewId === 'view-overview') {
        const epId = parseInt(params.ep, 10) || 1;
        setupOverviewView(epId);
    } else if (targetViewId === 'view-essay') {
        const epId = parseInt(params.ep, 10) || 1;
        setupEssayView(epId);
    }

    // Smooth scroll page to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 5. EPISODES VIEW LOGIC
function renderEpisodesList() {
    const container = document.getElementById('episodes-list-container');
    if (!container) return;

    container.innerHTML = episodesData.map(ep => {
        const isSelected = selectedEpisodeIndex === ep.id;
        const formattedNum = ep.id < 10 ? `0${ep.id}` : ep.id;

        return `
            <div class="episode-row ${isSelected ? 'selected' : ''}" data-ep-id="${ep.id}">
                <div class="ep-num">${formattedNum}</div>
                <div class="ep-thumb-container">
                    <img src="./images/ep${ep.id}_thumb.jpg" alt="${ep.title}">
                    <div class="ep-play-overlay">
                        <div class="ep-play-icon-bg">
                            <i data-lucide="play"></i>
                        </div>
                    </div>
                </div>
                <div class="ep-details">
                    <div class="ep-header-line">
                        <span class="ep-title">${ep.title}</span>
                        <span class="ep-dur">${ep.dur}</span>
                    </div>
                    <p class="ep-hook">${ep.hook}</p>
                </div>
            </div>
        `;
    }).join('');

    // Rerender Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Attach row events
    container.querySelectorAll('.episode-row').forEach(row => {
        row.addEventListener('click', () => {
            const epId = parseInt(row.getAttribute('data-ep-id'), 10);
            selectEpisode(epId);

            // Clicking an episode in list now routes directly to its full-screen overview page
            window.location.hash = `#/overview?ep=${epId}`;
        });
    });
}

function selectEpisode(epId) {
    selectedEpisodeIndex = epId;

    document.querySelectorAll('#episodes-list-container .episode-row').forEach(row => {
        const rowId = parseInt(row.getAttribute('data-ep-id'), 10);
        if (rowId === epId) {
            row.classList.add('selected');
        } else {
            row.classList.remove('selected');
        }
    });

    const ep = episodesData.find(e => e.id === epId);
    if (!ep) return;

    const previewTitle = document.getElementById('preview-card-title');
    const previewDur = document.getElementById('preview-card-dur');
    const previewDesc = document.getElementById('preview-card-desc');
    const previewImg = document.getElementById('preview-card-img');

    if (previewTitle) previewTitle.textContent = ep.title;
    if (previewDur) previewDur.textContent = ep.dur;
    if (previewDesc) previewDesc.textContent = ep.description;

    if (previewImg) {
        previewImg.src = `./images/ep${epId}_thumb.jpg`;
    }
}

// 6. EPISODE OVERVIEW VIEW LOGIC
function setupOverviewView(epId) {
    const ep = episodesData.find(e => e.id === epId);
    if (!ep) return;

    // Save active episode selection
    selectedEpisodeIndex = epId;

    // Set title, description, and metadata tags
    const titleEl = document.getElementById('overview-title');
    const descEl = document.getElementById('overview-description');
    const durEl = document.getElementById('overview-dur-tag');
    const yearEl = document.getElementById('overview-year-tag');
    const heroBanner = document.getElementById('overview-hero-banner');

    if (titleEl) titleEl.textContent = ep.subtitle + ": " + ep.title;
    if (descEl) descEl.textContent = ep.description;
    if (durEl) durEl.textContent = ep.dur;

    // Set fullscreen hero background image
    if (heroBanner) {
        heroBanner.style.backgroundImage = `url('./images/ep${epId}_thumb.jpg')`;
    }

    // Bind big play button to route to essay story page
    const playBtn = document.getElementById('overview-play-btn');
    if (playBtn) {
        // Clear previous listeners by replacing node
        const newPlayBtn = playBtn.cloneNode(true);
        playBtn.parentNode.replaceChild(newPlayBtn, playBtn);
        newPlayBtn.addEventListener('click', () => {
            window.location.hash = `#/essay?ep=${epId}`;
        });
    }
}

// 7. ESSAY & STORIES VIEW LOGIC
function setupEssayView(epId) {
    const ep = episodesData.find(e => e.id === epId);
    if (!ep) return;

    selectedEpisodeIndex = epId;

    // Update Header tags
    const subtitleEl = document.getElementById('essay-subtitle-tag');
    const titleEl = document.getElementById('essay-title');
    const textContainer = document.getElementById('essay-content-container');

    if (subtitleEl) subtitleEl.textContent = ep.subtitle;
    if (titleEl) titleEl.textContent = ep.title;

    // Inject Custom Story Text
    if (textContainer) {
        textContainer.innerHTML = ep.story;
    }

    // Toggle memories gallery section visibility based on whether the episode has images
    const gallerySection = document.getElementById('essay-gallery-section');
    if (gallerySection) {
        if (!ep.images || ep.images.length === 0) {
            gallerySection.style.display = 'none';
            return;
        } else {
            gallerySection.style.display = 'block';
        }
    }

    // Populate the photo carousel at the bottom of the essay page
    const carouselContainer = document.getElementById('gallery-carousel-container');
    if (!carouselContainer) return;

    carouselContainer.innerHTML = ep.images.map((img, idx) => {
        const isVideo = img.src.toLowerCase().endsWith('.mp4');
        return `
            <div class="carousel-card" data-img-index="${idx}">
                ${isVideo ?
                `<video src="${img.src}" autoplay loop muted playsinline></video>` :
                `<img src="${img.src}" alt="${img.caption}" loading="lazy">`
            }
                <div class="carousel-card-caption">${img.caption}</div>
            </div>
        `;
    }).join('');

    // Attach click triggers for Lightbox
    carouselContainer.querySelectorAll('.carousel-card').forEach(card => {
        card.addEventListener('click', () => {
            const idx = parseInt(card.getAttribute('data-img-index'), 10);
            openLightbox(epId, idx);
        });
    });

    // Reset carousel scroll
    carouselContainer.scrollLeft = 0;
}

// 8. LIGHTBOX CONTROLS
function openLightbox(epId, imgIdx) {
    const ep = episodesData.find(e => e.id === epId);
    if (!ep || !ep.images[imgIdx]) return;

    currentLightboxEpId = epId;
    currentLightboxImgIdx = imgIdx;

    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img');
    const videoEl = document.getElementById('lightbox-video');
    const captionEl = document.getElementById('lightbox-caption');

    if (!modal || !captionEl) return;

    const media = ep.images[imgIdx];
    const isVideo = media.src.toLowerCase().endsWith('.mp4');

    if (isVideo) {
        if (imgEl) imgEl.style.display = 'none';
        if (videoEl) {
            videoEl.src = media.src;
            videoEl.style.display = 'block';
            videoEl.play().catch(e => console.log("Video autoplay blocked", e));
        }
    } else {
        if (videoEl) {
            videoEl.pause();
            videoEl.style.display = 'none';
        }
        if (imgEl) {
            imgEl.src = media.src;
            imgEl.style.display = 'block';
        }
    }

    captionEl.textContent = media.caption;
    modal.classList.add('active');
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
        modal.classList.remove('active');
    }
    const videoEl = document.getElementById('lightbox-video');
    if (videoEl) {
        videoEl.pause();
    }
    currentLightboxEpId = null;
    currentLightboxImgIdx = null;
}

function navigateLightbox(direction) {
    if (currentLightboxEpId === null || currentLightboxImgIdx === null) return;

    const ep = episodesData.find(e => e.id === currentLightboxEpId);
    if (!ep) return;

    let newIdx = currentLightboxImgIdx + direction;
    if (newIdx < 0) {
        newIdx = ep.images.length - 1;
    } else if (newIdx >= ep.images.length) {
        newIdx = 0;
    }

    currentLightboxImgIdx = newIdx;

    const imgEl = document.getElementById('lightbox-img');
    const videoEl = document.getElementById('lightbox-video');
    const captionEl = document.getElementById('lightbox-caption');

    if (captionEl) {
        const media = ep.images[newIdx];
        const isVideo = media.src.toLowerCase().endsWith('.mp4');
        const activeMediaEl = isVideo ? videoEl : imgEl;
        const inactiveMediaEl = isVideo ? imgEl : videoEl;

        if (inactiveMediaEl) {
            inactiveMediaEl.style.opacity = '0';
            inactiveMediaEl.style.display = 'none';
            if (inactiveMediaEl.tagName === 'VIDEO') {
                inactiveMediaEl.pause();
            }
        }

        if (activeMediaEl) {
            activeMediaEl.style.opacity = '0';
            activeMediaEl.style.transform = 'scale(0.95)';
            activeMediaEl.style.display = 'block';

            setTimeout(() => {
                if (isVideo) {
                    videoEl.src = media.src;
                    videoEl.play().catch(e => console.log("Video play failed", e));
                } else {
                    imgEl.src = media.src;
                }
                captionEl.textContent = media.caption;
                activeMediaEl.style.opacity = '1';
                activeMediaEl.style.transform = 'scale(1)';
            }, 150);
        }
    }
}

// 9. EVENT INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    // Render Icons initially
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Start background music listener
    initAutoplay();

    // Init Routing
    window.addEventListener('hashchange', router);
    window.addEventListener('load', router);

    // Header navigation events
    document.getElementById('logo-btn')?.addEventListener('click', () => { window.location.hash = '#/home'; });
    document.getElementById('nav-home')?.addEventListener('click', () => { window.location.hash = '#/home'; });
    document.getElementById('nav-episodes')?.addEventListener('click', () => { window.location.hash = '#/episodes'; });

    // Header scroll background effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.app-header');
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    // Music Player click event
    musicToggleBtn?.addEventListener('click', () => {
        toggleMusic();
    });

    // Homepage play and more-info events
    document.getElementById('home-play-btn')?.addEventListener('click', () => {
        // Navigates to the overview page of Episode 1
        window.location.hash = `#/overview?ep=1`;
    });
    document.getElementById('home-info-btn')?.addEventListener('click', () => {
        window.location.hash = '#/episodes';
    });

    // Sidebar Preview Card play event
    document.getElementById('preview-play-btn')?.addEventListener('click', () => {
        if (selectedEpisodeIndex) {
            window.location.hash = `#/overview?ep=${selectedEpisodeIndex}`;
        }
    });

    // Overview Back button
    document.getElementById('overview-back-btn')?.addEventListener('click', () => {
        window.location.hash = '#/episodes';
    });

    // Essay Back button
    document.getElementById('essay-back-btn')?.addEventListener('click', () => {
        if (selectedEpisodeIndex) {
            window.location.hash = `#/overview?ep=${selectedEpisodeIndex}`;
        } else {
            window.location.hash = '#/episodes';
        }
    });

    // Horizontal Scroll Buttons for Carousel
    const carouselContainer = document.getElementById('gallery-carousel-container');
    document.getElementById('carousel-prev-btn')?.addEventListener('click', () => {
        carouselContainer?.scrollBy({ left: -300, behavior: 'smooth' });
    });
    document.getElementById('carousel-next-btn')?.addEventListener('click', () => {
        carouselContainer?.scrollBy({ left: 300, behavior: 'smooth' });
    });

    // Lightbox Control actions
    document.getElementById('lightbox-close-btn')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev-btn')?.addEventListener('click', () => navigateLightbox(-1));
    document.getElementById('lightbox-next-btn')?.addEventListener('click', () => navigateLightbox(1));

    // Handle Lightbox backdrop click to close
    const lightboxModal = document.getElementById('lightbox-modal');
    lightboxModal?.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Keyboard controls for Lightbox
    window.addEventListener('keydown', (e) => {
        if (lightboxModal && lightboxModal.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                navigateLightbox(-1);
            } else if (e.key === 'ArrowRight') {
                navigateLightbox(1);
            }
        }
    });
});
