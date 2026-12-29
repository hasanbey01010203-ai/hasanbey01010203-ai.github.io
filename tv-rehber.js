// KRYZE TV • Kısa tanıtımlar. Katalogda bulunmayan bölümler eklenmez.
const stories = {
  'Naruto':['Aksiyon','Ninja akademisinin en yaramaz öğrencisi Naruto, bir gün köyün lideri olacağına inanıyor. Önce mezuniyet sınavını geçmesi gerek.'],
  'Yedi Ölümcül Günah':['Fantastik','Krallığını kurtarmak isteyen Prenses Elizabeth, hain ilan edilen yedi şövalyenin peşine düşer. İlk ipucu, Meliodas’ın işlettiği gezgin handadır.'],
  'Attack on Titan':['Aksiyon','Devlerin yıktığı bir duvar, Eren ve arkadaşlarının bildiği dünyanın sınırlarını değiştirir.'],
  'SPY × FAMILY':['Komedi','Bir casus, bir suikastçı ve zihin okuyabilen küçük bir kız aynı çatı altında. Ailenin sırlarını yalnızca Anya biliyor.'],
  'Doraemon':['Komedi','Gelecekten gelen robot kedi Doraemon, Nobita’nın gündelik dertlerine cebinden çıkardığı sıra dışı icatlarla çözüm arar.'],
  'One-Punch Man':['Aksiyon','Saitama her dövüşü tek yumrukla kazanıyor. Onu gerçekten zorlayacak biri var mı?'],
  'DAN DA DAN':['Gizem','Momo hayaletlere, Okarun uzaylılara inanıyor. Bahse girdikleri gece ikisi de haklı çıkar.'],
  'Frieren: Beyond Journey’s End':['Fantastik','Bir zamanlar dünyayı kurtaran elf büyücü Frieren, eski yol arkadaşlarını daha iyi anlamak için yeniden yola çıkar.'],
  'Tokyo Revengers':['Aksiyon','Geçmişine dönen Takemichi, çocukluk aşkının geleceğini değiştirmek için tehlikeli bir çetenin içine girer.'],
  'Re:ZERO':['Fantastik','Başka bir dünyada uyanan Subaru, zamanda geri dönmenin ağır bir bedeli olduğunu öğrenir.'],
  'Mob Psycho 100':['Komedi','Mob sıradan bir öğrenci olmak ister. Bastırdığı duygular büyüdükçe psişik güçlerini dizginlemek zorlaşır.'],
  'Classroom of the Elite':['Gizem','Seçkin bir okulda öğrenciler, sınıflarının kaderini belirleyen puan sisteminin açıklarını arar.'],
  'That Time I Got Reincarnated as a Slime':['Fantastik','Yeni bir hayata küçük bir balçık yaratığı olarak başlayan Rimuru, farklı halkları bir araya getirir.'],
  'Mushoku Tensei: Jobless Reincarnation':['Fantastik','Rudeus, geçmişinin anılarıyla büyü dolu yeni bir dünyada ikinci şansını değerlendirmeye çalışır.'],
  'Fairy Tail: 100 Years Quest':['Fantastik','Natsu ve ekibi, yüz yıldır kimsenin tamamlayamadığı bir görev için bilinmeyen bir kıtaya gider.'],
  'Shangri-La Frontier':['Macera','Kusurlu oyunların ustası Sunraku, bu kez milyonların oynadığı bir sanal dünyaya adım atar.'],
  'Pokémon • Generations':['Macera','Farklı bölgelerdeki eğitmenlerin gözünden Pokémon dünyasının dönüm noktalarına dön.'],
  'Pokémon • Twilight Wings':['Macera','Galar’da bir çocuk, hayranı olduğu şampiyonun maçına ulaşabilmek için bir mektup yazar.'],
  'Pokémon • Paldean Winds':['Macera','Üç öğrenci, okullarını tanıtan bir film çekmek için Paldea’nın dört bir yanını keşfeder.'],
  'Pokémon • Evolutions':['Macera','Şampiyonlardan genç eğitmenlere uzanan sekiz öykü, Pokémon dünyasının farklı bölgelerinde geçiyor.'],
  'Pokémon • Hisuian Snow':['Macera','Karlı Hisui dağlarında bir insanla bir Pokémon’un beklenmedik karşılaşması her şeyi değiştirir.'],
  'Hyouka':['Gizem','Bir okul kulübünde tanışan dört genç, geçmişten kalan küçük ipuçlarının peşine düşer.'],
  'Zom 100: Bucket List of the Dead':['Komedi','Zombi salgınıyla işe gitmek zorunda kalmayan Akira, hayattayken yapmak istediği yüz şeyin listesini hazırlar.'],
  'The God of High School':['Aksiyon','Ülkenin en güçlü liselisini arayan turnuvada dövüşçüleri gizli bir mücadele bekler.'],
  'BOFURI':['Macera','Yeni bir oyuna başlayan Maple bütün puanlarını savunmaya yatırınca beklenmedik bir efsaneye dönüşür.'],
  'A Sign of Affection':['Romantik','İşitme engelli üniversite öğrencisi Yuki, gezgin Itsuomi ile tanışınca dünyasını onunla paylaşmaya başlar.'],
  'The Devil Is a Part-Timer!':['Komedi','Tokyo’da gücünü kaybeden şeytan kralın ilk hedefi, kirasını ödeyecek bir iş bulmaktır.'],
  'ARTE':['Drama','Rönesans Floransa’sında genç Arte, ressam olmak için kendisini çırak olarak kabul edecek bir usta arar.'],
  'The Dawn of the Witch':['Fantastik','Geçmişini hatırlamayan bir büyü öğrencisi, okuldan uzak bir eğitim yolculuğuna çıkar.'],
  'Unlimited Gacha':['Fantastik','Grubu tarafından terk edilen Light, en derin zindanda yeteneğinin gerçek gücünü keşfeder.'],
  'NEW GAME!!':['Komedi','Genç tasarımcı Aoba ve arkadaşları, bir oyun stüdyosunda hayallerini ekrana taşımaya çalışır.'],
  'Failure Frame':['Fantastik','Zayıf görülüp sürgüne gönderilen Touka, kimsenin önemsemediği yeteneklerle hayatta kalmayı öğrenir.'],
  'She Professed Herself Pupil of the Wise Man':['Fantastik','Bir oyuncu, çok iyi bildiği bir fantastik dünyanın içinde tanımadığı bir bedende uyanır.'],
  'Let This Grieving Soul Retire!':['Komedi','Efsanevi bir hazine avcısı olarak tanınan Krai’nin tek isteği, her şeyi bırakıp emekli olmaktır.'],
  'I Left My A-Rank Party':['Fantastik','Eski grubundan ayrılan büyücü Yuke, eski öğrencileriyle yepyeni bir maceraya atılır.'],
  "A Nobody's Way Up to an Exploration Hero":['Macera','Basit görevlerle geçinen bir zindan kâşifi, nadir bir kart bulunca yepyeni bir yol keşfeder.'],
  'Beyblade X':['Spor','Yeni bir takım, X Kulesi’nin zirvesine çıkmak için arenanın en güçlü rakiplerine meydan okur.'],
  'Sonic X':['Macera','Sonic ve arkadaşları bir patlama sonrası kendilerini insanların dünyasında bulur.'],
  'Sherlock Hound':['Gizem','Hound ve Watson, Londra sokaklarında Profesör Moriarty’nin tuhaf planlarını çözmeye çalışır.'],
  'Gönül Dağı':['Drama','Gedelli’de üç kuzen, bozkırın ortasında kendi uçaklarını yapmaya karar verir.'],
  'Teşkilat':['Aksiyon','Bir grup istihbaratçı, gizli görevleri için tanıdıkları hayatı geride bırakır.'],
  'Tosun Paşa':['Komedi','Yeşil Vadi uğruna çekişen iki aileden biri, evin uşağını Tosun Paşa kılığına sokar.'],
  'Süt Kardeşler':['Komedi','Bir konakta birbirine karışan kimlikler ve geceleri ortaya çıkan Gulyabani, herkesi telaşa sürükler.'],
  'Hababam Sınıfı Uyanıyor':['Komedi','Sınıfa yeni katılan Ahmet, Hababam’ın alışkanlıklarını sorgulamaya başlar.'],
  'Neşeli Günler':['Komedi','Turşu suyunun sırrı yüzünden ayrılan bir çifti yıllar sonra çocukları bir araya getirmeye çalışır.'],
  'Spring':['Fantastik','Bir çoban ve köpeği, mevsimlerin değişmesi için kadim ruhlarla karşılaşır.']
};
export function story(item){
 const title=item[1];
 if(stories[title])return stories[title];
 if(title.startsWith('Pokémon'))return ['Macera','Eğitmenlerin ve Pokémon dostlarının birbirinden farklı yolculuklarını keşfet.'];
 if(title.startsWith('Beyblade'))return ['Spor','Yeni rakipler, özel tasarımlar ve son ana kadar süren arena mücadeleleri.'];
 if(title.startsWith('Yu-Gi-Oh!'))return ['Macera','Her kartın bir sonraki hamleyi değiştirdiği düello dünyasına gir.'];
 return [item[2],''];
}
const names={
 'Naruto':[
   ['Sahne Naruto’nun','Mezuniyet sınavından sonra Naruto’ya yasak bir parşömenle ilgili gizli bir görev verilir.'],
   ['Benim adım Konohamaru!','Hokage’nin torunu Konohamaru, Naruto’dan kendisine bir teknik öğretmesini ister.']
 ],
 'Yedi Ölümcül Günah':[
  ['Yedi Ölümcül Günah','Paslı bir zırhın içinden çıkan yabancı, Meliodas’ın hanına bir sır getirir.'],
  ['Kutsal Şövalye’nin Kılıcı','Meliodas ve Elizabeth, suyu kesilen bir köyde tuhaf bir kılıç bulur.'],
  ['Uyuyan Ormandaki Günah'],['Küçük Kızın Rüyası'],['Ölmen Gerekse Bile'],['Başlangıcı Müjdeleyen Şiir'],['Dokunaklı Buluşma'],['Korkutan Takipçi'],['Karanlık Darbe'],['Vaizel Dövüş Festivali']
 ],
 'Pokémon • Hisuian Snow':[['Buz mavisi'],['Karda alevler'],['İki renk']],
 'Pokémon • Twilight Wings':[['Mektup'],['Antrenman'],['Dost'],['Akşam dalgaları'],['Asistan'],['Ay ışığı'],['Gökyüzü']],
 'Pokémon • Evolutions':[['Şampiyon'],['Tutulma'],['Vizyoner'],['Plan'],['Rakip'],['Dilek'],['Gösteri'],['Keşif']],
 'Pokémon • Generations':['Macera','Takip','Meydan okuyan','Öfke Gölü','Miras','Yeniden uyanış','Görü','Mağara','Haber','Eski şato','Yeni dünya','Magma Taşı','Ayaklanma','Donmuş dünya','Kralın dönüşü','Sonsuz güzellik','Soruşturma','Kurtuluş'].map(n=>[n])
};
export const episodeCopy=(item,i)=>names[item[1]]?.[i]||[];
