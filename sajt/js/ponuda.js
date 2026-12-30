/* Ovdje mijenjaš piće i cijene. Ako promijeniš naziv ili opis, dodaj isti tekst i u prevod.js */
const GRUPE=[ // [naziv, cijena, opis]
 {t:'Kafa i topli napici',img:'kafa',alt:'Espresso, cappuccino, turska kafa i topla čokolada',s:[['Espresso',150],['Macchiato',150],['Cappuccino',150],['Nescafé',200,'Topli ili hladni'],['Topla čokolada',200],['Frappé',200],['Turska kafa',120],['Čaj',150,'Nana, kamilica, voćni čaj, đumbir']]},
 {t:'Cijeđeno po narudžbi',img:'sok',alt:'Cijeđena narandža i limunada',s:[['Cijeđena narandža',300],['Limunada',200]]},
 {t:'Slatki završetak',img:'kolac',alt:'Kolači i sladoledni kup',s:[['Kolač',350,'Razne vrste, ponuda se mijenja'],['Kup',350,'Čokoladni ili voćni']],btn:1}];

/* prijedlozi uz klizač: [od koliko sati, piće, opis] */
const DAN=[[8,'Turska kafa','120 din, za polako buđenje'],[10.5,'Cappuccino','150 din, uz jutarnji razgovor'],[13,'Cijeđena narandža','300 din, cijedi se po narudžbi'],[15.5,'Frappé','200 din, kad popodne uspori'],[18,'Kolač i espresso','500 din zajedno'],[20.5,'Limunada','200 din, uz društvo za stolom'],[22.5,'Čaj od nane','150 din, prije nego krenete kući']];
