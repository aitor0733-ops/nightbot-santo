const SANTOS = [
// ENERO
"|San Basilio Magno|Santísimo Nombre de Jesús|Santa Ángela de Foligno|San Simeón Estilita||San Raimundo de Peñafort|San Severino de Nórico|San Adrián de Canterbury|San Gonzalo de Amarante|San Higinio|San Benito Biscop|San Hilario de Poitiers|San Félix de Nola|San Pablo Ermitaño|San Marcelo I|San Antonio Abad|Santa Prisca|San Mario|San Fabián y San Sebastián|Santa Inés|San Vicente|San Ildefonso|San Francisco de Sales|La Conversión de San Pablo|San Timoteo y San Tito|Santa Ángela de Mérici|Santo Tomás de Aquino|San Valero|Santa Martina|San Juan Bosco",
// FEBRERO
"San Cecilio|La Presentación del Señor|San Blas|San Andrés Corsini|Santa Águeda|San Pablo Miki|San Ricardo|San Jerónimo Emiliano|Santa Apolonia|Santa Escolástica|Nuestra Señora de Lourdes|Santa Eulalia de Barcelona|Santa Catalina de Ricci|San Valentín|San Claudio de la Colombière|San Onésimo|Los Siete Santos Fundadores de los Servitas|San Simeón de Jerusalén|San Conrado|San Eleuterio|San Pedro Damián|La Cátedra de San Pedro|San Policarpo|San Matías|San Néstor|San Alejandro de Alejandría|San Gabriel de la Dolorosa|San Román|San Osvaldo",
// MARZO
"San Albino|San Simplicio|Santa Cunegunda|San Casimiro|San Adrián de Cesarea|Santa Coleta|Santas Perpetua y Felicidad|San Juan de Dios|Santa Francisca Romana|San Juan Ogilvie|San Eulogio de Córdoba|San Maximiliano|Santa Eufrasia|Santa Matilde|Santa Luisa de Marillac|San Heriberto|San Patricio|San Cirilo de Jerusalén|San José|San Martín de Braga|San Serapión|Santa Lea|Santo Toribio de Mogrovejo|San Gabriel Arcángel|La Anunciación del Señor|San Braulio|San Ruperto|San Sixto III|San Ludolfo|San Juan Clímaco|San Benjamín",
// ABRIL
"San Hugo de Grenoble|San Francisco de Paula|San Ricardo de Chichester|San Isidoro de Sevilla|San Vicente Ferrer|San Celestino I|San Juan Bautista de La Salle|San Dionisio de Corinto|Santa Casilda|San Ezequiel|San Estanislao|San Julio I|San Martín I|San Tiburcio|Santa Basilisa|Santa Bernardita|San Aniceto|San Perfecto|San León IX|Santa Inés de Montepulciano|San Anselmo|San Sotero|San Jorge|San Fidel de Sigmaringa|San Marcos Evangelista|Nuestra Señora del Buen Consejo|Santa Zita|San Pedro Chanel|Santa Catalina de Siena|San Pío V",
// MAYO
"San José Obrero|San Atanasio|Santos Felipe y Santiago|San Florián|San Ángel de Sicilia|San Juan ante Portam Latinam|Santa Flavia Domitila|San Víctor|San Pacomio|San Juan de Ávila|San Ignacio de Láconi|San Pancracio|Nuestra Señora de Fátima|San Matías Apóstol|San Isidro Labrador|San Juan Nepomuceno|San Pascual Bailón|San Juan I|San Celestino V|San Bernardino de Siena|San Cristóbal Magallanes|Santa Rita de Casia|San Desiderio|María Auxiliadora|San Beda el Venerable|San Felipe Neri|San Agustín de Canterbury|San Germán de París|San Maximino|San Fernando|La Visitación de la Virgen María",
// JUNIO
"San Justino|San Marcelino y San Pedro|San Carlos Lwanga|San Francisco Caracciolo|San Bonifacio|San Norberto|San Roberto de Newminster|San Medardo|San Efrén|San Mauricio|San Bernabé|San Onofre|San Antonio de Padua|San Eliseo|San Vito|San Juan Francisco Regis|San Rainiero|San Gregorio Barbarigo|San Romualdo|San Silverio|San Luis Gonzaga|San Paulino de Nola|San José Cafasso|San Juan Bautista|San Guillermo|San Josemaría Escrivá|San Cirilo de Alejandría|San Ireneo|San Pedro y San Pablo|Santos Protomártires de Roma",
// JULIO
"San Junípero Serra|San Proceso|Santo Tomás Apóstol|Santa Isabel de Portugal|San Antonio María Zaccaria|Santa María Goretti|San Fermín|San Adrián III|San Agustín Zhao Rong|Santa Amalia|San Benito de Nursia|San Juan Gualberto|San Enrique|San Camilo de Lelis|San Buenaventura|Nuestra Señora del Carmen|San Alejo|San Federico|Santa Justa y Santa Rufina|San Elías|San Lorenzo de Brindis|Santa María Magdalena|Santa Brígida|Santa Cristina|Santiago Apóstol|Santos Joaquín y Ana|San Pantaleón|San Nazario|Santa Marta|San Pedro Crisólogo|San Ignacio de Loyola",
// AGOSTO
"San Alfonso María de Ligorio|San Eusebio de Vercelli|Santa Lidia|San Juan María Vianney|Nuestra Señora de las Nieves|La Transfiguración del Señor|San Cayetano|Santo Domingo de Guzmán|Santa Teresa Benedicta de la Cruz|San Lorenzo|Santa Clara de Asís|Santa Juana Francisca de Chantal|San Hipólito|San Maximiliano Kolbe||San Roque|San Jacinto|Santa Elena|San Juan Eudes|San Bernardo|San Pío X|Santa María Reina|Santa Rosa de Lima|San Bartolomé|San Luis de Francia|Santa Teresa de Jesús Jornet|Santa Mónica|San Agustín de Hipona|El Martirio de San Juan Bautista|San Félix|San Ramón Nonato",
// SEPTIEMBRE
"San Gil|San Antolín|San Gregorio Magno|Santa Rosalía|Santa Teresa de Calcuta|San Zacarías|Santa Regina|La Natividad de la Virgen María|San Pedro Claver|San Nicolás de Tolentino|San Proto|El Santísimo Nombre de María|San Juan Crisóstomo|La Exaltación de la Santa Cruz|Nuestra Señora de los Dolores|San Cornelio y San Cipriano|San Roberto Belarmino|San José de Cupertino|San Jenaro|San Andrés Kim|San Mateo|San Mauricio|San Pío de Pietrelcina|Nuestra Señora de la Merced|San Cleofás|San Cosme y San Damián|San Vicente de Paúl|San Wenceslao|San Miguel, San Gabriel y San Rafael|San Jerónimo",
// OCTUBRE
"Santa Teresa del Niño Jesús|Los Santos Ángeles Custodios|San Gerardo|San Francisco de Asís|San Plácido|San Bruno|Nuestra Señora del Rosario|Santa Pelagia|San Dionisio|San Francisco de Borja|San Juan XXIII|Nuestra Señora del Pilar|San Eduardo|San Calixto I|Santa Teresa de Jesús|Santa Eduvigis|San Ignacio de Antioquía|San Lucas Evangelista|San Pedro de Alcántara|San Juan Cancio|Santa Úrsula|San Juan Pablo II|San Juan de Capistrano|San Antonio María Claret|San Crisanto|San Evaristo|San Florencio|San Judas Tadeo y San Simón|San Narciso|San Alonso Rodríguez|San Wolfgang",
// NOVIEMBRE
"|La Conmemoración de los Fieles Difuntos|San Martín de Porres|San Carlos Borromeo|San Zacarías e Isabel|San Leonardo|San Ernesto|San Godofredo|Nuestra Señora de la Almudena|San León Magno|San Martín de Tours|San Josafat|San Diego de Alcalá|San Serapio|San Alberto Magno|Santa Margarita de Escocia|Santa Isabel de Hungría|San Romano|Santa Matilde de Hackeborn|San Edmundo|La Presentación de la Virgen María|Santa Cecilia|San Clemente I|San Andrés Dung-Lac|Santa Catalina de Alejandría|San Leonardo de Puerto Mauricio|San Facundo y San Primitivo|San Santiago de la Marca|San Saturnino|San Andrés",
// DICIEMBRE
"San Eloy|Santa Bibiana|San Francisco Javier|Santa Bárbara|San Sabas|San Nicolás de Bari|San Ambrosio||San Juan Diego|Nuestra Señora de Loreto|San Dámaso I|Nuestra Señora de Guadalupe|Santa Lucía|San Juan de la Cruz|San Valeriano|Santa Adelaida|San Lázaro|Nuestra Señora de la O|San Urbano V|Santo Domingo de Silos|San Pedro Canisio|Santa Francisca Javiera Cabrini|San Juan de Kety|Santa Adela||San Esteban|San Juan Evangelista|Los Santos Inocentes|Santo Tomás Becket|San Sabino|San Silvestre I"
].map(m => m.split("|"));

const MES_ES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const MES_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DIA_ES = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
const DIA_EN = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

// Festivos nacionales y fechas importantes (clave "mes-dia")
const FESTIVOS = {
  "1-1":  {es:"Año Nuevo", en:"New Year's Day", nac:1},
  "1-6":  {es:"día de Reyes (Epifanía del Señor)", en:"Epiphany (Three Kings' Day)", nac:1},
  "2-14": {es:"San Valentín, Día de los Enamorados", en:"Valentine's Day"},
  "3-19": {es:"Día del Padre", en:"Father's Day (Spain)"},
  "4-23": {es:"Día del Libro y Sant Jordi", en:"Book Day and Sant Jordi"},
  "5-1":  {es:"Día del Trabajo", en:"Labour Day", nac:1},
  "7-25": {es:"Día de Santiago Apóstol, patrón de España", en:"Feast of Saint James, patron of Spain"},
  "8-15": {es:"día de la Asunción de la Virgen", en:"Assumption of Mary", nac:1},
  "10-12":{es:"Fiesta Nacional de España (Día de la Hispanidad)", en:"National Day of Spain (Hispanic Day)", nac:1},
  "11-1": {es:"día de Todos los Santos", en:"All Saints' Day", nac:1},
  "12-6": {es:"Día de la Constitución Española", en:"Spanish Constitution Day", nac:1},
  "12-8": {es:"día de la Inmaculada Concepción", en:"Feast of the Immaculate Conception", nac:1},
  "12-24":{es:"Nochebuena", en:"Christmas Eve"},
  "12-25":{es:"día de Navidad", en:"Christmas Day", nac:1},
  "12-28":{es:"día de los Santos Inocentes", en:"Holy Innocents' Day (Spanish April Fools)"},
  "12-31":{es:"Nochevieja", en:"New Year's Eve"}
};

function pascua(y){ // algoritmo de Meeus/Jones/Butcher
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,
  f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,
  i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
  mes=Math.floor((h+l-7*m+114)/31),dia=((h+l-7*m+114)%31)+1;
  return Date.UTC(y,mes-1,dia);
}
const key = ts => { const d=new Date(ts); return (d.getUTCMonth()+1)+"-"+d.getUTCDate(); };

export default {
  async fetch(req) {
    const u = new URL(req.url);
        const hoyMadrid = () => new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"})
      .format(new Date()).split("-").map(Number);
    const txt = s => new Response(s, {headers:{"content-type":"text/plain; charset=utf-8"}});

    // !nivel
        if (u.pathname.includes("nivel")) {
      const NOMBRE = "Dobl\u0435"; // nombre exacto de la cuenta (la e final es cirílica)
      try {
        const r = await fetch("https://fortnite-api.com/v2/stats/br/v2?name=" + encodeURIComponent(NOMBRE), { headers: { "x-api-key": process.env.FN_KEY } });
        const j = await r.json();
        if (!r.ok || !j.data) return txt("No he podido leer el nivel ahora mismo. Míralo aquí: https://fortnitetracker.com/profile/all/Dobl%D0%B5/events");
                return txt("🎖️ " + j.data.account.name + " está en el nivel " + j.data.battlePass.level + " del Pase de Batalla");
      } catch (e) {
        return txt("No he podido consultar el nivel ahora mismo.");
      }
    }
    
        // !tiempo
    if (u.pathname.includes("tiempo")) {
      const ciudad = (u.searchParams.get("c") || "").trim() || "Barcelona";
      const cab = { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, s-maxage=600, stale-while-revalidate=300" } };
      const WMO = {0:["☀️","Despejado"],1:["🌤️","Mayormente despejado"],2:["⛅","Parcialmente nublado"],3:["☁️","Nublado"],45:["🌫️","Niebla"],48:["🌫️","Niebla con escarcha"],51:["🌦️","Llovizna débil"],53:["🌦️","Llovizna"],55:["🌦️","Llovizna intensa"],56:["🥶","Llovizna helada"],57:["🥶","Llovizna helada"],61:["🌧️","Lluvia débil"],63:["🌧️","Lluvia"],65:["🌧️","Lluvia fuerte"],66:["🥶","Lluvia helada"],67:["🥶","Lluvia helada"],71:["🌨️","Nieve débil"],73:["🌨️","Nieve"],75:["❄️","Nieve fuerte"],77:["🌨️","Granizo fino"],80:["🌦️","Chubascos"],81:["🌧️","Chubascos fuertes"],82:["⛈️","Chubascos violentos"],85:["🌨️","Chubascos de nieve"],86:["❄️","Chubascos de nieve fuertes"],95:["⛈️","Tormenta"],96:["⛈️","Tormenta con granizo"],99:["⛈️","Tormenta fuerte con granizo"]};
      const DIR = ["N","NE","E","SE","S","SO","O","NO"];
      try {
        let p = { name: "Barcelona", latitude: 41.3851, longitude: 2.1734 };
        if (u.searchParams.get("c") && u.searchParams.get("c").trim()) {
          const g = await (await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=es&format=json&name=" + encodeURIComponent(ciudad))).json();
          if (!g.results || !g.results.length) return new Response("🤷 No encuentro \"" + ciudad + "\". Prueba con otro nombre.", cab);
          p = g.results[0];
        }
        const w = await (await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + p.latitude + "&longitude=" + p.longitude + "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max,uv_index_max,sunrise,sunset&timezone=auto&forecast_days=1")).json();
        const c = w.current, d = w.daily;
        const [em, desc] = WMO[c.weather_code] || ["🌡️", "Sin datos"];
        const hora = s => s.slice(11, 16);
        let t = em + " " + p.name + ": " + desc + ", " + Math.round(c.temperature_2m) + "°C (sensación " + Math.round(c.apparent_temperature) + "°)"
          + " | 💧 " + c.relative_humidity_2m + "%"
          + " | 💨 " + Math.round(c.wind_speed_10m) + " km/h " + DIR[Math.round(c.wind_direction_10m / 45) % 8] + " (rachas " + Math.round(c.wind_gusts_10m) + ")"
          + " | 🌡️ " + Math.round(d.temperature_2m_min[0]) + "°/" + Math.round(d.temperature_2m_max[0]) + "°"
          + " | ☔ " + (d.precipitation_probability_max[0] ?? "-") + "% (" + d.precipitation_sum[0] + " mm)"
          + " | 🌅 " + hora(d.sunrise[0]) + " 🌇 " + hora(d.sunset[0])
          + " | ☀️ UV " + Math.round(d.uv_index_max[0]);
        const a = [], rg = d.wind_gusts_10m_max[0], dc = d.weather_code[0];
        if (rg >= 90) a.push("🚨 rachas de " + Math.round(rg) + " km/h");
        else if (rg >= 70) a.push("💨 rachas fuertes de " + Math.round(rg) + " km/h");
        if ([95,96,99].includes(dc) || [95,96,99].includes(c.weather_code)) a.push("⛈️ tormenta");
        if ([71,73,75,77,85,86].includes(dc)) a.push("❄️ nieve");
        if (d.precipitation_sum[0] >= 40) a.push("🌊 lluvias muy intensas");
        else if (d.precipitation_sum[0] >= 20) a.push("🌧️ lluvias intensas");
        if (d.temperature_2m_max[0] >= 38) a.push("🔥 calor extremo");
        else if (d.temperature_2m_max[0] >= 35) a.push("🥵 mucho calor");
        if (d.temperature_2m_min[0] <= -5) a.push("🥶 frío intenso");
        else if (d.temperature_2m_min[0] <= 0) a.push("🧊 helada");
        if (a.length) t = "⚠️ " + a.join(" + ") + " ⚠️ " + t;
        return new Response(t + " · Open-Meteo.com", cab);
      } catch (e) {
        return new Response("No he podido consultar el tiempo ahora mismo.", cab);
      }
    }
    // !modtime (varios mods)
    if (u.pathname.includes("modtime")) {
      const MODS = {
        "aitorcrespo": { nombre: "AitorCrespo", a: 2026, m: 9, d: 29 },
        "manukendaa": { nombre: "MANUKENDAA", a: null, m: null, d: null }
      };
      const quien = (u.searchParams.get("u") || "").toLowerCase().trim();
      const pedido = (u.searchParams.get("q") || "").toLowerCase().trim().replace(/^@/, "");
      const mod = MODS[pedido] || MODS[quien] || MODS["aitorcrespo"];
      if (!mod.a) return txt("🛡️ Aún no tengo la fecha de mod de " + mod.nombre);
      const [yy, mm, dd] = hoyMadrid();
      const hoy = Date.UTC(yy, mm - 1, dd);
      let meses = (yy - mod.a) * 12 + (mm - mod.m);
      if (dd < mod.d) meses--;
      const dias = Math.round((hoy - Date.UTC(mod.a, mod.m - 1 + meses, mod.d)) / 86400000);
      const pl = (n, s, p) => n + " " + (n === 1 ? s : p);
      const partes = [];
      if (meses >= 12) partes.push(pl(Math.floor(meses / 12), "año", "años"));
      if (meses % 12 > 0) partes.push(pl(meses % 12, "mes", "meses"));
      partes.push(pl(dias, "día", "días"));
      const tiempo = partes.length > 1 ? partes.slice(0, -1).join(", ") + " y " + partes[partes.length - 1] : partes[0];
      const sig = (Math.floor(meses / 6) + 1) * 6;
      const f = new Date(Date.UTC(mod.a, mod.m - 1 + sig, mod.d));
      const fecha = f.getUTCDate() + "/" + (f.getUTCMonth() + 1) + "/" + f.getUTCFullYear();
      return txt("🛡️ " + mod.nombre + " lleva " + tiempo + " de moderador en el canal | Próximo aniversario de mod: " + fecha + " (" + sig + " meses)");
    }
    // !modtime
    if (u.pathname.includes("modtime")) {
      const [yy, mm, dd] = hoyMadrid();
      const hoy = Date.UTC(yy, mm - 1, dd);
      let meses = (yy - 2026) * 12 + (mm - 9);
      if (dd < 29) meses--;
      const dias = Math.round((hoy - Date.UTC(2026, 8 + meses, 29)) / 86400000);
      const m = meses + (meses === 1 ? " mes" : " meses");
      const d = dias + (dias === 1 ? " día" : " días");
      const sig = (Math.floor(meses / 6) + 1) * 6;
      const f = new Date(Date.UTC(2026, 8 + sig, 29));
      const fecha = f.getUTCDate() + "/" + (f.getUTCMonth() + 1) + "/" + f.getUTCFullYear();
      return txt("🛡️ AitorCrespo lleva " + m + " y " + d + " de moderador en el canal | Próximo aniversario de mod: " + fecha + " (" + sig + " meses)");
    }
    // !servidores
    if (u.pathname.includes("servidores")) {
      try {
        const r = await fetch("https://status.epicgames.com/api/v2/summary.json");
        const j = await r.json();
        const inc = (j.incidents || []).filter(i => /fortnite/i.test(i.name));
        if (!inc.length) return txt("Servidores de Fortnite: Epic no reporta incidencias ahora mismo ✅ Si te falla algo, puede ser tu conexión.");
        return txt("⚠️ Epic reporta: " + inc.map(i => i.name).join(" | "));
      } catch (e) {
        return txt("No he podido consultar el estado ahora. Míralo aquí: https://status.epicgames.com");
      }
    }

    // !cumple
    if (u.pathname.includes("cumple")) {
      const CUMPLE_MES = 6;
      const CUMPLE_DIA = 15;
      const [yy,mm,dd] = hoyMadrid();
      const hoyTs = Date.UTC(yy, mm-1, dd);
      let prox = Date.UTC(yy, CUMPLE_MES-1, CUMPLE_DIA);
      if (prox < hoyTs) prox = Date.UTC(yy+1, CUMPLE_MES-1, CUMPLE_DIA);
      const dias = Math.round((prox - hoyTs) / 86400000);
      if (dias === 0) return txt("🎂🎉 ¡¡HOY ES EL CUMPLEAÑOS DE DOBLE!! ¡Felicidades! 🎉🎂");
      if (dias === 1) return txt("🎂 ¡Mañana es el cumpleaños de DOBLE!");
      return txt("🎂 Faltan " + dias + " días para el cumpleaños de DOBLE");
    }
   const en = u.pathname.endsWith("en");
const soloFiestas = u.pathname.includes("fiestas");

    // Fecha de hoy en Madrid
    const [y,m,d] = new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"})
      .format(new Date()).split("-").map(Number);
    const dow = new Date(Date.UTC(y,m-1,d)).getUTCDay();

    // Festivos del año (fijos + móviles)
    const F = {...FESTIVOS};
    const P = pascua(y), DAY = 86400000;
    F[key(P-3*DAY)] = {es:"Jueves Santo", en:"Maundy Thursday"};
    F[key(P-2*DAY)] = {es:"Viernes Santo", en:"Good Friday", nac:1};
    F[key(P)]       = {es:"Domingo de Resurrección (Pascua)", en:"Easter Sunday"};
    const dm = new Date(Date.UTC(y,4,1)).getUTCDay();
    F["5-"+(1+(7-dm)%7)] = F["5-"+(1+(7-dm)%7)] || {es:"Día de la Madre", en:"Mother's Day (Spain)"};

    const fest = F[m+"-"+d];
    const fn = fest ? (en ? fest.en : fest.es) : "";
    const santo = (SANTOS[m-1] && SANTOS[m-1][d-1]) || "";

    let t = en
      ? `Today is ${DIA_EN[dow]}, ${MES_EN[m-1]} ${d}, ${y}`
      : `Hoy es ${DIA_ES[dow]}, ${d} de ${MES_ES[m-1]} de ${y}`;

    if (fn) t += ", " + fn;
    if (!soloFiestas && santo) {
      t += fn ? (en ? `. Saint's day: ${santo}` : `. Santoral: ${santo}`)
              : (en ? `. Saint's day: ${santo}` : `, día de ${santo}`);
    }
    return new Response(t, {headers:{"content-type":"text/plain; charset=utf-8"}});
  }
};
