export type CountryPhotoPreset={name:string;w:number;h:number;u:'mm'|'in';note?:string};
export const countryCodes=`
AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CR CI HR CU CY CZ DK DJ DM DO CD EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW
`.trim().split(/\\s+/);
const displayNames=new Intl.DisplayNames(['en'],{type:'region'});
export const countryOptions=countryCodes.map(code=>({code,name:displayNames.of(code)||code})).sort((a,b)=>a.name.localeCompare(b.name));
const p=(name:string,w:number,h:number,note?:string):CountryPhotoPreset=>({name,w,h,u:'mm',note});
export const countryPhotoPresets:Record<string,CountryPhotoPreset[]>={
 IN:[p('Passport / standard print photo',35,45,'Common print size; confirm the exact application route.'),p('PAN card photo',25,35,'Common PAN application photo dimensions.'),p('Indian mission / 2 × 2 inch',51,51,'Some Indian missions require a square 2 × 2 inch photo.'),p('Square photo',51,51),p('Visa photo · 35 × 45 mm',35,45)],
 US:[{name:'US passport / visa · 2 × 2 inch',w:2,h:2,u:'in',note:'Official US passport photo is 2 × 2 inches.'},{name:'US visa / DV · 2 × 2 inch',w:2,h:2,u:'in'}],
 CA:[p('Canada passport · 50 × 70 mm',50,70)],
 GB:[p('UK passport · 35 × 45 mm',35,45)],
 AU:[p('Australia passport · 35 × 45 mm',35,45)],
 NZ:[p('New Zealand passport · 35 × 45 mm',35,45)],
 CN:[p('China visa · 33 × 48 mm',33,48)],
 JP:[p('Japan passport · 35 × 45 mm',35,45)],
 BR:[p('Brazil identity / passport · 50 × 70 mm',50,70)],
 RU:[p('Russia passport · 35 × 45 mm',35,45)],
 AE:[p('UAE visa · 43 × 55 mm',43,55)],
 SG:[p('Singapore passport · 35 × 45 mm',35,45)],
 ZA:[p('South Africa passport · 35 × 45 mm',35,45)],
 MX:[p('Mexico passport · 35 × 45 mm',35,45)],
 KR:[p('South Korea passport · 35 × 45 mm',35,45)],
 FR:[p('France / Schengen visa · 35 × 45 mm',35,45)],
 DE:[p('Germany / Schengen visa · 35 × 45 mm',35,45)],
 IT:[p('Italy / Schengen visa · 35 × 45 mm',35,45)],
 ES:[p('Spain / Schengen visa · 35 × 45 mm',35,45)],
 NL:[p('Netherlands / Schengen visa · 35 × 45 mm',35,45)],
 CH:[p('Switzerland / Schengen visa · 35 × 45 mm',35,45)],
 SE:[p('Sweden / Schengen visa · 35 × 45 mm',35,45)],
 NO:[p('Norway / Schengen visa · 35 × 45 mm',35,45)],
 FI:[p('Finland / Schengen visa · 36 × 47 mm',36,47)],
 PL:[p('Poland / Schengen visa · 35 × 45 mm',35,45)],
 PT:[p('Portugal / Schengen visa · 35 × 45 mm',35,45)],
 BE:[p('Belgium / Schengen visa · 35 × 45 mm',35,45)],
 AT:[p('Austria / Schengen visa · 35 × 45 mm',35,45)],
 GR:[p('Greece / Schengen visa · 35 × 45 mm',35,45)],
 IE:[p('Ireland passport · 35 × 45 mm',35,45)],
 PK:[p('Pakistan passport · 35 × 45 mm',35,45)],
 BD:[p('Bangladesh passport · 45 × 55 mm',45,55)],
 LK:[p('Sri Lanka passport · 35 × 45 mm',35,45)],
 NP:[p('Nepal passport · 35 × 45 mm',35,45)],
};
export const fallbackCountryPreset:CountryPhotoPreset=p('International common format · 35 × 45 mm',35,45,'General starting size only — requirements vary by document and issuing authority. Verify before submitting.');
