import translations from "./translations.json";

export type LangCode = "en" | "zu" | "xh" | "af" | "nso" | "tn" | "st" | "ts" | "ss" | "ve" | "nr" | "sasl";

export const LANGUAGES: { code: LangCode; name: string; speech: string }[] = [
  { code: "en", name: "English", speech: "en-ZA" },
  { code: "zu", name: "isiZulu", speech: "zu-ZA" },
  { code: "xh", name: "isiXhosa", speech: "xh-ZA" },
  { code: "af", name: "Afrikaans", speech: "af-ZA" },
  { code: "nso", name: "Sepedi", speech: "nso-ZA" },
  { code: "tn", name: "Setswana", speech: "tn-ZA" },
  { code: "st", name: "Sesotho", speech: "st-ZA" },
  { code: "ts", name: "Xitsonga", speech: "ts-ZA" },
  { code: "ss", name: "siSwati", speech: "ss-ZA" },
  { code: "ve", name: "Tshivenda", speech: "ve-ZA" },
  { code: "nr", name: "isiNdebele", speech: "nr-ZA" },
  { code: "sasl", name: "South African Sign Language", speech: "" },
];

type Strings = {
  welcome: string; intro: string; about: string; retail: string; fastfood: string;
  chat: string; placeholder: string; send: string; voice: string; tapToTalk: string;
  listening: string; location: string; findMe: string; back: string; language: string;
};

const BASE_STRINGS: Record<Exclude<LangCode, "sasl">, Strings> = {
  en: { welcome: "Welcome to Pascals Tech AI Assistant", intro: "Your AI customer-service assistant for South African shops and fast food restaurants. Ask about products, prices, specials, menus and the nearest store — by text or voice, in your language.", about: "About", retail: "Retail", fastfood: "Fast Food Restaurant", chat: "Chat board", placeholder: "Type your question…", send: "Send", voice: "Voice assistant", tapToTalk: "Tap to talk", listening: "Listening…", location: "My location", findMe: "Find stores near me", back: "Back", language: "Language" },
  zu: { welcome: "Siyakwamukela ePascals Tech AI Assistant", intro: "Umsizi wakho we-AI wamakhasimende ezitolo nezindawo zokudla okusheshayo eNingizimu Afrika. Buza ngemikhiqizo, amanani, okukhethekile, amamenyu nesitolo esiseduze — ngokubhala noma ngezwi, ngolimi lwakho.", about: "Mayelana", retail: "Ukuthengisa", fastfood: "Indawo Yokudla Okusheshayo", chat: "Ibhodi lengxoxo", placeholder: "Bhala umbuzo wakho…", send: "Thumela", voice: "Umsizi wezwi", tapToTalk: "Thinta ukhulume", listening: "Iyalalela…", location: "Indawo yami", findMe: "Thola izitolo eziseduze", back: "Emuva", language: "Ulimi" },
  xh: { welcome: "Wamkelekile kwiPascals Tech AI Assistant", intro: "Umncedisi wakho we-AI wabathengi beevenkile neendawo zokutya okukhawulezayo eMzantsi Afrika. Buza ngeemveliso, amaxabiso, izaphulelo, iimenyu nevenkile ekufutshane — ngokubhala okanye ngelizwi, ngolwimi lwakho.", about: "Malunga", retail: "Iivenkile", fastfood: "Indawo Yokutya Okukhawulezayo", chat: "Ibhodi yencoko", placeholder: "Bhala umbuzo wakho…", send: "Thumela", voice: "Umncedisi welizwi", tapToTalk: "Cofa uthethe", listening: "Iyamamela…", location: "Indawo yam", findMe: "Fumana iivenkile ezikufutshane", back: "Emva", language: "Ulwimi" },
  af: { welcome: "Welkom by Pascals Tech AI Assistant", intro: "Jou KI-kliëntediensassistent vir Suid-Afrikaanse winkels en kitskosrestaurante. Vra oor produkte, pryse, spesiales, spyskaarte en die naaste winkel — per teks of stem, in jou taal.", about: "Oor ons", retail: "Kleinhandel", fastfood: "Kitskosrestaurant", chat: "Kletsbord", placeholder: "Tik jou vraag…", send: "Stuur", voice: "Stemassistent", tapToTalk: "Tik om te praat", listening: "Luister…", location: "My ligging", findMe: "Vind winkels naby my", back: "Terug", language: "Taal" },
  nso: { welcome: "O amogetšwe go Pascals Tech AI Assistant", intro: "Mothuši wa gago wa AI wa bareki ba mabenkele le mafelo a dijo tša ka pela ka Afrika Borwa. Botšiša ka ditšweletšwa, ditheko, dikhutšo, dimenyu le lebenkele la kgauswi — ka go ngwala goba ka lentšu, ka leleme la gago.", about: "Ka ga rena", retail: "Mabenkele", fastfood: "Lefelo la Dijo tša ka Pela", chat: "Boto ya poledišano", placeholder: "Ngwala potšišo ya gago…", send: "Romela", voice: "Mothuši wa lentšu", tapToTalk: "Kgotla o bolele", listening: "E a theetša…", location: "Lefelo la ka", findMe: "Hwetša mabenkele a kgauswi", back: "Morago", language: "Leleme" },
  tn: { welcome: "O amogelesegile kwa Pascals Tech AI Assistant", intro: "Mothusi wa gago wa AI wa badirisi ba mabenkele le mafelo a dijo tsa ka bonako mo Aforika Borwa. Botsa ka dithoto, ditlhwatlhwa, dikgwebo tse di kgethegileng, dimenyu le lebenkele le le gaufi — ka go kwala kgotsa ka lentswe, ka puo ya gago.", about: "Ka ga rona", retail: "Mabenkele", fastfood: "Lefelo la Dijo tsa ka Bonako", chat: "Boto ya puisano", placeholder: "Kwala potso ya gago…", send: "Romela", voice: "Mothusi wa lentswe", tapToTalk: "Tobetsa o bue", listening: "E a reetsa…", location: "Lefelo la me", findMe: "Bona mabenkele a a gaufi", back: "Morago", language: "Puo" },
  st: { welcome: "O amohelehile ho Pascals Tech AI Assistant", intro: "Mothusi wa hao wa AI wa bareki ba mabenkele le dibaka tsa dijo tse potlakileng Afrika Borwa. Botsa ka dihlahiswa, ditheko, dikhethehileng, dimenyu le lebenkele le haufi — ka ho ngola kapa ka lentswe, ka puo ya hao.", about: "Ka rona", retail: "Mabenkele", fastfood: "Sebaka sa Dijo tse Potlakileng", chat: "Boto ya moqoqo", placeholder: "Ngola potso ya hao…", send: "Romela", voice: "Mothusi wa lentswe", tapToTalk: "Tobetsa o bue", listening: "E a mamela…", location: "Sebaka sa ka", findMe: "Fumana mabenkele a haufi", back: "Morao", language: "Puo" },
  ts: { welcome: "U amukeriwile eka Pascals Tech AI Assistant", intro: "Mupfuni wa wena wa AI wa vaxavi va swivengelo ni tindhawu ta swakudya swa xihatla eAfrika-Dzonga. Vutisa hi swilo, minxavo, swiphemu swo hlawuleka, timenyu ni xivengelo xa kusuhi — hi ku tsala kumbe hi rito, hi ririmi ra wena.", about: "Hi ta hina", retail: "Swivengelo", fastfood: "Ndhawu ya Swakudya swa Xihatla", chat: "Bodo ra mbulavulo", placeholder: "Tsala xivutiso xa wena…", send: "Rhumela", voice: "Mupfuni wa rito", tapToTalk: "Thinta u vulavula", listening: "Yi yingisela…", location: "Ndhawu ya mina", findMe: "Kuma swivengelo swa kusuhi", back: "Endzhaku", language: "Ririmi" },
  ss: { welcome: "Wemukelekile ePascals Tech AI Assistant", intro: "Umsiti wakho we-AI wemakhasimende etitolo netindzawo tekudla lokusheshako eNingizimu Afrika. Buta ngemikhicito, emanani, lokukhetsekile, emamenyu nesitolo lesiseduze — ngekubhala noma ngelivi, ngelulwimi lwakho.", about: "Mayelana natsi", retail: "Titolo", fastfood: "Indzawo Yekudla Lokusheshako", chat: "Libhodi lenkhulumo", placeholder: "Bhala umbuto wakho…", send: "Tfumela", voice: "Umsiti welivi", tapToTalk: "Tsintsa ukhulume", listening: "Iyalalela…", location: "Indzawo yami", findMe: "Tfola titolo leteduze", back: "Emuva", language: "Lulwimi" },
  ve: { welcome: "Ni a ṱanganedzwa kha Pascals Tech AI Assistant", intro: "Mufarisi waṋu wa AI wa vharengi vha mavhengele na fhethu ha zwiḽiwa zwa u ṱavhanya Afurika Tshipembe. Vhudzisani nga zwibveledzwa, mitengo, zwo khetheaho, mimenyu na vhengele ḽi re tsini — nga u ṅwala kana nga ipfi, nga luambo lwaṋu.", about: "Nga ha riṋe", retail: "Mavhengele", fastfood: "Fhethu ha Zwiḽiwa zwa u Ṱavhanya", chat: "Bodo ya nyambedzano", placeholder: "Ṅwalani mbudziso yaṋu…", send: "Rumelani", voice: "Mufarisi wa ipfi", tapToTalk: "Kwamani ni ambe", listening: "I khou thetshelesa…", location: "Fhethu hanga", findMe: "Wanani mavhengele a re tsini", back: "Murahu", language: "Luambo" },
  nr: { welcome: "Wamukelekile ePascals Tech AI Assistant", intro: "Umsizi wakho we-AI weenkhasimende zeentolo neendawo zokudla okurhabako eSewula Afrika. Buza ngemikhiqizo, amanani, okukhethekileko, amamenyu nesitolo esiseduze — ngokutlola namkha ngelizwi, ngelimi lakho.", about: "Ngathi", retail: "Iintolo", fastfood: "Indawo Yokudla Okurhabako", chat: "Ibhodi lekulumiswano", placeholder: "Tlola umbuzo wakho…", send: "Thumela", voice: "Umsizi welizwi", tapToTalk: "Thinta ukhulume", listening: "Iyalalela…", location: "Indawo yami", findMe: "Funa iintolo eziseduze", back: "Emuva", language: "Ilimi" },
};

export function translate(lang: LangCode, text: string): string {
  const dictionary: Record<string, string> = lang === "sasl" ? translations.en : translations[lang];
  return dictionary[text] ?? text;
}

export const STRINGS = Object.fromEntries(LANGUAGES.map(({ code }) => {
  const base = BASE_STRINGS[code === "sasl" ? "en" : code];
  return [code, { ...base, language: translate(code, "Languages") }];
})) as Record<LangCode, Strings>;
