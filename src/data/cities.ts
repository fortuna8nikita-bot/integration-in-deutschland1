import type { Lang } from "@/lib/i18n";
import { officeByCityName } from "@/data/city-offices";

export type City = { name: string; plz: string; kreis: string };

/** Vollständige Ortsliste. Die Oberfläche nutzt nur `CITIES` (Pilot). */
const ALL_PLACES: City[] = [
  { name: "Potsdam", plz: "14467", kreis: "kreisfrei" },
  { name: "Cottbus / Chóśebuz", plz: "03046", kreis: "kreisfrei" },
  { name: "Brandenburg an der Havel", plz: "14770", kreis: "kreisfrei" },
  { name: "Frankfurt (Oder)", plz: "15230", kreis: "kreisfrei" },
  { name: "Oranienburg", plz: "16515", kreis: "Oberhavel" },
  { name: "Falkensee", plz: "14612", kreis: "Havelland" },
  { name: "Eberswalde", plz: "16225", kreis: "Barnim" },
  { name: "Bernau bei Berlin", plz: "16321", kreis: "Barnim" },
  { name: "Königs Wusterhausen", plz: "15711", kreis: "Dahme-Spreewald" },
  { name: "Fürstenwalde/Spree", plz: "15517", kreis: "Oder-Spree" },
  { name: "Neuruppin", plz: "16816", kreis: "Ostprignitz-Ruppin" },
  { name: "Schwedt/Oder", plz: "16303", kreis: "Uckermark" },
  { name: "Blankenfelde-Mahlow", plz: "15827", kreis: "Teltow-Fläming" },
  { name: "Strausberg", plz: "15344", kreis: "Märkisch-Oderland" },
  { name: "Hennigsdorf", plz: "16761", kreis: "Oberhavel" },
  { name: "Hohen Neuendorf", plz: "16540", kreis: "Oberhavel" },
  { name: "Ludwigsfelde", plz: "14974", kreis: "Teltow-Fläming" },
  { name: "Teltow", plz: "14513", kreis: "Potsdam-Mittelmark" },
  { name: "Rathenow", plz: "14712", kreis: "Havelland" },
  { name: "Senftenberg", plz: "01968", kreis: "Oberspreewald-Lausitz" },
  { name: "Eisenhüttenstadt", plz: "15890", kreis: "Oder-Spree" },
  { name: "Wittenberge", plz: "19322", kreis: "Prignitz" },
  { name: "Luckenwalde", plz: "14943", kreis: "Teltow-Fläming" },
  { name: "Prenzlau", plz: "17291", kreis: "Uckermark" },
  { name: "Guben", plz: "03172", kreis: "Spree-Neiße" },
  { name: "Spremberg", plz: "03130", kreis: "Spree-Neiße" },
  { name: "Forst (Lausitz)", plz: "03149", kreis: "Spree-Neiße" },
  { name: "Lübbenau/Spreewald", plz: "03222", kreis: "Oberspreewald-Lausitz" },
  { name: "Templin", plz: "17268", kreis: "Uckermark" },
  { name: "Perleberg", plz: "19348", kreis: "Prignitz" },
  { name: "Bad Belzig", plz: "14806", kreis: "Potsdam-Mittelmark" },
  { name: "Kyritz", plz: "16866", kreis: "Ostprignitz-Ruppin" },
  { name: "Jüterbog", plz: "14913", kreis: "Teltow-Fläming" },
  { name: "Zossen", plz: "15806", kreis: "Teltow-Fläming" },
  { name: "Nauen", plz: "14641", kreis: "Havelland" },
  { name: "Werder (Havel)", plz: "14542", kreis: "Potsdam-Mittelmark" },
  { name: "Kleinmachnow", plz: "14532", kreis: "Potsdam-Mittelmark" },
  { name: "Stahnsdorf", plz: "14532", kreis: "Potsdam-Mittelmark" },
  { name: "Wandlitz", plz: "16348", kreis: "Barnim" },
  { name: "Hoppegarten", plz: "15366", kreis: "Märkisch-Oderland" },
  { name: "Neuenhagen bei Berlin", plz: "15366", kreis: "Märkisch-Oderland" },
  { name: "Schönefeld", plz: "12529", kreis: "Dahme-Spreewald" },
  { name: "Wildau", plz: "15745", kreis: "Dahme-Spreewald" },
  { name: "Erkner", plz: "15537", kreis: "Oder-Spree" },
  { name: "Grünheide (Mark)", plz: "15537", kreis: "Oder-Spree" },
  { name: "Angermünde", plz: "16278", kreis: "Uckermark" },
  { name: "Seelow", plz: "15306", kreis: "Märkisch-Oderland" },
  { name: "Beeskow", plz: "15848", kreis: "Oder-Spree" },
  { name: "Lübben (Spreewald)", plz: "15907", kreis: "Dahme-Spreewald" },
  { name: "Herzberg (Elster)", plz: "04916", kreis: "Elbe-Elster" },
  { name: "Finsterwalde", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Elsterwerda", plz: "04910", kreis: "Elbe-Elster" },
  { name: "Lauchhammer", plz: "01979", kreis: "Oberspreewald-Lausitz" },
  { name: "Calau", plz: "03205", kreis: "Oberspreewald-Lausitz" },
  { name: "Pritzwalk", plz: "16928", kreis: "Prignitz" },
  { name: "Wittstock/Dosse", plz: "16909", kreis: "Ostprignitz-Ruppin" },
  { name: "Gransee", plz: "16775", kreis: "Oberhavel" },
  { name: "Zehdenick", plz: "16792", kreis: "Oberhavel" },
  { name: "Rheinsberg", plz: "16831", kreis: "Ostprignitz-Ruppin" },
  { name: "Bad Freienwalde", plz: "16259", kreis: "Märkisch-Oderland" },
  { name: "Werneuchen", plz: "16356", kreis: "Barnim" },
  { name: "Biesenthal", plz: "16359", kreis: "Barnim" },
  { name: "Velten", plz: "16727", kreis: "Oberhavel" },
  { name: "Kremmen", plz: "16766", kreis: "Oberhavel" },
  { name: "Glienicke/Nordbahn", plz: "16548", kreis: "Oberhavel" },
  { name: "Birkenwerder", plz: "16547", kreis: "Oberhavel" },
  { name: "Leegebruch", plz: "16767", kreis: "Oberhavel" },
  { name: "Rangsdorf", plz: "15834", kreis: "Teltow-Fläming" },
  { name: "Mittenwalde", plz: "15749", kreis: "Dahme-Spreewald" },
  { name: "Bestensee", plz: "15741", kreis: "Dahme-Spreewald" },
  { name: "Großbeeren", plz: "14979", kreis: "Teltow-Fläming" },
  { name: "Trebbin", plz: "14959", kreis: "Teltow-Fläming" },
  { name: "Michendorf", plz: "14552", kreis: "Potsdam-Mittelmark" },
  { name: "Beelitz", plz: "14547", kreis: "Potsdam-Mittelmark" },
  { name: "Bad Saarow", plz: "15526", kreis: "Oder-Spree" },
  { name: "Storkow (Mark)", plz: "15859", kreis: "Oder-Spree" },
  { name: "Fürstenberg/Havel", plz: "16798", kreis: "Oberhavel" },
  { name: "Lychen", plz: "17279", kreis: "Uckermark" },
  { name: "Luckau", plz: "15926", kreis: "Dahme-Spreewald" },
  { name: "Baruth/Mark", plz: "15837", kreis: "Teltow-Fläming" },
  { name: "Dahme/Mark", plz: "15936", kreis: "Teltow-Fläming" },
  { name: "Vetschau/Spreewald", plz: "03226", kreis: "Oberspreewald-Lausitz" },
  { name: "Großräschen", plz: "01983", kreis: "Oberspreewald-Lausitz" },
  { name: "Schwarzheide", plz: "01987", kreis: "Oberspreewald-Lausitz" },
  { name: "Peitz", plz: "03185", kreis: "Spree-Neiße" },
  { name: "Drebkau", plz: "03116", kreis: "Spree-Neiße" },
  { name: "Kolkwitz", plz: "03099", kreis: "Spree-Neiße" },
  { name: "Burg (Spreewald)", plz: "03096", kreis: "Spree-Neiße" },
  { name: "Doberlug-Kirchhain", plz: "03253", kreis: "Elbe-Elster" },
  { name: "Uebigau-Wahrenbrück", plz: "04938", kreis: "Elbe-Elster" },
  { name: "Ruhland", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Ortrand", plz: "01990", kreis: "Oberspreewald-Lausitz" },
  { name: "Schipkau", plz: "01998", kreis: "Oberspreewald-Lausitz" },
  { name: "Premnitz", plz: "14727", kreis: "Havelland" },
  { name: "Ketzin/Havel", plz: "14669", kreis: "Havelland" },
  { name: "Brieselang", plz: "14656", kreis: "Havelland" },
  { name: "Wustermark", plz: "14641", kreis: "Havelland" },
  { name: "Dallgow-Döberitz", plz: "14624", kreis: "Havelland" },
  { name: "Schönwalde-Glien", plz: "14621", kreis: "Havelland" },
  { name: "Fehrbellin", plz: "16833", kreis: "Ostprignitz-Ruppin" },
  { name: "Neustadt (Dosse)", plz: "16845", kreis: "Ostprignitz-Ruppin" },
  { name: "Wusterhausen/Dosse", plz: "16868", kreis: "Ostprignitz-Ruppin" },
  { name: "Niemegk", plz: "14823", kreis: "Potsdam-Mittelmark" },
  { name: "Ziesar", plz: "14793", kreis: "Potsdam-Mittelmark" },
  { name: "Treuenbrietzen", plz: "14929", kreis: "Potsdam-Mittelmark" },
  { name: "Nuthetal", plz: "14558", kreis: "Potsdam-Mittelmark" },
  { name: "Schwielowsee", plz: "14548", kreis: "Potsdam-Mittelmark" },
  { name: "Altlandsberg", plz: "15345", kreis: "Märkisch-Oderland" },
  { name: "Rüdersdorf bei Berlin", plz: "15562", kreis: "Märkisch-Oderland" },
  { name: "Woltersdorf", plz: "15569", kreis: "Oder-Spree" },
  { name: "Schöneiche bei Berlin", plz: "15566", kreis: "Oder-Spree" },
  { name: "Petershagen/Eggersdorf", plz: "15345", kreis: "Märkisch-Oderland" },
  { name: "Fredersdorf-Vogelsdorf", plz: "15370", kreis: "Märkisch-Oderland" },
  { name: "Müncheberg", plz: "15374", kreis: "Märkisch-Oderland" },
  { name: "Wriezen", plz: "16269", kreis: "Märkisch-Oderland" },
  { name: "Letschin", plz: "15324", kreis: "Märkisch-Oderland" },
  { name: "Neuhardenberg", plz: "15320", kreis: "Märkisch-Oderland" },
  { name: "Lebus", plz: "15326", kreis: "Märkisch-Oderland" },
  { name: "Müllrose", plz: "15299", kreis: "Oder-Spree" },
  { name: "Friedland", plz: "15848", kreis: "Oder-Spree" },
  { name: "Neuzelle", plz: "15898", kreis: "Oder-Spree" },
  { name: "Spreenhagen", plz: "15528", kreis: "Oder-Spree" },
  { name: "Joachimsthal", plz: "16247", kreis: "Barnim" },
  { name: "Oderberg", plz: "16248", kreis: "Barnim" },
  { name: "Chorin", plz: "16230", kreis: "Barnim" },
  { name: "Schorfheide", plz: "16244", kreis: "Barnim" },
  { name: "Panketal", plz: "16341", kreis: "Barnim" },
  { name: "Ahrensfelde", plz: "16356", kreis: "Barnim" },
  { name: "Gartz (Oder)", plz: "16307", kreis: "Uckermark" },
  { name: "Brüssow", plz: "17326", kreis: "Uckermark" },
  { name: "Passow", plz: "16306", kreis: "Uckermark" },
  { name: "Boitzenburger Land", plz: "17268", kreis: "Uckermark" },
  { name: "Nordwestuckermark", plz: "17291", kreis: "Uckermark" },
  { name: "Putlitz", plz: "16949", kreis: "Prignitz" },
  { name: "Meyenburg", plz: "16945", kreis: "Prignitz" },
  { name: "Lenzen (Elbe)", plz: "19309", kreis: "Prignitz" },
  { name: "Bad Wilsnack", plz: "19336", kreis: "Prignitz" },
  { name: "Karstädt", plz: "19357", kreis: "Prignitz" },
  { name: "Groß Pankow", plz: "16928", kreis: "Prignitz" },
  { name: "Welzow", plz: "03119", kreis: "Spree-Neiße" },
  { name: "Döbern", plz: "03159", kreis: "Spree-Neiße" },
  { name: "Schenkendöbern", plz: "03172", kreis: "Spree-Neiße" },
  { name: "Neuhausen/Spree", plz: "03058", kreis: "Spree-Neiße" },
  { name: "Lieberose", plz: "15868", kreis: "Dahme-Spreewald" },
  { name: "Heidesee", plz: "15754", kreis: "Dahme-Spreewald" },
  { name: "Zeuthen", plz: "15738", kreis: "Dahme-Spreewald" },
  { name: "Eichwalde", plz: "15732", kreis: "Dahme-Spreewald" },
  { name: "Schulzendorf", plz: "15732", kreis: "Dahme-Spreewald" },
  { name: "Schönefeld-Waltersdorf", plz: "12529", kreis: "Dahme-Spreewald" },
  { name: "Golßen", plz: "15938", kreis: "Dahme-Spreewald" },
  { name: "Sonnewalde", plz: "03249", kreis: "Elbe-Elster" },
  { name: "Mühlberg/Elbe", plz: "04931", kreis: "Elbe-Elster" },
  { name: "Schlieben", plz: "04936", kreis: "Elbe-Elster" },
  { name: "Bad Liebenwerda", plz: "04924", kreis: "Elbe-Elster" },
  { name: "Falkenberg/Elster", plz: "04895", kreis: "Elbe-Elster" },
  { name: "Plessa", plz: "04928", kreis: "Elbe-Elster" },
  { name: "Mühlenbecker Land", plz: "16567", kreis: "Oberhavel" },
  { name: "Oberkrämer", plz: "16727", kreis: "Oberhavel" },
  { name: "Löwenberger Land", plz: "16775", kreis: "Oberhavel" },
  { name: "Liebenwalde", plz: "16559", kreis: "Oberhavel" },
  { name: "Kremmen-Staffelde", plz: "16766", kreis: "Oberhavel" },
  { name: "Rehfelde", plz: "15345", kreis: "Märkisch-Oderland" },
  { name: "Buckow (Märkische Schweiz)", plz: "15377", kreis: "Märkisch-Oderland" },
  { name: "Neutrebbin", plz: "15320", kreis: "Märkisch-Oderland" },
  { name: "Podelzig", plz: "15326", kreis: "Märkisch-Oderland" },
  { name: "Golzow", plz: "15328", kreis: "Märkisch-Oderland" },
  { name: "Briesen (Mark)", plz: "15518", kreis: "Oder-Spree" },
  { name: "Steinhöfel", plz: "15518", kreis: "Oder-Spree" },
  { name: "Rietz-Neuendorf", plz: "15848", kreis: "Oder-Spree" },
  { name: "Tauche", plz: "15848", kreis: "Oder-Spree" },
  { name: "Storkow-Bugk", plz: "15859", kreis: "Oder-Spree" },
  { name: "Teupitz", plz: "15755", kreis: "Dahme-Spreewald" },
  { name: "Märkisch Buchholz", plz: "15748", kreis: "Dahme-Spreewald" },
  { name: "Halbe", plz: "15757", kreis: "Dahme-Spreewald" },
  { name: "Schönefeld Ort", plz: "12529", kreis: "Dahme-Spreewald" },
  { name: "Kloster Lehnin", plz: "14797", kreis: "Potsdam-Mittelmark" },
  { name: "Wiesenburg/Mark", plz: "14827", kreis: "Potsdam-Mittelmark" },
  { name: "Görzke", plz: "14828", kreis: "Potsdam-Mittelmark" },
  { name: "Planebruch", plz: "14822", kreis: "Potsdam-Mittelmark" },
  { name: "Seddiner See", plz: "14554", kreis: "Potsdam-Mittelmark" },
  { name: "Caputh", plz: "14548", kreis: "Potsdam-Mittelmark" },
  { name: "Fahrland", plz: "14476", kreis: "Potsdam" },
  { name: "Marquardt", plz: "14476", kreis: "Potsdam" },
  { name: "Groß Kreutz", plz: "14550", kreis: "Potsdam-Mittelmark" },
  { name: "Paulinenauer Land", plz: "14641", kreis: "Havelland" },
  { name: "Seeblick", plz: "14715", kreis: "Havelland" },
  { name: "Milower Land", plz: "14715", kreis: "Havelland" },
  { name: "Havelaue", plz: "14715", kreis: "Havelland" },
  { name: "Nennhausen", plz: "14641", kreis: "Havelland" },
  { name: "Stechow-Ferchesar", plz: "14715", kreis: "Havelland" },
  { name: "Kleßen-Görne", plz: "14728", kreis: "Havelland" },
  { name: "Märkisch Luch", plz: "14715", kreis: "Havelland" },
  { name: "Päwesin", plz: "14778", kreis: "Potsdam-Mittelmark" },
  { name: "Roskow", plz: "14778", kreis: "Potsdam-Mittelmark" },
  { name: "Beetzsee", plz: "14778", kreis: "Potsdam-Mittelmark" },
  { name: "Wenzlow", plz: "14778", kreis: "Potsdam-Mittelmark" },
  { name: "Planetal", plz: "14806", kreis: "Potsdam-Mittelmark" },
  { name: "Rabenstein/Fläming", plz: "14823", kreis: "Potsdam-Mittelmark" },
  { name: "Niederer Fläming", plz: "14913", kreis: "Teltow-Fläming" },
  { name: "Niedergörsdorf", plz: "14913", kreis: "Teltow-Fläming" },
  { name: "Nuthe-Urstromtal", plz: "14947", kreis: "Teltow-Fläming" },
  { name: "Am Mellensee", plz: "15838", kreis: "Teltow-Fläming" },
  { name: "Dahmetal", plz: "15936", kreis: "Teltow-Fläming" },
  { name: "Ihlow", plz: "15936", kreis: "Teltow-Fläming" },
  { name: "Steinreich", plz: "15938", kreis: "Dahme-Spreewald" },
  { name: "Schönwald", plz: "15910", kreis: "Dahme-Spreewald" },
  { name: "Unterspreewald", plz: "15910", kreis: "Dahme-Spreewald" },
  { name: "Bersteland", plz: "15936", kreis: "Dahme-Spreewald" },
  { name: "Krausnick-Groß Wasserburg", plz: "15910", kreis: "Dahme-Spreewald" },
  { name: "Schöneiche", plz: "15566", kreis: "Oder-Spree" },
  { name: "Rauen", plz: "15518", kreis: "Oder-Spree" },
  { name: "Grünheide Kagel", plz: "15537", kreis: "Oder-Spree" },
  { name: "Sieversdorf", plz: "15306", kreis: "Märkisch-Oderland" },
  { name: "Falkenberg (Mark)", plz: "16259", kreis: "Märkisch-Oderland" },
  { name: "Höhenland", plz: "16259", kreis: "Märkisch-Oderland" },
  { name: "Oberbarnim", plz: "15345", kreis: "Märkisch-Oderland" },
  { name: "Prötzel", plz: "15345", kreis: "Märkisch-Oderland" },
  { name: "Rehfelde-Werder", plz: "15345", kreis: "Märkisch-Oderland" },
  { name: "Vierlinden", plz: "15306", kreis: "Märkisch-Oderland" },
  { name: "Lindendorf", plz: "15306", kreis: "Märkisch-Oderland" },
  { name: "Zechin", plz: "15328", kreis: "Märkisch-Oderland" },
  { name: "Bleyen-Genschmar", plz: "15328", kreis: "Märkisch-Oderland" },
  { name: "Küstriner Vorland", plz: "15328", kreis: "Märkisch-Oderland" },
  { name: "Reitwein", plz: "15328", kreis: "Märkisch-Oderland" },
  { name: "Treplin", plz: "15236", kreis: "Märkisch-Oderland" },
  { name: "Jacobsdorf", plz: "15236", kreis: "Oder-Spree" },
  { name: "Brieskow-Finkenheerd", plz: "15295", kreis: "Oder-Spree" },
  { name: "Ziltendorf", plz: "15295", kreis: "Oder-Spree" },
  { name: "Wiesenau", plz: "15295", kreis: "Oder-Spree" },
  { name: "Groß Lindow", plz: "15295", kreis: "Oder-Spree" },
  { name: "Vogelsang", plz: "15890", kreis: "Oder-Spree" },
  { name: "Lawitz", plz: "15898", kreis: "Oder-Spree" },
  { name: "Neißemünde", plz: "15898", kreis: "Oder-Spree" },
  { name: "Ragow-Merz", plz: "15848", kreis: "Oder-Spree" },
  { name: "Grunow-Dammendorf", plz: "15299", kreis: "Oder-Spree" },
  { name: "Mixdorf", plz: "15299", kreis: "Oder-Spree" },
  { name: "Schlaubetal", plz: "15890", kreis: "Oder-Spree" },
  { name: "Siehdichum", plz: "15890", kreis: "Oder-Spree" },
  { name: "Schlaubetal-Kieselwitz", plz: "15890", kreis: "Oder-Spree" },
  { name: "Turnow-Preilack", plz: "03185", kreis: "Spree-Neiße" },
  { name: "Tauer", plz: "03185", kreis: "Spree-Neiße" },
  { name: "Jänschwalde", plz: "03197", kreis: "Spree-Neiße" },
  { name: "Heinersbrück", plz: "03185", kreis: "Spree-Neiße" },
  { name: "Teichland", plz: "03185", kreis: "Spree-Neiße" },
  { name: "Drewitz", plz: "03185", kreis: "Spree-Neiße" },
  { name: "Briesen Spree", plz: "03096", kreis: "Spree-Neiße" },
  { name: "Guhrow", plz: "03096", kreis: "Spree-Neiße" },
  { name: "Werben", plz: "03096", kreis: "Spree-Neiße" },
  { name: "Schmogrow-Fehrow", plz: "03096", kreis: "Spree-Neiße" },
  { name: "Byhleguhre-Byhlen", plz: "15913", kreis: "Dahme-Spreewald" },
  { name: "Straupitz", plz: "15913", kreis: "Dahme-Spreewald" },
  { name: "Neu Zauche", plz: "15913", kreis: "Dahme-Spreewald" },
  { name: "Alt Zauche-Wußwerk", plz: "15913", kreis: "Dahme-Spreewald" },
  { name: "Schwielochsee", plz: "15913", kreis: "Dahme-Spreewald" },
  { name: "Märkische Heide", plz: "15913", kreis: "Dahme-Spreewald" },
  { name: "Wittmannsdorf-Bückchen", plz: "15926", kreis: "Dahme-Spreewald" },
  { name: "Kasell-Golzig", plz: "15938", kreis: "Dahme-Spreewald" },
  { name: "Drahnsdorf", plz: "15938", kreis: "Dahme-Spreewald" },
  { name: "Rietzneuendorf-Staakow", plz: "15910", kreis: "Dahme-Spreewald" },
  { name: "Schönwald Dahme", plz: "15910", kreis: "Dahme-Spreewald" },
  { name: "Gorden-Staupitz", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Crinitz", plz: "03246", kreis: "Elbe-Elster" },
  { name: "Massen-Niederlausitz", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Lichterfeld-Schacksdorf", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Heideland", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Rückersdorf", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Sallgast", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Tröbitz", plz: "03253", kreis: "Elbe-Elster" },
  { name: "Schönborn", plz: "03253", kreis: "Elbe-Elster" },
  { name: "Schilda", plz: "03253", kreis: "Elbe-Elster" },
  { name: "Hohenbucko", plz: "04936", kreis: "Elbe-Elster" },
  { name: "Kremitzaue", plz: "04936", kreis: "Elbe-Elster" },
  { name: "Lebusa", plz: "04936", kreis: "Elbe-Elster" },
  { name: "Schönewalde", plz: "04916", kreis: "Elbe-Elster" },
  { name: "Uebigau", plz: "04938", kreis: "Elbe-Elster" },
  { name: "Herzberg Ortsteil", plz: "04916", kreis: "Elbe-Elster" },
  { name: "Falkenberg Ort", plz: "04895", kreis: "Elbe-Elster" },
  { name: "Mühlberg Ort", plz: "04931", kreis: "Elbe-Elster" },
  { name: "Gröden", plz: "04932", kreis: "Elbe-Elster" },
  { name: "Hirschfeld", plz: "04932", kreis: "Elbe-Elster" },
  { name: "Merzdorf", plz: "04932", kreis: "Elbe-Elster" },
  { name: "Großthiemig", plz: "04932", kreis: "Elbe-Elster" },
  { name: "Hohenleipisch", plz: "04934", kreis: "Elbe-Elster" },
  { name: "Gorden", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Bronkow", plz: "03205", kreis: "Oberspreewald-Lausitz" },
  { name: "Lugau", plz: "03130", kreis: "Spree-Neiße" },
  { name: "Neu-Seeland", plz: "01983", kreis: "Oberspreewald-Lausitz" },
  { name: "Altdöbern", plz: "03229", kreis: "Oberspreewald-Lausitz" },
  { name: "Luckaitztal", plz: "03229", kreis: "Oberspreewald-Lausitz" },
  { name: "Frauendorf", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Tettau", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Hermsdorf", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Kroppen", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Lindenau", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Guteborn", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Hohenbocka", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Grünewald", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Schwarzbach", plz: "01945", kreis: "Oberspreewald-Lausitz" },
  { name: "Senftenberg Ort", plz: "01968", kreis: "Oberspreewald-Lausitz" },
  { name: "Großkoschen", plz: "01968", kreis: "Oberspreewald-Lausitz" },
  { name: "Schipkau Annahütte", plz: "01994", kreis: "Oberspreewald-Lausitz" },
  { name: "Klettwitz", plz: "01998", kreis: "Oberspreewald-Lausitz" },
  { name: "Hörlitz", plz: "01968", kreis: "Oberspreewald-Lausitz" },
  { name: "Meuro", plz: "01968", kreis: "Oberspreewald-Lausitz" },
  { name: "Brieske", plz: "01968", kreis: "Oberspreewald-Lausitz" },
  { name: "Sedlitz", plz: "01968", kreis: "Oberspreewald-Lausitz" },
  { name: "Kostebrau", plz: "01979", kreis: "Oberspreewald-Lausitz" },
  { name: "Ragow Lausitz", plz: "01979", kreis: "Oberspreewald-Lausitz" },
  { name: "Lichterfeld", plz: "03238", kreis: "Elbe-Elster" },
  { name: "Wittenberge Ort", plz: "19322", kreis: "Prignitz" },
  { name: "Weisen", plz: "19322", kreis: "Prignitz" },
  { name: "Breese", plz: "19322", kreis: "Prignitz" },
  { name: "Cumlosen", plz: "19322", kreis: "Prignitz" },
  { name: "Lanz", plz: "19309", kreis: "Prignitz" },
  { name: "Lenzerwische", plz: "19309", kreis: "Prignitz" },
  { name: "Plattenburg", plz: "19339", kreis: "Prignitz" },
  { name: "Gumtow", plz: "16866", kreis: "Prignitz" },
  { name: "Groß Pankow Ort", plz: "16928", kreis: "Prignitz" },
  { name: "Halenbeck-Rohlsdorf", plz: "16945", kreis: "Prignitz" },
  { name: "Kümmernitztal", plz: "16945", kreis: "Prignitz" },
  { name: "Marienfließ", plz: "16945", kreis: "Prignitz" },
  { name: "Triglitz", plz: "16949", kreis: "Prignitz" },
  { name: "Pirow", plz: "19348", kreis: "Prignitz" },
  { name: "Karstädt Ort", plz: "19357", kreis: "Prignitz" },
  { name: "Berge", plz: "19348", kreis: "Prignitz" },
  { name: "Gülitz-Reetz", plz: "19348", kreis: "Prignitz" },
  { name: "Heiligengrabe", plz: "16909", kreis: "Ostprignitz-Ruppin" },
  { name: "Zernitz-Lohm", plz: "16845", kreis: "Ostprignitz-Ruppin" },
  { name: "Stüdenitz-Schönermark", plz: "16845", kreis: "Ostprignitz-Ruppin" },
  { name: "Dreetz", plz: "16845", kreis: "Ostprignitz-Ruppin" },
  { name: "Sieversdorf-Hohenofen", plz: "16845", kreis: "Ostprignitz-Ruppin" },
  { name: "Temnitzquell", plz: "16818", kreis: "Ostprignitz-Ruppin" },
  { name: "Temnitztal", plz: "16818", kreis: "Ostprignitz-Ruppin" },
  { name: "Walsleben", plz: "16818", kreis: "Ostprignitz-Ruppin" },
  { name: "Dabergotz", plz: "16818", kreis: "Ostprignitz-Ruppin" },
  { name: "Storbeck-Frankendorf", plz: "16818", kreis: "Ostprignitz-Ruppin" },
  { name: "Märkisch Linden", plz: "16818", kreis: "Ostprignitz-Ruppin" },
  { name: "Herzberg (Mark)", plz: "16835", kreis: "Ostprignitz-Ruppin" },
  { name: "Lindow (Mark)", plz: "16835", kreis: "Ostprignitz-Ruppin" },
  { name: "Vielitzsee", plz: "16835", kreis: "Ostprignitz-Ruppin" },
  { name: "Rheinsberg Ort", plz: "16831", kreis: "Ostprignitz-Ruppin" },
  { name: "Flecken Zechlin", plz: "16837", kreis: "Ostprignitz-Ruppin" },
  { name: "Wusterhausen Ort", plz: "16868", kreis: "Ostprignitz-Ruppin" },
  { name: "Kyritz Ort", plz: "16866", kreis: "Ostprignitz-Ruppin" },
  { name: "Wittstock Ort", plz: "16909", kreis: "Ostprignitz-Ruppin" },
  { name: "Zehdenick Ort", plz: "16792", kreis: "Oberhavel" },
  { name: "Fürstenberg Ort", plz: "16798", kreis: "Oberhavel" },
  { name: "Himmelpfort", plz: "16798", kreis: "Oberhavel" },
  { name: "Stechlin", plz: "16775", kreis: "Oberhavel" },
  { name: "Sonnenberg", plz: "16775", kreis: "Oberhavel" },
  { name: "Schönermark", plz: "16775", kreis: "Oberhavel" },
  { name: "Großwoltersdorf", plz: "16775", kreis: "Oberhavel" },
  { name: "Gransee Ort", plz: "16775", kreis: "Oberhavel" },
];

const PILOT_NAMES = [
  "Potsdam",
  "Cottbus / Chóśebuz",
  "Brandenburg an der Havel",
  "Frankfurt (Oder)",
  "Oranienburg",
  "Falkensee",
  "Eberswalde",
  "Bernau bei Berlin",
  "Königs Wusterhausen",
  "Neuruppin",
] as const;

/** 10 Pilotstädte mit Amt, Termin-URL und Migrationsberatung. */
export const CITIES: City[] = PILOT_NAMES.map((name) => {
  const city = ALL_PLACES.find((item) => item.name === name);
  if (!city) throw new Error(`Pilot city missing: ${name}`);
  return city;
});

/** Übrige Orte, noch ohne geprüfte Amtsdaten. Nicht in der Suche. */
export const CITIES_LATER: City[] = ALL_PLACES.filter(
  (city) => !PILOT_NAMES.includes(city.name as (typeof PILOT_NAMES)[number]),
);

const CITY_LOCALIZED_NAMES: Record<string, Partial<Record<Lang, string>>> = {
  Potsdam: { ru: "Потсдам", uk: "Потсдам", ar: "بوتسدام" },
  "Cottbus / Chóśebuz": { en: "Cottbus", ru: "Котбус", uk: "Котбус", ar: "كوتبوس" },
  "Brandenburg an der Havel": { ru: "Бранденбург-на-Хафеле", uk: "Бранденбург-на-Гафелі", ar: "براندنبورغ آن دير هافل" },
  "Frankfurt (Oder)": { ru: "Франкфурт-на-Одере", uk: "Франкфурт-на-Одері", ar: "فرانكفورت (أودر)" },
  Oranienburg: { ru: "Ораниенбург", uk: "Оранієнбург", ar: "أورانينبورغ" },
  Falkensee: { ru: "Фалькензе", uk: "Фалькензе", ar: "فالكينزي" },
  Eberswalde: { ru: "Эберсвальде", uk: "Еберсвальде", ar: "إبرسفالد" },
  "Bernau bei Berlin": { ru: "Бернау-бай-Берлин", uk: "Бернау-бай-Берлін", ar: "بيرناو قرب برلين" },
  "Königs Wusterhausen": { ru: "Кёнигс-Вустерхаузен", uk: "Кенігс-Вустергаузен", ar: "كونيغس فوسترهاوزن" },
  "Fürstenwalde/Spree": { ru: "Фюрстенвальде/Шпрее", uk: "Фюрстенвальде/Шпрее", ar: "فورستنوالده/شبريه" },
  Neuruppin: { ru: "Нойруппин", uk: "Нойруппін", ar: "نويروبين" },
  "Schwedt/Oder": { ru: "Шведт-на-Одере", uk: "Шведт-на-Одері", ar: "شفيدت/أودر" },
  Strausberg: { ru: "Штраусберг", uk: "Штраусберг", ar: "شتراوسبرغ" },
  Hennigsdorf: { ru: "Хеннигсдорф", uk: "Геннігсдорф", ar: "هينيغسدورف" },
  Ludwigsfelde: { ru: "Людвигсфельде", uk: "Людвігсфельде", ar: "لودفيغسفيلده" },
  Teltow: { ru: "Тельтов", uk: "Тельтов", ar: "تيلتو" },
  Rathenow: { ru: "Ратенов", uk: "Ратенов", ar: "راتينو" },
  Senftenberg: { ru: "Зенфтенберг", uk: "Зенфтенберг", ar: "زِنفتنبيرغ" },
  Eisenhüttenstadt: { ru: "Айзенхюттенштадт", uk: "Айзенгюттенштадт", ar: "آيزنهوتنشتات" },
  Wittenberge: { ru: "Виттенберге", uk: "Віттенберге", ar: "فيتنبرغه" },
  Luckenwalde: { ru: "Люккенвальде", uk: "Люккенвальде", ar: "لوكنفالده" },
  Prenzlau: { ru: "Пренцлау", uk: "Пренцлау", ar: "برينتسلاو" },
  Guben: { ru: "Губен", uk: "Губен", ar: "غوبن" },
  Spremberg: { ru: "Шпремберг", uk: "Шпремберг", ar: "شبريمبيرغ" },
  "Forst (Lausitz)": { ru: "Форст (Лаузиц)", uk: "Форст (Лужиця)", ar: "فورست (لوساتيا)" },
  "Lübbenau/Spreewald": { ru: "Люббенау/Шпревальд", uk: "Люббенау/Шпревальд", ar: "لوبيناو/شبريفالد" },
  Templin: { ru: "Темплин", uk: "Темплін", ar: "تمبلين" },
};

const CYRILLIC_RULES: [string, string][] = [
  ["tsch", "ч"], ["sch", "ш"], ["ch", "х"], ["ph", "ф"], ["qu", "кв"],
  ["ei", "ай"], ["ie", "и"], ["eu", "ой"], ["äu", "ой"], ["au", "ау"],
  ["ä", "е"], ["ö", "ё"], ["ü", "ю"], ["ß", "с"], ["ss", "с"], ["ck", "к"],
  ["a", "а"], ["b", "б"], ["c", "к"], ["d", "д"], ["e", "е"], ["f", "ф"],
  ["g", "г"], ["h", "х"], ["i", "и"], ["j", "й"], ["k", "к"], ["l", "л"],
  ["m", "м"], ["n", "н"], ["o", "о"], ["p", "п"], ["q", "к"], ["r", "р"],
  ["s", "с"], ["t", "т"], ["u", "у"], ["v", "ф"], ["w", "в"], ["x", "кс"],
  ["y", "ы"], ["z", "ц"],
];

const ARABIC_RULES: [string, string][] = [
  ["tsch", "تش"], ["sch", "ش"], ["ch", "خ"], ["ph", "ف"], ["qu", "كف"],
  ["ei", "آي"], ["ie", "ي"], ["eu", "أوي"], ["äu", "أوي"], ["au", "او"],
  ["ä", "ي"], ["ö", "و"], ["ü", "يو"], ["ß", "س"], ["ss", "س"], ["ck", "ك"],
  ["a", "ا"], ["b", "ب"], ["c", "ك"], ["d", "د"], ["e", "ي"], ["f", "ف"],
  ["g", "غ"], ["h", "ه"], ["i", "ي"], ["j", "ي"], ["k", "ك"], ["l", "ل"],
  ["m", "م"], ["n", "ن"], ["o", "و"], ["p", "ب"], ["q", "ك"], ["r", "ر"],
  ["s", "س"], ["t", "ت"], ["u", "و"], ["v", "ف"], ["w", "ف"], ["x", "كس"],
  ["y", "ي"], ["z", "تس"],
];

function transliterateCityName(name: string, lang: "ru" | "uk" | "ar"): string {
  const rules = lang === "ar" ? ARABIC_RULES : CYRILLIC_RULES;
  const source = name.toLocaleLowerCase("de");
  let output = "";
  for (let index = 0; index < source.length;) {
    const rule = rules.find(([from]) => source.startsWith(from, index));
    if (rule) {
      output += rule[1];
      index += rule[0].length;
    } else {
      output += source[index];
      index += 1;
    }
  }
  if (lang === "ar") return output;
  return output.replace(/(^|[\s(/-])([а-яёіїєґ])/gu, (_, separator: string, letter: string) => `${separator}${letter.toLocaleUpperCase(lang)}`);
}

const CITY_SEARCH_ALIASES: Record<string, string[]> = {
  "Cottbus / Chóśebuz": ["Kottbus", "Коттбусс", "كوت بوس"],
};

export function cityDisplayName(city: City, lang: Lang): string {
  const localized = CITY_LOCALIZED_NAMES[city.name]?.[lang];
  if (localized) return localized;
  if (lang === "de" || lang === "en") return city.name;
  return transliterateCityName(city.name, lang);
}

const CITY_LANGUAGES: Lang[] = ["de", "en", "ru", "uk", "ar"];

function normalizeCitySearch(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function searchCities(query: string, lang: Lang): City[] {
  const needle = normalizeCitySearch(query);
  if (!needle) return CITIES;
  const localizedLanguages = [lang, ...CITY_LANGUAGES.filter((candidate) => candidate !== lang)];
  return CITIES.filter((city) => {
    const names = [
      city.name,
      city.plz,
      city.kreis,
      ...localizedLanguages.map((candidate) => cityDisplayName(city, candidate)),
      ...(CITY_SEARCH_ALIASES[city.name] ?? []),
    ];
    return names.some((name) => normalizeCitySearch(name).includes(needle));
  });
}

const STATE_SERVICE = "https://service.brandenburg.de";

/** Pilotstädte: nur hinterlegte Amts-URLs, kein Suchmaschinen-Link. */
export function cityWebsite(city: City) {
  return officeByCityName(city.name)?.website ?? STATE_SERVICE;
}

export function terminSearch(city: City) {
  return officeByCityName(city.name)?.buergeramt.url ?? cityWebsite(city);
}

export function cityFormsSearch(city: City) {
  return officeByCityName(city.name)?.buergeramt.url ?? cityWebsite(city);
}

export function citySiteSearch(city: City) {
  return cityWebsite(city);
}

export function adviceSearch(city: City) {
  return officeByCityName(city.name)?.migrationsberatung.url ?? cityWebsite(city);
}
