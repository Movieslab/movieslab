/* =========================================================
   anime.js  -  ALL ANIME MOVIES live here (separate from movies.js)
   ---------------------------------------------------------
   Anime is kept apart from the Hollywood list on purpose:
   it shows ONLY on anime.html (and opens on movie.html as usual).
   It does not appear in Explore, the studios or the search box.

   HOW TO ADD AN ANIME MOVIE
   1. Copy the example block below and paste it above the closing  };
   2. Change the key (the word before the colon, no spaces: e.g. yourname)
   3. Fill in the details. Same fields as movies.js. A comma after every block.

   Actor photos: define them as const at the TOP of this file, like in
   movies.js, e.g.   const actorname = "https://...";
   then use  img: actorname  (no quotes) in the cast list.
   ========================================================= */

var animeMovies = (function () {

/* ---------- voice actor photos: paste each image link between the quotes ---------- */
const rumihiiragi = "https://tse1.mm.bing.net/th?q=Rumi+Hiiragi+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const miyuirino = "https://tse1.mm.bing.net/th?q=Miyu+Irino+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nanokahara = "https://tse1.mm.bing.net/th?q=Nanoka+Hara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hokutomatsumura = "https://tse1.mm.bing.net/th?q=Hokuto+Matsumura+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const natsukihanae = "https://tse1.mm.bing.net/th?q=Natsuki+Hanae+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const akarikito = "https://tse1.mm.bing.net/th?q=Akari+Kito+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hiroshimono = "https://tse1.mm.bing.net/th?q=Hiro+Shimono+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const yoshitsugumatsuoka = "https://tse1.mm.bing.net/th?q=Yoshitsugu+Matsuoka+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kotarodaigo = "https://tse1.mm.bing.net/th?q=Kota+Daigo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nanamori = "https://tse1.mm.bing.net/th?q=Nana+Mori+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// The Boy and the Heron
const lucapadovan             = "https://tse1.mm.bing.net/th?q=Luca+Padovan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gemmachan               = "https://tse1.mm.bing.net/th?q=Gemma+Chan+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const karenfukuhara           = "https://tse1.mm.bing.net/th?q=Karen+Fukuhara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const markhamill              = "https://tse1.mm.bing.net/th?q=Mark+Hamill+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Princess v 
const billycrudup             = "https://tse1.mm.bing.net/th?q=Billy+Crudup+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const clairedanes             = "https://tse1.mm.bing.net/th?q=Claire+Danes+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const minniedriver            = "https://tse1.mm.bing.net/th?q=Minnie+Driver+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jadapinkettsmith        = "https://tse1.mm.bing.net/th?q=Jada+Pinkett+Smith+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const keithdavid              = "https://tse1.mm.bing.net/th?q=Keith+David+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Children of the Sea
const manaashida              = "https://tse1.mm.bing.net/th?q=Mana+Ashida+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hiiroishibashi          = "https://tse1.mm.bing.net/th?q=Hiiro+Ishibashi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const seishuuragami           = "https://tse1.mm.bing.net/th?q=Seishu+Uragami+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const goroinagaki             = "https://tse1.mm.bing.net/th?q=Goro+Inagaki+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const yuaoi                   = "https://tse1.mm.bing.net/th?q=Yu+Aoi+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Weathering with You
const shunoguri               = "https://tse1.mm.bing.net/th?q=Shun+Oguri+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sakurakiryu             = "https://tse1.mm.bing.net/th?q=Kyu+Saku+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tsubasahonda            = "https://tse1.mm.bing.net/th?q=Tsubasa+Honda+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const chiekobaisho            = "https://tse1.mm.bing.net/th?q=Chieko+Baisho+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const seihiraizumi            = "https://tse1.mm.bing.net/th?q=Sei+Hiraizumi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";



const erifukatsu              = "https://tse1.mm.bing.net/th?q=Eri+Fukatsu+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shotasometani           = "https://tse1.mm.bing.net/th?q=Shota+Sometani+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sairiito                = "https://tse1.mm.bing.net/th?q=Sairi+Ito+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const kotonehanase            = "https://tse1.mm.bing.net/th?q=Kotone+Hanase+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// The Garden of Words
const kanahanazawa            = "https://tse1.mm.bing.net/th?q=Kana+Hanazawa+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const fumihirano              = "https://tse1.mm.bing.net/th?q=Fumi+Hirano+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// A Whisker Away
const miraishida              = "https://tse1.mm.bing.net/th?q=Mira+Shida+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const koichiyamadera          = "https://tse1.mm.bing.net/th?q=Koichi+Yamadera+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
// Jailer 2 
// extra photos that were used but never defined
const robertpattinson = "https://tse1.mm.bing.net/th?q=Robert+Pattinson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const christianbale = "https://tse1.mm.bing.net/th?q=Christian+Bale+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const florencepugh = "https://tse1.mm.bing.net/th?q=Florence+Pugh+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const willemdafoe = "https://tse1.mm.bing.net/th?q=Willem+Dafoe+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const davebautista = "https://tse1.mm.bing.net/th?q=Dave+Bautista+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gilliananderson = "https://tse1.mm.bing.net/th?q=Gillian+Anderson+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const billybobthornton = "https://tse1.mm.bing.net/th?q=Billy+Bob+Thornton+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// photos for the newly added anime (were missing)
const aoiyuki = "https://tse1.mm.bing.net/th?q=Aoi+Yuki+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const etsukoichihara = "https://tse1.mm.bing.net/th?q=Etsuko+Ichihara+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const masaminagasawa = "https://tse1.mm.bing.net/th?q=Masami+Nagasawa+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const monekamishiraishi = "https://tse1.mm.bing.net/th?q=Mone+Kamishiraishi+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const nobunagashimazaki = "https://tse1.mm.bing.net/th?q=Nobunaga+Shimazaki+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ryonarita = "https://tse1.mm.bing.net/th?q=Ryo+Narita+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ryunosukekamiki = "https://tse1.mm.bing.net/th?q=Ryunosuke+Kamiki+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const saorihayami             = "https://tse1.mm.bing.net/th?q=Saori+Hayami+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const kenshoono               = "https://tse1.mm.bing.net/th?q=Kensho+Ono+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const yuiishikawa             = "https://tse1.mm.bing.net/th?q=Yui+Ishikawa+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const megumihan               = "https://tse1.mm.bing.net/th?q=Megumi+Han+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const yukikaneko              = "https://tse1.mm.bing.net/th?q=Yuki+Kaneko+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const toshiyukitoyonaga       = "https://tse1.mm.bing.net/th?q=Toshiyuki+Toyonaga+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

/* ---------- added: photos for the newer anime ---------- */
const mutsumitamura           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl5xw6ErC1_R2Eydz2m9VTV1U11NzlqU1aB-Slhv16KA&s=10";
const asamiseto               = "https://www.crank-in.net/img/db/232085065105568_1200.jpg";
const ayumumurase             = "https://livedoor.blogimg.jp/gorizawa77/imgs/6/5/65b53c7c.png";
const daikiyamashita          = "https://newscast.jp/attachments/tvJn6uTn53DgrAWP8HDw.png";
const yumikokobayashi         = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXK4ztod1ttwHf7Y21_vZCKTD1YqfQxXAMMWZNjEh3YA&s=10";
const inoriminase             = "https://ogre.natalie.mu/media/pp/static/music/minaseinori/photo02.jpg";
const yuumikawai              = "https://image.cine21.com/resize/cine21/movie/2026/0106/15_19_56__695ca98cc1849%5BW680-%5D.jpg";
const mizukiyoshida           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7vLcKizYEvkopsS4uTmTO_UQaOm7baEx4UBsGvIN_7Nvt16e054HBIEVIHuPZAd-07yoLTbzAn2cr6RoLsOzyO12qjSImrXj7BUmvEknK&s=10";
const yoichirosaito           = "https://www.ycam.jp/asset/image/profile/yoichiro-saito.jpg";
const minamitakayama          = "https://is1-ssl.mzstatic.com/image/thumb/bXEjvEnJwV61kLVz1Erm5Q/1200x675mf.jpg";
const reisakuma               = "https://img2.animatetimes.com/2022/04/407a24f18ece5c0d41ae95a8325b110f66cc28774b63b7_89237064_37cb56046f23493e87841bd7f0e7dc652db958a0.jpg";
const kappeiyamaguchi         = "https://bucchigiri.jp/assets/img/cast/cast_7.jpg";
const keikotoda               = "https://img2.animatetimes.com/2021/06/60dab02b3957c_f6c09ea074d6c02b930c027b49e2cffd.jpg";
const miekonobusawa           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT4SJWvChh_OmqAuiVTw5mN0bvZNga48WXFR2BjQoCfA&s=10";
const harukokato              = "https://stat.ameba.jp/user_images/20210408/15/irusutyuu/2b/5f/j/o0480047914923173417.jpg";
const kenjimizuhashi          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlRmi0anHpEy5K2cU-Zwx1ZUYIHmubATvb19XgxRGpyNR8wGWX5kV7zwhwLHDbVuy2ihVLKVsAYAbE0J3pfptGC6mFDM5OQSvBmiMKPO_kqw&s=10";
const yoshimikondo            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR9Jl48zh0oyBkj665W5ca3lRV3mJJDQhAnMJbNEQYGQ&s=10";
const satomihanamura          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEWuaGVrBXoDa7jh-id37IhHFNRJjQ1-G3HCLFdylP0hIlJh8frQXuZieFlNee82CBPgPpvgElmwVov25D_LC-644_54UUybFvKrPVPzZ1&s=10";
const ayakaonoue              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7pv6Yz8WiRndpvIyk-Fhk_1KTuhvrOPE9kKe3NhuKLA&s=10";
const tsutomutatsumi          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK3FLdAgSc7BcMvcAhikG0YbbaiK-GVshLra4sB-VAaA&s=10";
const ayanoshiraishi          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC3bC3d41P06n3tgdLMXQx7PoUT4o5YaX6xWtZEIKi9Q&s=10";
const yoshikoshinohara        = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3DaUbEvmLLI_8qaK6ZOSkUqfgvOZT-Jk-RlXUKSKb-uUzAvFRd6AwuzbgZeU0R9D9Dtzj65LcleCtYcQxPewl0-rE32kTRiQf3AzFPgOI&s=10";
const akemiyamaguchi          = "https://www.animenewsnetwork.com/images/encyc/P1704-1935687556.1579304496.jpg";
const ojisuzuka               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR45Yxy9Ry5iG8gK3gv-6YLeoMk9gKgj8qivz4qwWgy8A&s=10";
const marieiitoyo             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9KdcFS54VRtK4lvEMwFCnKwY_tsZndF_NclntiGrwGA&s=10";
const tasukuhatanaka          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHulco7HMRna9_N9PWAbCt30QnAxJvRj4PzUuoPGvCSw&s=10";
const arisakomiya             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX29VTtlE0DHcCERr1O7stC2Y52zqzJDm_M-QHJ3T8xw&s=10";
const harukaterui             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs19RY37k2g6CjIn8vpT2s7RRbeqdouSMT_HP7DqgReg&s=10";
const rikiyakoyama            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7XQ4F-LJC2BjfAqQFe4ZOrmKsrQ99EG24h7PKj8B26Q&s=10";
const seirankobayashi         = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIns8KP1O31_gfqVfP1dtHgovaKzs31VLh6AnYTCfnrg&s";
const riisanaka               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaG31_-xjD0iMdXU_gy4XwPkplWA8zGGDkrl9dNcQtjaa6jJYTW8VRqjINGuCW5EtPTkoRYJ_fdy9do8t20XLZ6psPuJM_W_HHyNZV5PeDrQ&s=10";
const takuyaishida            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW2cwVzNPk9rFU5q4LLO9QCUlu01w-FEkduQxdAuU7WQ&s";
const mitsutakaitakura        = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvU__FUjDbErHHwwRd6e96mUxtED1RFjIY6rXEQS-RlYZ82NAEDVntXATKabaXR66ERSyO2VgdjyUZRmx09u1gsimh6WM_iYLw5ZZv0tFk&s=10";
const ayamikakiya             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZat9P_6-nFRM7NcUbBujiJKlIn1ekNddS8SKTfy0h_ope8djO43MhocekM3ctwAmaOg8Nkt9tWrJ_KasHH4u2RzZVg8b38JKarC9QISC9&s=10";
const sachiehara              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5fiSLXbpztTDgmgxFIyD2X0WFWUKARBoM-Pe5lpXrJQ&s=10";
// Wish Dragon  (movies.js)
const jimmywong               = "https://tse1.mm.bing.net/th?q=Jimmy+Wong+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const johncho                 = "https://tse1.mm.bing.net/th?q=John+Cho+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const constancewu             = "https://tse1.mm.bing.net/th?q=Constance+Wu+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const natashaliubordizzo      = "https://tse1.mm.bing.net/th?q=Natasha+Liu+Bordizzo+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jimmyoyang              = "https://tse1.mm.bing.net/th?q=Jimmy+O+Yang+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const aaronyoo                = "https://tse1.mm.bing.net/th?q=Aaron+Yoo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const willyunlee              = "https://tse1.mm.bing.net/th?q=Will+Yun+Lee+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ronnychieng             = "https://tse1.mm.bing.net/th?q=Ronny+Chieng+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Josee, the Tiger and the Fish  (anime.js)
const kayakiyohara            = "https://tse1.mm.bing.net/th?q=Kaya+Kiyohara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const taishinakagawa          = "https://tse1.mm.bing.net/th?q=Taishi+Nakagawa+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const yumemiyamoto            = "https://tse1.mm.bing.net/th?q=Yume+Miyamoto+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const kazuyukiokitsu          = "https://tse1.mm.bing.net/th?q=Kazuyuki+Okitsu+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lynn                    = "https://tse1.mm.bing.net/th?q=Lynn+Japanese+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const chiemimatsutera         = "https://tse1.mm.bing.net/th?q=Chiemi+Matsutera+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shintaromoriyama        = "https://tse1.mm.bing.net/th?q=Shintaro+Moriyama+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Into the Forest of Fireflies' Light  (anime.js)
const ayanesakura             = "https://tse1.mm.bing.net/th?q=Ayane+Sakura+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const kokiuchiyama            = "https://tse1.mm.bing.net/th?q=Koki+Uchiyama+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const izumisawada             = "https://tse1.mm.bing.net/th?q=Izumi+Sawada+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shinpachitsuji          = "https://tse1.mm.bing.net/th?q=Shinpachi+Tsuji+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const hayatotaya              = "https://tse1.mm.bing.net/th?q=Hayato+Taya+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kanehirayamamoto        = "https://tse1.mm.bing.net/th?q=Kanehira+Yamamoto+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const norikohidaka      = "https://tse1.mm.bing.net/th?q=Noriko+Hidaka+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const chikasakamoto     = "https://tse1.mm.bing.net/th?q=Chika+Sakamoto+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shigesatoitoi     = "https://tse1.mm.bing.net/th?q=Shigesato+Itoi+portrait&w=500&h=500&c=7&rs=1&p=0";
const sumishimamoto     = "https://tse1.mm.bing.net/th?q=Sumi+Shimamoto+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hitoshitakagi     = "https://tse1.mm.bing.net/th?q=Hitoshi+Takagi+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const toshiyukiamagasa  = "https://tse1.mm.bing.net/th?q=Toshiyuki+Amagasa+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tanniekitabayashi = "https://tse1.mm.bing.net/th?q=Tanie+Kitabayashi+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const megumiogata       = "https://tse1.mm.bing.net/th?q=Megumi+Ogata+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const mikakokomatsu     = "https://tse1.mm.bing.net/th?q=Mikako+Komatsu+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const yuichinakamura    = "https://tse1.mm.bing.net/th?q=Yuichi+Nakamura+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const takahirosakurai   = "https://tse1.mm.bing.net/th?q=Takahiro+Sakurai+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tomokazusugita    = "https://tse1.mm.bing.net/th?q=Tomokazu+Sugita+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
return {


  
theboyandtheheron: {
  title: "The Boy and the Heron",
  director: "Hayao Miyazaki",
  genres: ["Animation", "Adventure", "Fantasy"],
  pills: ["2023", "2H 4M", "IMDb 7.5", "PG-13"],
  overview:
    "A young boy named Mahito, unhappy in his new town after his mother's death, is led by a talking grey heron into a mysterious tower, where he enters a magical world shared by the living and the dead.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1ee9Qkc2mZAl1uSOt9DD4HWhKXuXXRLP2/view?usp=sharing",

  accent: "58, 152, 170",
  theme: {
    buttonColor: "#2e9aa8",
    buttonGlow: "rgba(58, 164, 180, 0.5)",
    lineColor: "#d4c07a",
    backHover: "#2e9aa8",
    castHover: "#d4c07a",
    cardHover: "#d4c07a",
    playHover: "#46b4c2",
    cautionColor: "#e4d49a",
    textColor: "#eef0e6",
    castRoleColor: "#98a898",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 18, 18, 0.95) 0%, rgba(8, 18, 18, 0.42) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(212, 192, 122, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1e4044 0%, #0a1414 100%)",
    castBackground: "linear-gradient(180deg, #0a1414 0%, #142a2a 100%)",
    reviewsBackground: "linear-gradient(180deg, #142a2a 0%, #1e4040 60%, #4a5430 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794923830/the-boy-and-the-heron-dd_npoi32.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924199/Hayao_Miyazaki_2023_ba23ul.jpg",

trailers: [
  {
    id: "t5khm-VjEu4",
    alt: "Official English Trailer",
    thumb: "https://img.youtube.com/vi/t5khm-VjEu4/hqdefault.jpg"
  }
],
  cast: [
    { name: "Luca Padovan",     role: "Mahito Maki (voice)",   img: lucapadovan },
    { name: "Robert Pattinson", role: "Grey Heron (voice)",    img: robertpattinson },
    { name: "Christian Bale",   role: "Shoichi Maki (voice)",  img: christianbale },
    { name: "Gemma Chan",       role: "Natsuko (voice)",       img: gemmachan },
    { name: "Florence Pugh",    role: "Himi (voice)",          img: florencepugh },
    { name: "Willem Dafoe",     role: "Parakeet Chief (voice)", img: willemdafoe },
    { name: "Dave Bautista",    role: "Pelican (voice)",       img: davebautista },
    { name: "Mark Hamill",      role: "Grand Uncle (voice)",   img: markhamill },
    { name: "Karen Fukuhara",   role: "Kiriko (voice)",        img: karenfukuhara }
  ]
},

princessmononoke: {
  title: "Princess Mononoke",
  director: "Hayao Miyazaki",
  genres: ["Animation", "Adventure", "Fantasy"],
  pills: ["1997", "2H 14M", "IMDb 8.3", "PG-13"],
  overview:
    "On a journey to find the cure for a Tatarigami's curse, Ashitaka finds himself in the middle of a war between the forest gods and Tatara, a mining colony. In this quest he also meets San, the Mononoke Hime.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17w3AFQIasKCQzF0DhuLOopWYmePuE32e/view?usp=sharing",

  accent: "76, 150, 120",
  theme: {
    buttonColor: "#b8322a",
    buttonGlow: "rgba(204, 56, 44, 0.52)",
    lineColor: "#7ab4a0",
    backHover: "#b8322a",
    castHover: "#7ab4a0",
    cardHover: "#7ab4a0",
    playHover: "#d8483a",
    cautionColor: "#a4d0c0",
    textColor: "#e8f0ec",
    castRoleColor: "#8ca69a",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 8, 8, 0.96) 0%, rgba(2, 8, 8, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(184, 50, 42, 0.2) 0%, transparent 55%), linear-gradient(160deg, #163a34 0%, #030a08 100%)",
    castBackground: "linear-gradient(180deg, #030a08 0%, #0e2420 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e2420 0%, #1a4038 60%, #4a1c1a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924343/wp8056990-mononoke-princess-wallpapers_pklzhg.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924255/436849232630039720_xxxwce.jpg",

trailers: [
  {
    id: "vf6c6n35wr4",
    alt: "Official English Trailer",
    thumb: "https://img.youtube.com/vi/vf6c6n35wr4/hqdefault.jpg"
  }
],

  cast: [
    { name: "Billy Crudup",        role: "Ashitaka (voice)",    img: billycrudup },
    { name: "Claire Danes",        role: "San (voice)",         img: clairedanes },
    { name: "Minnie Driver",       role: "Lady Eboshi (voice)", img: minniedriver },
    { name: "Gillian Anderson",    role: "Moro (voice)",        img: gilliananderson },
    { name: "Billy Bob Thornton",  role: "Jigo (voice)",        img: billybobthornton },
    { name: "Jada Pinkett Smith",  role: "Toki (voice)",        img: jadapinkettsmith },
    { name: "Keith David",         role: "Okkoto (voice)",      img: keithdavid }
  ]
},

childrenofthesea: {
  title: "Children of the Sea",
  director: "Ayumu Watanabe",
  genres: ["Animation", "Adventure", "Drama", "Fantasy"],
  pills: ["2019", "1H 51M", "IMDb 7.6", "PG"],
  overview:
    "Ruka, a young girl whose life is about to change, meets two mysterious boys raised in the sea, and together they are drawn into a cosmic mystery that connects the ocean, the stars and the origin of life.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/12eJV6H0S8NGSNxavqAHm1uY8ItXWJ9bb/view?usp=sharing",

  accent: "38, 150, 220",
  theme: {
    buttonColor: "#1e8ee0",
    buttonGlow: "rgba(40, 156, 232, 0.55)",
    lineColor: "#7ad0f0",
    backHover: "#1e8ee0",
    castHover: "#7ad0f0",
    cardHover: "#7ad0f0",
    playHover: "#40a8f0",
    cautionColor: "#a4e0f8",
    textColor: "#eaf4fa",
    castRoleColor: "#88a8c0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 10, 24, 0.94) 0%, rgba(2, 10, 24, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(122, 208, 240, 0.2) 0%, transparent 55%), linear-gradient(160deg, #0e3868 0%, #030a18 100%)",
    castBackground: "linear-gradient(180deg, #030a18 0%, #0a2040 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a2040 0%, #104a80 60%, #0c6a8a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924369/840062136723455374_s3minf.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924296/1126955506745111036_wdoshu.jpg",


trailers: [
  {
    id: "SOhRCIv-VOE",
    alt: "Official US Trailer - GKIDS",
    thumb: "https://img.youtube.com/vi/SOhRCIv-VOE/hqdefault.jpg"
  }
],
  cast: [
    { name: "Mana Ashida",     role: "Ruka Azumi (voice)", img: manaashida },
    { name: "Hiiro Ishibashi", role: "Umi (voice)",        img: hiiroishibashi },
    { name: "Seishu Uragami",  role: "Sora (voice)",       img: seishuuragami },
    { name: "Goro Inagaki",    role: "Masaaki (voice)",    img: goroinagaki },
    { name: "Yu Aoi",          role: "Kanako (voice)",     img: yuaoi }
  ]
},

weatheringwithyou: {
  title: "Weathering with You",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Fantasy", "Romance"],
  pills: ["2019", "1H 52M", "IMDb 7.5", "PG-13"],
  overview:
    "A high-school boy who has run away to Tokyo befriends a girl who appears to be able to manipulate the weather, and together they discover how far they will go to keep the sun shining.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1VrvDZfmFmv-NzKKMaUMhWLNze3N-A1w7/view?usp=sharing",

  accent: "60, 150, 240",
  theme: {
    buttonColor: "#2f8cf0",
    buttonGlow: "rgba(56, 152, 250, 0.55)",
    lineColor: "#f0a8c8",
    backHover: "#2f8cf0",
    castHover: "#f0a8c8",
    cardHover: "#f0a8c8",
    playHover: "#4aa0ff",
    cautionColor: "#f8c4a8",
    textColor: "#eef2fa",
    castRoleColor: "#9aa8c4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 10, 30, 0.94) 0%, rgba(4, 10, 30, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 168, 200, 0.22) 0%, transparent 55%), linear-gradient(160deg, #123a7a 0%, #040a1c 100%)",
    castBackground: "linear-gradient(180deg, #040a1c 0%, #0c2050 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2050 0%, #1a3a80 55%, #5a2a6a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924366/Weathering-With-You-Background-Images_wt8j6i.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924372/Weathering_with_you_poster_1_quohmp.jpg",


trailers: [
  {
    id: "9N1gmaD499k",
    alt: "Official Subtitled Teaser",
    thumb: "https://img.youtube.com/vi/9N1gmaD499k/hqdefault.jpg"
  },
  {
    id: "Q6iK6DjV_iE",
    alt: "Official Subtitled Trailer - GKIDS",
    thumb: "https://img.youtube.com/vi/Q6iK6DjV_iE/hqdefault.jpg"
  }
],
  cast: [
    { name: "Kotaro Daigo",   role: "Hodaka Morishima (voice)", img: kotarodaigo },
    { name: "Nana Mori",      role: "Hina Amano (voice)",       img: nanamori },
    { name: "Shun Oguri",     role: "Keisuke Suga (voice)",     img: shunoguri },
    { name: "Sakura Kiryu",   role: "Nagi Amano (voice)",       img: sakurakiryu },
    { name: "Tsubasa Honda",  role: "Natsumi (voice)",          img: tsubasahonda },
    { name: "Chieko Baisho",  role: "Tome (voice)",             img: chiekobaisho },
    { name: "Sei Hiraizumi",  role: "Yasui (voice)",            img: seihiraizumi }
  ]
},
thegardenofwords: {
  title: "The Garden of Words",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Romance"],
  pills: ["2013", "46M", "IMDb 7.5", "PG"],
  overview:
    "Takao, a 15-year-old aspiring shoemaker, skips school on rainy mornings to sketch designs in a Tokyo garden, where he meets Yukari, a mysterious older woman. As the rainy season passes, their unlikely bond grows deeper.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17_ta795u0KhXaaWoNMd42U4d1VEISbnT/view?usp=sharing",

  accent: "72, 170, 90",
  theme: {
    buttonColor: "#2e9e56",
    buttonGlow: "rgba(56, 180, 100, 0.52)",
    lineColor: "#b878d8",
    backHover: "#2e9e56",
    castHover: "#b878d8",
    cardHover: "#b878d8",
    playHover: "#46b872",
    cautionColor: "#d4a8e8",
    textColor: "#eaf4ec",
    castRoleColor: "#8eaa96",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 10, 6, 0.95) 0%, rgba(2, 10, 6, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(184, 120, 216, 0.2) 0%, transparent 55%), linear-gradient(160deg, #123c24 0%, #030a06 100%)",
    castBackground: "linear-gradient(180deg, #030a06 0%, #0c2616 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2616 0%, #164a2c 60%, #3c1e50 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794927535/1006710_1_glcok1.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924345/The_Garden_Of_Words_1_wcpe7q.jpg",


trailers: [
  {
    id: "udDIkl6z8X0",
    alt: "Official Trailer - CoMix Wave Films",
    thumb: "https://img.youtube.com/vi/udDIkl6z8X0/hqdefault.jpg"
  }
],

  cast: [
    { name: "Miyu Irino",     role: "Takao Akizuki (voice)",  img: miyuirino },
    { name: "Kana Hanazawa",  role: "Yukari Yukino (voice)",  img: kanahanazawa },
    { name: "Fumi Hirano",    role: "Takao's Mother (voice)", img: fumihirano }
  ]
},

awhiskeraway: {
  title: "A Whisker Away",
  director: "Junichi Sato, Tomotaka Shibayama",
  genres: ["Animation", "Drama", "Fantasy", "Romance"],
  pills: ["2020", "1H 44M", "IMDb 7.0", "PG"],
  overview:
    "A peculiar girl, who is in love with a boy in her class, gets a magic mask that lets her turn into a cat. As a cat, she can stay close to him, but the longer she wears the mask, the harder it becomes to return to being human.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1cvOdik3Y38rPP2HX3sfD2fxw-WtoK_LA/view?usp=sharing",

  accent: "240, 140, 120",
  theme: {
    buttonColor: "#e07c68",
    buttonGlow: "rgba(240, 140, 120, 0.52)",
    lineColor: "#9ab0e0",
    backHover: "#e07c68",
    castHover: "#9ab0e0",
    cardHover: "#9ab0e0",
    playHover: "#f09480",
    cautionColor: "#f8c4a8",
    textColor: "#f6eef0",
    castRoleColor: "#a898a8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(12, 8, 22, 0.94) 0%, rgba(12, 8, 22, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 140, 120, 0.22) 0%, transparent 55%), linear-gradient(160deg, #36305e 0%, #0a0818 100%)",
    castBackground: "linear-gradient(180deg, #0a0818 0%, #1c1838 100%)",
    reviewsBackground: "linear-gradient(180deg, #1c1838 0%, #3c2c58 55%, #6a3a40 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083776/1088270_1_a2nnfg.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083760/a_whisker_away_thjoqg.jpg",


trailers: [
  {
    id: "FTT6k4xFlLU",
    alt: "Official Trailer - A Whisker Away",
    thumb: "https://img.youtube.com/vi/FTT6k4xFlLU/hqdefault.jpg"
  }
],


  cast: [
    { name: "Mirai Shida",     role: "Miyo Sasaki / Muge (voice)", img: miraishida },
    { name: "Natsuki Hanae",   role: "Kento Hinode (voice)",       img: natsukihanae },
    { name: "Koichi Yamadera", role: "Mask Seller (voice)",        img: koichiyamadera }
  ]
},
yourname: {
  title: "Your Name",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Fantasy", "Romance"],
  pills: ["2016", "1H 46M", "IMDb 8.4", "PG"],
  overview:
    "Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart? A high school girl in a rural town and a boy in Tokyo mysteriously begin swapping bodies.",
  language: "Dual Audio (Japanese, english)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Dfi-tNn8P9N2jC1wgbP9q3i_sQ4BbjgB/view?usp=sharing",

  accent: "56, 150, 240",
  theme: {
    buttonColor: "#2a7ad8",
    buttonGlow: "rgba(56, 160, 248, 0.55)",
    lineColor: "#f0987a",
    backHover: "#2a7ad8",
    castHover: "#f0987a",
    cardHover: "#f0987a",
    playHover: "#c85ad8",
    cautionColor: "#f6b49a",
    textColor: "#e8ecfa",
    castRoleColor: "#98a0c8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 8, 28, 0.94) 0%, rgba(6, 8, 28, 0.38) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 152, 122, 0.24) 0%, transparent 55%), linear-gradient(160deg, #1a2468 0%, #05061c 100%)",
    castBackground: "linear-gradient(180deg, #05061c 0%, #0e1448 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e1448 0%, #2a1c62 60%, #6a2c58 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794760007/619644_gsyaou.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794759975/Your_Name_Movie_Poster___Chinese_Animated_Movie_2016_e6ynq0.jpg",


trailers: [
  {
    id: "xU47nhruN-Q",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/xU47nhruN-Q/hqdefault.jpg"
  },
  {
    id: "NooIc3dW4sY",
    alt: "English Dub Trailer",
    thumb: "https://img.youtube.com/vi/NooIc3dW4sY/hqdefault.jpg"
  }
],

  cast: [
    { name: "Ryunosuke Kamiki",  role: "Taki Tachibana (voice)",    img: ryunosukekamiki },
    { name: "Mone Kamishiraishi", role: "Mitsuha Miyamizu (voice)", img: monekamishiraishi },
    { name: "Ryo Narita",        role: "Katsuhiko Teshigawara (voice)", img: ryonarita },
    { name: "Aoi Yuki",          role: "Sayaka Natori (voice)",     img: aoiyuki },
    { name: "Nobunaga Shimazaki", role: "Tsukasa Fujii (voice)",    img: nobunagashimazaki },
    { name: "Masami Nagasawa",   role: "Miki Okudera (voice)",      img: masaminagasawa },
    { name: "Etsuko Ichihara",   role: "Hitoha Miyamizu (voice)",   img: etsukoichihara }
  ]
},

suzume: {
  title: "Suzume",
  director: "Makoto Shinkai",
  genres: ["Animation", "Adventure", "Drama", "Fantasy"],
  pills: ["2022", "2H 2M", "IMDb 7.6", "PG"],
  overview:
    "A 17-year-old girl named Suzume helps a mysterious young man close doors from the other side that are releasing disasters all over Japan.",
  language: "Dual Audio (English,japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1J3N_--8Sj01Ep2J4ruVQ_wQ_WvLgno24/view?usp=sharing",

  accent: "58, 160, 190",
  theme: {
    buttonColor: "#2a9cc0",
    buttonGlow: "rgba(56, 172, 204, 0.52)",
    lineColor: "#8ccf7a",
    backHover: "#2a9cc0",
    castHover: "#8ccf7a",
    cardHover: "#8ccf7a",
    playHover: "#40b4d8",
    cautionColor: "#f0b8c8",
    textColor: "#eef6f6",
    castRoleColor: "#8ea8a8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 16, 18, 0.94) 0%, rgba(4, 16, 18, 0.42) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 184, 200, 0.18) 0%, transparent 55%), linear-gradient(160deg, #124a58 0%, #040e12 100%)",
    castBackground: "linear-gradient(180deg, #040e12 0%, #0c2a32 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2a32 0%, #14505a 55%, #2a5a38 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110698/suzume-no-tojimari-5k-p5_ycfya4.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110686/Suzume_2022_-_Makoto_Shinkai_ki9a7u.jpg",


trailers: [
  {
    id: "IfKNOUUtyCA",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/IfKNOUUtyCA/hqdefault.jpg"
  },
  {
    id: "9UuwS0mTBNM",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/9UuwS0mTBNM/hqdefault.jpg"
  }
],

  cast: [
    { name: "Nanoka Hara",     role: "Suzume Iwato (voice)",   img: nanokahara },
    { name: "Hokuto Matsumura", role: "Souta Munakata (voice)", img: hokutomatsumura },
    { name: "Eri Fukatsu",     role: "Tamaki Iwato (voice)",   img: erifukatsu },
    { name: "Shota Sometani",  role: "Minoru Okabe (voice)",   img: shotasometani },
    { name: "Sairi Ito",       role: "Rumi Ninomiya (voice)",  img: sairiito },
    { name: "Kotone Hanase",   role: "Chika Amabe (voice)",    img: kotonehanase }
  ]
},

asilentvoice: {
  title: "A Silent Voice",
  director: "Naoko Yamada",
  genres: ["Animation", "Drama", "Romance", "Anime"],
  pills: ["2016", "2H 10M", "IMDb 8.1", "PG"],
  overview:
    "A young man is ostracized by his classmates after he bullies a deaf girl to the point where she moves away. Years later, he sets off on a path for redemption.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1AlDjOqSIZzlbtDz5bWRLpqBzG5-1c0S1/view?usp=sharing",

  accent: "70, 160, 210",
  theme: {
    buttonColor: "#2a9ad4",
    buttonGlow: "rgba(54, 170, 224, 0.52)",
    lineColor: "#f48aa0",
    backHover: "#2a9ad4",
    castHover: "#f48aa0",
    cardHover: "#f48aa0",
    playHover: "#42b0e8",
    cautionColor: "#f8b8c4",
    textColor: "#eef6fa",
    castRoleColor: "#8fa8b8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 16, 26, 0.94) 0%, rgba(4, 16, 26, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(244, 138, 160, 0.2) 0%, transparent 55%), linear-gradient(160deg, #124a68 0%, #040e16 100%)",
    castBackground: "linear-gradient(180deg, #040e16 0%, #0c2c40 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2c40 0%, #14506a 55%, #4a2a3c 100%)"
  },
  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175825/a-silent-voice-3840x2160-16216_ugiq0g.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175777/A_Silent_Voice_artr5s.jpg",


trailers: [
  {
    id: "TQK9By9qQiw",
    alt: "Official English Trailer",
    thumb: "https://img.youtube.com/vi/TQK9By9qQiw/hqdefault.jpg"
  },
  {
    id: "luP4sIz60mA",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/luP4sIz60mA/hqdefault.jpg"
  }
],

  cast: [
    { name: "Miyu Irino",         role: "Shoya Ishida (voice)",      img: miyuirino },
    { name: "Saori Hayami",       role: "Shoko Nishimiya (voice)",   img: saorihayami },
    { name: "Aoi Yuki",           role: "Naoka Ueno (voice)",        img: aoiyuki },
    { name: "Kensho Ono",         role: "Tomohiro Nagatsuka (voice)", img: kenshoono },
    { name: "Yui Ishikawa",       role: "Miki Kawai (voice)",        img: yuiishikawa },
    { name: "Megumi Han",         role: "Miyoko Sahara (voice)",     img: megumihan },
    { name: "Yuki Kaneko",        role: "Yuzuru Nishimiya (voice)",  img: yukikaneko },
    { name: "Toshiyuki Toyonaga", role: "Satoshi Mashiba (voice)",   img: toshiyukitoyonaga }
  ]
},

driftinghome: {
  title: "Drifting Home",
  director: "Hiroyasu Ishida",
  genres: ["Animation", "Adventure", "Fantasy"],
  pills: ["2022", "1H 59M", "IMDb 6.3", "PG"],
  overview:
    "Childhood friends Kosuke and Natsume, along with their classmates, explore a housing complex that is about to be demolished. When heavy rain falls, the whole complex suddenly drifts away into an endless ocean, and the children must survive and find a way home.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17Yi9M4KpwlufeFPecjpizgXr1pkOGKXO/view?usp=sharing",

  accent: "40, 150, 200",
  theme: {
    buttonColor: "#1f94c8",
    buttonGlow: "rgba(40, 160, 210, 0.5)",
    lineColor: "#8fdcf0",
    backHover: "#1f94c8",
    castHover: "#8fdcf0",
    cardHover: "#8fdcf0",
    playHover: "#3fb0e0",
    cautionColor: "#bfeaf6",
    textColor: "#eef9fd",
    castRoleColor: "#8db4c4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 18, 32, 0.97) 0%, rgba(4, 18, 32, 0.62) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(60, 190, 210, 0.2) 0%, transparent 55%), linear-gradient(160deg, #0c3a56 0%, #04121f 100%)",
    castBackground: "linear-gradient(180deg, #04121f 0%, #09263a 100%)",
    reviewsBackground: "linear-gradient(180deg, #09263a 0%, #0c3f5c 60%, #0f5266 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596633/wp11452509-drifting-home-wallpapers_b5h27m.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596632/Drifting_Home_Netflix_q8nnyp.jpg",
trailers: [
  { id: "BSE2KGU5png", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/BSE2KGU5png/hqdefault.jpg" },
  { id: "nZ3SUUtymJw", alt: "Official Teaser 2", thumb: "https://img.youtube.com/vi/nZ3SUUtymJw/hqdefault.jpg" },
  { id: "6uTVY5E7JYM", alt: "Official Teaser 3", thumb: "https://img.youtube.com/vi/6uTVY5E7JYM/hqdefault.jpg" }
],


  cast: [
    { name: "Mutsumi Tamura",  role: "Kosuke Kumagai (voice)",   img: mutsumitamura },
    { name: "Asami Seto",      role: "Natsume Tonai (voice)",    img: asamiseto },
    { name: "Ayumu Murase",    role: "Noppo (voice)",            img: ayumumurase },
    { name: "Daiki Yamashita", role: "Yuzuru Tachibana (voice)", img: daikiyamashita },
    { name: "Yumiko Kobayashi",role: "Taishi Koiwai (voice)",    img: yumikokobayashi },
    { name: "Inori Minase",    role: "Reina Hama (voice)",       img: inoriminase },
    { name: "Kana Hanazawa",   role: "Shuri Ando (voice)",       img: kanahanazawa }
  ]
},

lookback: {
  title: "Look Back",
  director: "Kiyotaka Oshiyama",
  genres: ["Animation", "Drama"],
  pills: ["2024", "58M", "IMDb —", "NR"],
  overview:
    "Fujino, a confident fourth-grader whose manga strip is the star of her school newspaper, is shaken when a shy classmate, Kyomoto, submits a far more skilled strip. What starts as jealousy grows into an unlikely partnership built on their shared love of drawing.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1qcxn6nLZgDUZTTmpHT3zRnfhULz7hEcK/view?usp=sharing",

  accent: "232, 148, 74",
  theme: {
    buttonColor: "#d9833f",
    buttonTextColor: "#111111",
    buttonGlow: "rgba(232, 148, 74, 0.45)",
    lineColor: "#f0c89a",
    backHover: "#d9638f",
    castHover: "#f0c89a",
    cardHover: "#f0c89a",
    playHover: "#ee9a52",
    cautionColor: "#f6dcc0",
    textColor: "#f6efe8",
    castRoleColor: "#b0a095",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(20, 15, 13, 0.97) 0%, rgba(20, 15, 13, 0.55) 40%, transparent 66%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(217, 99, 143, 0.16) 0%, transparent 55%), linear-gradient(160deg, #3a2a22 0%, #14100d 100%)",
    castBackground: "linear-gradient(180deg, #14100d 0%, #251c17 100%)",
    reviewsBackground: "linear-gradient(180deg, #251c17 0%, #3c2a20 60%, #4a2c26 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596637/1382259_m69xfx.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596644/zybN4eUlqhnNeblI1cqjs97JhvO_icybvf.jpg",

trailers: [
  { id: "gH6zVJVHEaM", alt: "Official Japanese Trailer", thumb: "https://img.youtube.com/vi/gH6zVJVHEaM/hqdefault.jpg" },
  { id: "jIY8hc7n-tQ", alt: "Official Trailer 1", thumb: "https://img.youtube.com/vi/jIY8hc7n-tQ/hqdefault.jpg" },
  { id: "X2aE3DtSO98", alt: "Official Trailer 2", thumb: "https://img.youtube.com/vi/X2aE3DtSO98/hqdefault.jpg" }
],

  cast: [
    { name: "Yuumi Kawai",      role: "Fujino (voice)",          img: yuumikawai },
    { name: "Mizuki Yoshida",   role: "Kyomoto (voice)",         img: mizukiyoshida },
    { name: "Yoichiro Saito",   role: "Homeroom Teacher (voice)", img: yoichirosaito }
  ]
},

kikisdeliveryservice: {
  title: "Kiki's Delivery Service",
  director: "Hayao Miyazaki",
  genres: ["Animation", "Fantasy", "Family"],
  pills: ["1989", "1H 43M", "IMDb 7.8", "G"],
  overview:
    "A young witch, on her mandatory year of independent life, finds it hard to fit into a new seaside town while she supports herself by running an air courier service with her talking black cat, Jiji.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1n2eHzLdUAEsHkXfrjexmDvPcXYXUB89d/view?usp=sharing",

  accent: "210, 58, 42",
  theme: {
    buttonColor: "#d23a2a",
    buttonGlow: "rgba(214, 62, 44, 0.5)",
    lineColor: "#e8b878",
    backHover: "#d23a2a",
    castHover: "#e8b878",
    cardHover: "#e8b878",
    playHover: "#e65240",
    cautionColor: "#f2d4a4",
    textColor: "#f8efe4",
    castRoleColor: "#b09a82",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(22, 12, 7, 0.97) 0%, rgba(22, 12, 7, 0.6) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(210, 58, 42, 0.2) 0%, transparent 55%), linear-gradient(160deg, #4a2812 0%, #160c06 100%)",
    castBackground: "linear-gradient(180deg, #160c06 0%, #2a170b 100%)",
    reviewsBackground: "linear-gradient(180deg, #2a170b 0%, #4a2812 60%, #5a2c18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/805913_qst3ui.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/Kiki_s_Delivery_Service_1989_leihwy.jpg",

trailers: [
  { id: "t6-fT0hjTvc", alt: "Official English Trailer", thumb: "https://img.youtube.com/vi/t6-fT0hjTvc/hqdefault.jpg" },
  { id: "4bG17OYs-GA", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/4bG17OYs-GA/hqdefault.jpg" },
  { id: "96xQH-wpqf8", alt: "Japanese Trailer", thumb: "https://img.youtube.com/vi/96xQH-wpqf8/hqdefault.jpg" }
],

  cast: [
    { name: "Minami Takayama", role: "Kiki / Ursula (voice)",   img: minamitakayama },
    { name: "Rei Sakuma",      role: "Jiji (voice)",            img: reisakuma },
    { name: "Kappei Yamaguchi",role: "Tombo (voice)",           img: kappeiyamaguchi },
    { name: "Keiko Toda",      role: "Osono (voice)",           img: keikotoda },
    { name: "Mieko Nobusawa",  role: "Kokiri (voice)",          img: miekonobusawa },
    { name: "Koichi Yamadera", role: "Fukuo (voice)",           img: koichiyamadera },
    { name: "Haruko Kato",     role: "Madame (voice)",          img: harukokato }
  ]
},

fivecentimeterspersecond: {
  title: "5 Centimeters per Second",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Romance"],
  pills: ["2007", "1H 3M", "IMDb 7.5", "NR"],
  overview:
    "A story told in three parts about Takaki Toono and Akari Shinohara, childhood friends who are separated by distance and time. As the years pass, their lives and feelings drift apart in ways neither of them can stop.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1w6CmaSrg7fWU3dKQbRBnJUS3nMdgHTQz/view?usp=sharing",

  accent: "214, 120, 180",
  theme: {
    buttonColor: "#c46aa8",
    buttonGlow: "rgba(204, 110, 172, 0.5)",
    lineColor: "#f0b4d8",
    backHover: "#c46aa8",
    castHover: "#f0b4d8",
    cardHover: "#f0b4d8",
    playHover: "#d884bc",
    cautionColor: "#f6cfe6",
    textColor: "#f6eefa",
    castRoleColor: "#a794b8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 10, 32, 0.97) 0%, rgba(10, 10, 32, 0.58) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(214, 120, 180, 0.2) 0%, transparent 55%), linear-gradient(160deg, #26204e 0%, #090920 100%)",
    castBackground: "linear-gradient(180deg, #090920 0%, #15133a 100%)",
    reviewsBackground: "linear-gradient(180deg, #15133a 0%, #2a2058 60%, #46245c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596626/804299_ijxbwp.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596626/5_Centimeters_Per_Second_ivnqv1.jpg",

// 5 Centimeters per Second
trailers: [
{ 
      id: "jHxfDWWmEyw",
    alt: "Official Japanese HD Trailer",
    thumb: "https://img.youtube.com/vi/aVprFtRrjzE/hqdefault.jpg"
},
    { id: "xTFGbhH7to0", alt: "Live Action Official Trailer", thumb: "https://img.youtube.com/vi/xTFGbhH7to0/hqdefault.jpg" }
],
  cast: [
    { name: "Kenji Mizuhashi", role: "Takaki Toono (voice)",     img: kenjimizuhashi },
    { name: "Yoshimi Kondo",   role: "Akari Shinohara (voice)",  img: yoshimikondo },
    { name: "Satomi Hanamura", role: "Kanae Sumida (voice)",     img: satomihanamura },
    { name: "Ayaka Onoue",     role: "Risa Mizuno (voice)",      img: ayakaonoue }
  ]
},

graveofthefireflies: {
  title: "Grave of the Fireflies",
  director: "Isao Takahata",
  genres: ["Animation", "Drama", "War"],
  pills: ["1988", "1H 29M", "IMDb 8.5", "NR"],
  overview:
    "Near the end of World War II, teenager Seita and his little sister Setsuko are left homeless after an air raid destroys their city. They struggle to survive on their own as food runs out and the world around them turns cold.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1ie2IYD0JZyDzqTZqtoeSxfGkVNEuMtSw/view?usp=drive_link",

  accent: "232, 184, 58",
  theme: {
    buttonColor: "#e8b83a",
    buttonTextColor: "#111111",
    buttonGlow: "rgba(232, 184, 58, 0.45)",
    lineColor: "#e8c870",
    backHover: "#c8452a",
    castHover: "#e8c870",
    cardHover: "#e8c870",
    playHover: "#f2c84e",
    cautionColor: "#f2dc9a",
    textColor: "#f6efe2",
    castRoleColor: "#a89878",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 5, 3, 0.96) 0%, rgba(8, 5, 3, 0.5) 38%, transparent 64%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 184, 58, 0.15) 0%, transparent 55%), linear-gradient(160deg, #2c1c0c 0%, #070403 100%)",
    castBackground: "linear-gradient(180deg, #070403 0%, #150d06 100%)",
    reviewsBackground: "linear-gradient(180deg, #150d06 0%, #2c1c0c 60%, #3c1e12 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596626/500369_vjx4in.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596624/Grave_of_the_firevlies_gwjv49.jpg",

trailers: [
  { id: "lhlh7JVcTt8", alt: "Official Netflix Trailer", thumb: "https://img.youtube.com/vi/lhlh7JVcTt8/hqdefault.jpg" },
  { id: "4vPeTSRd580", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/4vPeTSRd580/hqdefault.jpg" },
 
],

  cast: [
    { name: "Tsutomu Tatsumi",   role: "Seita (voice)",      img: tsutomutatsumi },
    { name: "Ayano Shiraishi",   role: "Setsuko (voice)",    img: ayanoshiraishi },
    { name: "Yoshiko Shinohara", role: "Mother (voice)",     img: yoshikoshinohara },
    { name: "Akemi Yamaguchi",   role: "Aunt (voice)",       img: akemiyamaguchi }
  ]
},

tunneltosummer: {
  title: "The Tunnel to Summer, the Exit of Goodbyes",
  director: "Tomohisa Taguchi",
  genres: ["Animation", "Fantasy", "Romance"],
  pills: ["2022", "1H 25M", "IMDb 7.1", "TV-14"],
  overview:
    "Kaoru Tono hears a rumor about the Urashima Tunnel, which can grant any wish, but at a price: whoever goes inside loses years of their life. When he enters it to bring back his lost sister, he meets Anzu, a classmate with a wish of her own.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1HTyu6UQhQUZmw8TqSkdny78e-fITIVWn/view?usp=sharing",

  accent: "58, 154, 217",
  theme: {
    buttonColor: "#3a9ad9",
    buttonGlow: "rgba(58, 160, 224, 0.5)",
    lineColor: "#a4d8f4",
    backHover: "#f0b82a",
    castHover: "#a4d8f4",
    cardHover: "#a4d8f4",
    playHover: "#5cb2ea",
    cautionColor: "#c8e8f8",
    textColor: "#eef7fd",
    castRoleColor: "#8ca8bc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(5, 14, 28, 0.97) 0%, rgba(5, 14, 28, 0.6) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 184, 42, 0.14) 0%, transparent 55%), linear-gradient(160deg, #123a60 0%, #050e1c 100%)",
    castBackground: "linear-gradient(180deg, #050e1c 0%, #0b2240 100%)",
    reviewsBackground: "linear-gradient(180deg, #0b2240 0%, #123a60 60%, #1a4a6a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/wp13392419-the-tunnel-to-summer-the-exit-of-goodbyes-wallpapers_bp9xt5.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596624/Anime_The_tunnel_to_summer_the_exit_of_goodbyes_z335tk.jpg",

// The Tunnel to Summer, the Exit of Goodbyes
trailers: [
    { id: "29KybHTiCqc", alt: "Official Japanese Trailer", thumb: "https://img.youtube.com/vi/29KybHTiCqc/hqdefault.jpg" },
    {     id: "9t-9SZ7wgQo", alt: "Official English Dub Trailer | HIDIVE", thumb: "https://img.youtube.com/vi/gBa7pP9mgGI/hqdefault.jpg" }
],
  cast: [
    { name: "Oji Suzuka",       role: "Kaoru Tono (voice)",         img: ojisuzuka },
    { name: "Marie Iitoyo",     role: "Anzu Hanashiro (voice)",     img: marieiitoyo },
    { name: "Tasuku Hatanaka",  role: "Shohei Kaga (voice)",        img: tasukuhatanaka },
    { name: "Arisa Komiya",     role: "Koharu Kawasaki (voice)",    img: arisakomiya },
    { name: "Haruka Terui",     role: "Ms. Hamamoto (voice)",       img: harukaterui },
    { name: "Rikiya Koyama",    role: "Kaoru's Father (voice)",     img: rikiyakoyama },
    { name: "Seiran Kobayashi", role: "Karen Tono (voice)",         img: seirankobayashi }
  ]
},

girlwholeaptthroughtime: {
  title: "The Girl Who Leapt Through Time",
  director: "Mamoru Hosoda",
  genres: ["Animation", "Sci-Fi", "Romance"],
  pills: ["2006", "1H 38M", "IMDb 7.8", "NR"],
  overview:
    "High-school student Makoto Konno discovers that she can leap backwards through time. She uses her new power for small, everyday fixes, but soon learns that every change has a consequence for the people around her.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1HTyu6UQhQUZmw8TqSkdny78e-fITIVWn/view?usp=sharing",

  accent: "58, 111, 224",
  theme: {
    buttonColor: "#3a6fe0",
    buttonGlow: "rgba(60, 116, 232, 0.5)",
    lineColor: "#a8c8f8",
    backHover: "#d84a3a",
    castHover: "#a8c8f8",
    cardHover: "#a8c8f8",
    playHover: "#5a8cf0",
    cautionColor: "#cde0fa",
    textColor: "#eff5fd",
    castRoleColor: "#8a9cbc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 10, 36, 0.97) 0%, rgba(4, 10, 36, 0.66) 46%, transparent 74%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 74, 58, 0.14) 0%, transparent 55%), linear-gradient(160deg, #142a72 0%, #040a24 100%)",
    castBackground: "linear-gradient(180deg, #040a24 0%, #0a1850 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1850 0%, #142a72 60%, #1c3a8a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/wp6303196-the-girl-who-leapt-through-time-wallpapers_wm3jpo.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/The_Girl_Who_Leapt_Through_Time_2006_evjaql.jpg",

// The Girl Who Leapt Through Time
trailers: [
    { id: "ge-CeHgimHU", alt: "Official Japanese Theatrical Trailer | KADOKAWAanime", thumb: "https://img.youtube.com/vi/ge-CeHgimHU/hqdefault.jpg" },
    { id: "ny6t6tLLhtI", alt: "Official Trailer | GKIDS", thumb: "https://img.youtube.com/vi/ny6t6tLLhtI/hqdefault.jpg" }
],

  cast: [
    { name: "Riisa Naka",        role: "Makoto Konno (voice)",     img: riisanaka },
    { name: "Takuya Ishida",     role: "Chiaki Mamiya (voice)",    img: takuyaishida },
    { name: "Mitsutaka Itakura", role: "Kosuke Tsuda (voice)",     img: mitsutakaitakura },
    { name: "Ayami Kakiya",      role: "Kaho Fujitani (voice)",    img: ayamikakiya },
    { name: "Sachie Hara",       role: "Aunt Witch (voice)",       img: sachiehara }
  ]
},
wishdragon: {
  title: "Wish Dragon",
  director: "Chris Appelhans",
  genres: ["Animation", "Adventure", "Comedy"],
  pills: ["2021", "1H 39M", "IMDb 7.2", "PG"],
  overview:
    "Determined teen Din longs to reconnect with his childhood best friend, Li Na. When he meets Long, a cynical but all-powerful wish-granting dragon, he gets three wishes, and learns that real happiness isn't found in wealth.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1TDh5S9OMebkxu7bra8TE-dklrXiYKvZ-/view?usp=sharing",

  accent: "232, 48, 128",
  theme: {
    buttonColor: "#e2307f",
    buttonGlow: "rgba(236, 56, 140, 0.5)",
    lineColor: "#c8a4f0",
    backHover: "#e2307f",
    castHover: "#c8a4f0",
    cardHover: "#c8a4f0",
    playHover: "#f0509a",
    cautionColor: "#e2cdf8",
    textColor: "#f8f0fa",
    castRoleColor: "#a894c0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(20, 10, 36, 0.97) 0%, rgba(20, 10, 36, 0.62) 44%, transparent 72%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(226, 48, 127, 0.2) 0%, transparent 55%), linear-gradient(160deg, #3a1c58 0%, #140a24 100%)",
    castBackground: "linear-gradient(180deg, #140a24 0%, #261240 100%)",
    reviewsBackground: "linear-gradient(180deg, #261240 0%, #3c1c5c 60%, #521a58 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684683/wp9347565-wish-dragon-netflix-wallpapers_eklrkk.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684686/Wish_Dragon_2023___pee3js.jpg",

trailers: [
    { id: "uWIRyU5fuzU", alt: "Official Trailer | Netflix", thumb: "https://img.youtube.com/vi/uWIRyU5fuzU/hqdefault.jpg" },
    { id: "FfubD6zbSsk", alt: "Official Trailer | Sony Pictures Animation", thumb: "https://img.youtube.com/vi/FfubD6zbSsk/hqdefault.jpg" }
],

  cast: [
    { name: "Jimmy Wong",           role: "Din (voice)",          img: jimmywong },
    { name: "John Cho",             role: "Long (voice)",         img: johncho },
    { name: "Constance Wu",         role: "Mrs. Song (voice)",    img: constancewu },
    { name: "Natasha Liu Bordizzo", role: "Li Na (voice)",        img: natashaliubordizzo },
    { name: "Jimmy O. Yang",        role: "Short Goon (voice)",   img: jimmyoyang },
    { name: "Aaron Yoo",            role: "Pockets (voice)",      img: aaronyoo },
    { name: "Will Yun Lee",         role: "Mr. Wong (voice)",     img: willyunlee },
    { name: "Ronny Chieng",         role: "Pipa God (voice)",     img: ronnychieng }
  ]
},

joseethetigerandthefish: {
  title: "Josee, the Tiger and the Fish",
  director: "Kotaro Tamura",
  genres: ["Animation", "Drama", "Romance"],
  pills: ["2020", "1H 38M", "IMDb —", "PG"],
  overview:
    "With dreams of diving abroad, college student Tsuneo takes a job assisting Josee, an artist whose imagination takes her far beyond her wheelchair. Together they push each other toward places they never thought possible.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1dUastwG6NHa9SRX2bSITXQbz6z_xJ0uD/view?usp=sharing",

  accent: "47, 165, 154",
  theme: {
    buttonColor: "#2fa59a",
    buttonGlow: "rgba(50, 176, 164, 0.5)",
    lineColor: "#f0d060",
    backHover: "#f0c030",
    castHover: "#f0d060",
    cardHover: "#f0d060",
    playHover: "#46bcb0",
    cautionColor: "#f6e49a",
    textColor: "#f0f8f6",
    castRoleColor: "#8fb0aa",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 22, 22, 0.97) 0%, rgba(6, 22, 22, 0.62) 44%, transparent 72%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 192, 48, 0.14) 0%, transparent 55%), linear-gradient(160deg, #124a46 0%, #061616 100%)",
    castBackground: "linear-gradient(180deg, #061616 0%, #0c2c2a 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2c2a 0%, #124a46 60%, #3a4a1a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684720/1210457_jriyu2.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684725/Watch_Josee_the_Tiger_and_the_Fish_Full_Movie_HD_facts_Online_btfcyc.jpg",

trailers: [
  { id: "laGNYidHk9g", alt: "Japanese 30-Second Trailer", thumb: "https://img.youtube.com/vi/laGNYidHk9g/hqdefault.jpg" },
{ id: "sw07I2OH4Ho", alt: "Official Japanese Full Trailer", thumb: "https://img.youtube.com/vi/sw07I2OH4Ho/hqdefault.jpg" }
],
  cast: [
    { name: "Kaya Kiyohara",     role: "Josee / Kumiko Yamamura (voice)", img: kayakiyohara },
    { name: "Taishi Nakagawa",   role: "Tsuneo Suzukawa (voice)",         img: taishinakagawa },
    { name: "Yume Miyamoto",     role: "Mai Ninomiya (voice)",            img: yumemiyamoto },
    { name: "Kazuyuki Okitsu",   role: "Hayato Matsuura (voice)",         img: kazuyukiokitsu },
    { name: "Lynn",              role: "Kana Kishimoto (voice)",          img: lynn },
    { name: "Chiemi Matsutera",  role: "Chizu Yamamura (voice)",          img: chiemimatsutera },
    { name: "Shintaro Moriyama", role: "Nishida (voice)",                 img: shintaromoriyama }
  ]
},

forestoffirefliess: {
  title: "Into the Forest of Fireflies' Light",
  director: "Takahiro Omori",
  genres: ["Animation", "Fantasy", "Romance"],
  pills: ["2011", "45M", "IMDb 7.8", "G"],
  overview:
    "While visiting her grandfather, six-year-old Hotaru gets lost in a mountain forest said to be home to spirits. There she meets Gin, a strange masked boy who is neither human nor spirit, and a rule that they can never touch.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1FzzHbS2A-5RdxEa26vN6LqMnquIQsFDI/view?usp=sharing",

  accent: "200, 220, 80",
  theme: {
    buttonColor: "#c8dc50",
    buttonTextColor: "#111111",
    buttonGlow: "rgba(200, 220, 80, 0.45)",
    lineColor: "#b8d070",
    backHover: "#d9553a",
    castHover: "#b8d070",
    cardHover: "#b8d070",
    playHover: "#dcec6c",
    cautionColor: "#dce8a0",
    textColor: "#eef3e4",
    castRoleColor: "#8c9a78",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 7, 20, 0.96) 0%, rgba(4, 7, 20, 0.5) 40%, transparent 66%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(200, 220, 80, 0.14) 0%, transparent 55%), linear-gradient(160deg, #14264a 0%, #04071a 100%)",
    castBackground: "linear-gradient(180deg, #04071a 0%, #0a1330 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1330 0%, #14264a 60%, #1c3a3a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684689/wp2390526-hotarubi-no-mori-e-wallpapers_wtudno.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684692/858991328923017899_qhnplv.jpg",

// The Forest of Fireflies' Light
trailers: [
    { id: "zOc3pbvFAww", alt: "Hotarubi no Mori e Trailer", thumb: "https://img.youtube.com/vi/zOc3pbvFAww/hqdefault.jpg" },
    { id: "uVPZwPJ80RQ", alt: "Japanese Movie Trailer", thumb: "https://img.youtube.com/vi/uVPZwPJ80RQ/hqdefault.jpg" }
],
  cast: [
    { name: "Ayane Sakura",      role: "Hotaru Takegawa (voice)",     img: ayanesakura },
    { name: "Koki Uchiyama",     role: "Gin (voice)",                 img: kokiuchiyama },
    { name: "Izumi Sawada",      role: "Hotaru's Mother (voice)",     img: izumisawada },
    { name: "Shinpachi Tsuji",   role: "Hotaru's Grandfather (voice)", img: shinpachitsuji },
    { name: "Hayato Taya",       role: "Ryouta (voice)",              img: hayatotaya },
    { name: "Kanehira Yamamoto", role: "Shadow (voice)",              img: kanehirayamamoto }
  ]
},


myneighbortotoro: {
  title: "My Neighbor Totoro",
  director: "Hayao Miyazaki",
  genres: ["Animation", "Fantasy", "Family", "Anime"],
  pills: ["1988", "1H 26M", "IMDb 8.1", "G"],
  overview:
    "Two sisters, Satsuki and Mei, move to the countryside with their father to be closer to their ill mother. There they meet gentle forest spirits, including the huge and friendly Totoro, and find magic in the everyday.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "",

  accent: "92, 170, 78",
  theme: {
    buttonColor: "#4f9a3f",
    buttonGlow: "rgba(92, 170, 78, 0.5)",
    lineColor: "#f0d66a",
    backHover: "#4f9a3f",
    castHover: "#f0d66a",
    cardHover: "#f0d66a",
    playHover: "#6dbb58",
    cautionColor: "#f4e39a",
    textColor: "#eef6e8",
    castRoleColor: "#9db596",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 22, 20, 0.97) 0%, rgba(6, 22, 20, 0.58) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(92, 170, 78, 0.22) 0%, transparent 55%), linear-gradient(160deg, #123a34 0%, #061614 100%)",
    castBackground: "linear-gradient(180deg, #061614 0%, #0c2a25 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2a25 0%, #163f33 60%, #24502f 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684663/wp3353929-my-neighbor-totoro-hd-wallpapers_fkscbu.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684672/my_neighbor_totoro_1_q3npjg.jpg",

 // My Neighbor Totoro
trailers: [
    { id: "92a7Hj0ijLs", alt: "Original Movie Trailer", thumb: "https://img.youtube.com/vi/92a7Hj0ijLs/hqdefault.jpg" },
    { id: "HaLISMAGdOE", alt: "Official English Trailer", thumb: "https://img.youtube.com/vi/HaLISMAGdOE/hqdefault.jpg" }

],
  cast: [
    { name: "Noriko Hidaka",     role: "Satsuki Kusakabe (voice)", img: norikohidaka },
    { name: "Chika Sakamoto",    role: "Mei Kusakabe (voice)",     img: chikasakamoto },
    { name: "Hitoshi Takagi",    role: "Totoro (voice)",           img: hitoshitakagi },
    { name: "Shigesato Itoi",    role: "Tatsuo Kusakabe (voice)",  img: shigesatoitoi },
    { name: "Sumi Shimamoto",    role: "Yasuko Kusakabe (voice)",  img: sumishimamoto },
    { name: "Toshiyuki Amagasa", role: "Kanta Ogaki (voice)",      img: toshiyukiamagasa },
    { name: "Tanie Kitabayashi", role: "Granny (voice)",           img: tanniekitabayashi }
  ]
},

jujutsukaisen0: {
  title: "Jujutsu Kaisen 0",
  director: "Sunghoo Park",
  genres: ["Animation", "Action", "Fantasy", "Anime"],
  pills: ["2021", "1H 45M", "IMDb 7.6", "R"],
  overview:
    "Yuta Okkotsu is haunted by the cursed spirit of his childhood friend Rika. He enrolls at Tokyo Jujutsu High under Satoru Gojo, where he learns to control his power, and soon faces the sorcerer Suguru Geto and his army of curses.",
  language: "Dual Audio (English, Japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "",

  accent: "240, 150, 40",
  theme: {
    buttonColor: "#f09628",
    buttonTextColor: "#111111",
    buttonGlow: "rgba(240, 150, 40, 0.5)",
    lineColor: "#4aa8ff",
    backHover: "#f09628",
    castHover: "#4aa8ff",
    cardHover: "#4aa8ff",
    playHover: "#f5a846",
    cautionColor: "#ff8a6a",
    textColor: "#eef2fb",
    castRoleColor: "#8f9bb8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 8, 26, 0.97) 0%, rgba(4, 8, 26, 0.58) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 150, 40, 0.2) 0%, transparent 55%), linear-gradient(160deg, #10224f 0%, #040a1a 100%)",
    castBackground: "linear-gradient(180deg, #040a1a 0%, #0a1634 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1634 0%, #1a1c4a 60%, #3a1a3e 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684759/Autumn_Leaves_Anime_Portrait_f1ejff_gbeu0p.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797684728/Jujutsu_Kaisen_0_sl6n5l.jpg",

// Jujutsu Kaisen: Hidden Inventory / Premature Death
trailers: [
    { id: "X1ZWOFHHfW4", alt: "Official Trailer | TOHO Animation", thumb: "https://img.youtube.com/vi/X1ZWOFHHfW4/hqdefault.jpg" },
    { id: "V6tZVo6JoPA", alt: "Official Movie Trailer", thumb: "https://img.youtube.com/vi/V6tZVo6JoPA/hqdefault.jpg" }
],

  cast: [
    { name: "Megumi Ogata",     role: "Yuta Okkotsu (voice)",   img: megumiogata },
    { name: "Kana Hanazawa",    role: "Rika Orimoto (voice)",   img: kanahanazawa },
    { name: "Yuichi Nakamura",  role: "Satoru Gojo (voice)",    img: yuichinakamura },
    { name: "Takahiro Sakurai", role: "Suguru Geto (voice)",    img: takahirosakurai },
    { name: "Mikako Komatsu",   role: "Maki Zenin (voice)",     img: mikakokomatsu },
    { name: "Koki Uchiyama",    role: "Toge Inumaki (voice)",   img: kokiuchiyama },
    { name: "Tomokazu Sugita",  role: "Panda (voice)",          img: tomokazusugita }
  ]
},
};

})();
