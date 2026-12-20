// Birth cities, bundled with the site so a birthplace never has to be looked up online.
// Each entry: "City, Country|latitude|longitude|IANA time zone". Pick the nearest city if yours is not listed.
const RAW = `
Colombo, Sri Lanka|6.93|79.85|Asia/Colombo
Kandy, Sri Lanka|7.29|80.63|Asia/Colombo
Galle, Sri Lanka|6.05|80.22|Asia/Colombo
Jaffna, Sri Lanka|9.66|80.01|Asia/Colombo
Negombo, Sri Lanka|7.21|79.84|Asia/Colombo
Kurunegala, Sri Lanka|7.49|80.36|Asia/Colombo
Anuradhapura, Sri Lanka|8.31|80.40|Asia/Colombo
Matara, Sri Lanka|5.95|80.54|Asia/Colombo
Ratnapura, Sri Lanka|6.68|80.40|Asia/Colombo
Batticaloa, Sri Lanka|7.73|81.69|Asia/Colombo
Trincomalee, Sri Lanka|8.59|81.21|Asia/Colombo
Badulla, Sri Lanka|6.99|81.06|Asia/Colombo
Nuwara Eliya, Sri Lanka|6.95|80.79|Asia/Colombo
Gampaha, Sri Lanka|7.09|79.99|Asia/Colombo
Kalutara, Sri Lanka|6.58|79.96|Asia/Colombo
Moratuwa, Sri Lanka|6.77|79.88|Asia/Colombo
Mumbai, India|19.08|72.88|Asia/Kolkata
Delhi, India|28.61|77.21|Asia/Kolkata
Bengaluru, India|12.97|77.59|Asia/Kolkata
Chennai, India|13.08|80.27|Asia/Kolkata
Kolkata, India|22.57|88.36|Asia/Kolkata
Hyderabad, India|17.39|78.49|Asia/Kolkata
Pune, India|18.52|73.86|Asia/Kolkata
Ahmedabad, India|23.02|72.57|Asia/Kolkata
Jaipur, India|26.91|75.79|Asia/Kolkata
Lucknow, India|26.85|80.95|Asia/Kolkata
Kochi, India|9.93|76.27|Asia/Kolkata
Thiruvananthapuram, India|8.52|76.94|Asia/Kolkata
Madurai, India|9.93|78.12|Asia/Kolkata
Coimbatore, India|11.02|76.96|Asia/Kolkata
Goa, India|15.50|73.83|Asia/Kolkata
Chandigarh, India|30.73|76.78|Asia/Kolkata
Karachi, Pakistan|24.86|67.01|Asia/Karachi
Lahore, Pakistan|31.55|74.34|Asia/Karachi
Islamabad, Pakistan|33.68|73.05|Asia/Karachi
Dhaka, Bangladesh|23.81|90.41|Asia/Dhaka
Chittagong, Bangladesh|22.36|91.78|Asia/Dhaka
Kathmandu, Nepal|27.72|85.32|Asia/Kathmandu
Thimphu, Bhutan|27.47|89.64|Asia/Thimphu
Male, Maldives|4.18|73.51|Indian/Maldives
Kabul, Afghanistan|34.56|69.21|Asia/Kabul
Tehran, Iran|35.69|51.39|Asia/Tehran
Dubai, United Arab Emirates|25.20|55.27|Asia/Dubai
Abu Dhabi, United Arab Emirates|24.45|54.38|Asia/Dubai
Doha, Qatar|25.29|51.53|Asia/Qatar
Kuwait City, Kuwait|29.38|47.99|Asia/Kuwait
Riyadh, Saudi Arabia|24.71|46.68|Asia/Riyadh
Jeddah, Saudi Arabia|21.49|39.19|Asia/Riyadh
Muscat, Oman|23.59|58.41|Asia/Muscat
Manama, Bahrain|26.23|50.59|Asia/Bahrain
Baghdad, Iraq|33.32|44.36|Asia/Baghdad
Amman, Jordan|31.95|35.93|Asia/Amman
Beirut, Lebanon|33.89|35.50|Asia/Beirut
Jerusalem, Israel|31.77|35.21|Asia/Jerusalem
Tel Aviv, Israel|32.09|34.78|Asia/Jerusalem
Istanbul, Turkey|41.01|28.98|Europe/Istanbul
Ankara, Turkey|39.93|32.86|Europe/Istanbul
Tashkent, Uzbekistan|41.30|69.24|Asia/Tashkent
Almaty, Kazakhstan|43.24|76.89|Asia/Almaty
Bangkok, Thailand|13.76|100.50|Asia/Bangkok
Chiang Mai, Thailand|18.79|98.98|Asia/Bangkok
Singapore, Singapore|1.35|103.82|Asia/Singapore
Kuala Lumpur, Malaysia|3.14|101.69|Asia/Kuala_Lumpur
Penang, Malaysia|5.41|100.33|Asia/Kuala_Lumpur
Jakarta, Indonesia|-6.21|106.85|Asia/Jakarta
Surabaya, Indonesia|-7.25|112.75|Asia/Jakarta
Bali, Indonesia|-8.65|115.22|Asia/Makassar
Manila, Philippines|14.60|120.98|Asia/Manila
Cebu, Philippines|10.32|123.89|Asia/Manila
Ho Chi Minh City, Vietnam|10.82|106.63|Asia/Ho_Chi_Minh
Hanoi, Vietnam|21.03|105.85|Asia/Bangkok
Phnom Penh, Cambodia|11.56|104.92|Asia/Phnom_Penh
Yangon, Myanmar|16.87|96.20|Asia/Yangon
Hong Kong, China|22.32|114.17|Asia/Hong_Kong
Macau, China|22.20|113.54|Asia/Macau
Shanghai, China|31.23|121.47|Asia/Shanghai
Beijing, China|39.90|116.41|Asia/Shanghai
Guangzhou, China|23.13|113.26|Asia/Shanghai
Shenzhen, China|22.54|114.06|Asia/Shanghai
Chengdu, China|30.57|104.07|Asia/Shanghai
Taipei, Taiwan|25.03|121.57|Asia/Taipei
Seoul, South Korea|37.57|126.98|Asia/Seoul
Busan, South Korea|35.18|129.08|Asia/Seoul
Tokyo, Japan|35.68|139.69|Asia/Tokyo
Osaka, Japan|34.69|135.50|Asia/Tokyo
Kyoto, Japan|35.01|135.77|Asia/Tokyo
Sapporo, Japan|43.06|141.35|Asia/Tokyo
Ulaanbaatar, Mongolia|47.89|106.91|Asia/Ulaanbaatar
Sydney, Australia|-33.87|151.21|Australia/Sydney
Melbourne, Australia|-37.81|144.96|Australia/Melbourne
Brisbane, Australia|-27.47|153.03|Australia/Brisbane
Perth, Australia|-31.95|115.86|Australia/Perth
Adelaide, Australia|-34.93|138.60|Australia/Adelaide
Canberra, Australia|-35.28|149.13|Australia/Sydney
Hobart, Australia|-42.88|147.33|Australia/Hobart
Darwin, Australia|-12.46|130.84|Australia/Darwin
Gold Coast, Australia|-28.02|153.40|Australia/Brisbane
Auckland, New Zealand|-36.85|174.76|Pacific/Auckland
Wellington, New Zealand|-41.29|174.78|Pacific/Auckland
Christchurch, New Zealand|-43.53|172.64|Pacific/Auckland
Suva, Fiji|-18.14|178.44|Pacific/Fiji
Honolulu, United States|21.31|-157.86|Pacific/Honolulu
London, United Kingdom|51.51|-0.13|Europe/London
Manchester, United Kingdom|53.48|-2.24|Europe/London
Birmingham, United Kingdom|52.49|-1.89|Europe/London
Leeds, United Kingdom|53.80|-1.55|Europe/London
Liverpool, United Kingdom|53.41|-2.98|Europe/London
Bristol, United Kingdom|51.45|-2.59|Europe/London
Edinburgh, United Kingdom|55.95|-3.19|Europe/London
Glasgow, United Kingdom|55.86|-4.25|Europe/London
Cardiff, United Kingdom|51.48|-3.18|Europe/London
Belfast, United Kingdom|54.60|-5.93|Europe/London
Dublin, Ireland|53.35|-6.26|Europe/Dublin
Cork, Ireland|51.90|-8.47|Europe/Dublin
Paris, France|48.86|2.35|Europe/Paris
Lyon, France|45.76|4.84|Europe/Paris
Marseille, France|43.30|5.37|Europe/Paris
Nice, France|43.70|7.27|Europe/Paris
Bordeaux, France|44.84|-0.58|Europe/Paris
Brussels, Belgium|50.85|4.35|Europe/Brussels
Amsterdam, Netherlands|52.37|4.90|Europe/Amsterdam
Rotterdam, Netherlands|51.92|4.48|Europe/Amsterdam
Luxembourg, Luxembourg|49.61|6.13|Europe/Luxembourg
Berlin, Germany|52.52|13.40|Europe/Berlin
Hamburg, Germany|53.55|9.99|Europe/Berlin
Munich, Germany|48.14|11.58|Europe/Berlin
Frankfurt, Germany|50.11|8.68|Europe/Berlin
Cologne, Germany|50.94|6.96|Europe/Berlin
Stuttgart, Germany|48.78|9.18|Europe/Berlin
Zurich, Switzerland|47.38|8.54|Europe/Zurich
Geneva, Switzerland|46.20|6.14|Europe/Zurich
Vienna, Austria|48.21|16.37|Europe/Vienna
Prague, Czechia|50.08|14.44|Europe/Prague
Warsaw, Poland|52.23|21.01|Europe/Warsaw
Krakow, Poland|50.06|19.94|Europe/Warsaw
Budapest, Hungary|47.50|19.04|Europe/Budapest
Bratislava, Slovakia|48.15|17.11|Europe/Bratislava
Ljubljana, Slovenia|46.06|14.51|Europe/Ljubljana
Zagreb, Croatia|45.81|15.98|Europe/Zagreb
Belgrade, Serbia|44.79|20.45|Europe/Belgrade
Bucharest, Romania|44.43|26.10|Europe/Bucharest
Sofia, Bulgaria|42.70|23.32|Europe/Sofia
Athens, Greece|37.98|23.73|Europe/Athens
Thessaloniki, Greece|40.64|22.94|Europe/Athens
Nicosia, Cyprus|35.19|33.38|Asia/Nicosia
Valletta, Malta|35.90|14.51|Europe/Malta
Rome, Italy|41.90|12.50|Europe/Rome
Milan, Italy|45.46|9.19|Europe/Rome
Naples, Italy|40.85|14.27|Europe/Rome
Turin, Italy|45.07|7.69|Europe/Rome
Florence, Italy|43.77|11.26|Europe/Rome
Venice, Italy|45.44|12.32|Europe/Rome
Palermo, Italy|38.12|13.36|Europe/Rome
Madrid, Spain|40.42|-3.70|Europe/Madrid
Barcelona, Spain|41.39|2.17|Europe/Madrid
Valencia, Spain|39.47|-0.38|Europe/Madrid
Seville, Spain|37.39|-5.98|Europe/Madrid
Bilbao, Spain|43.26|-2.93|Europe/Madrid
Las Palmas, Spain|28.12|-15.44|Atlantic/Canary
Lisbon, Portugal|38.72|-9.14|Europe/Lisbon
Porto, Portugal|41.16|-8.63|Europe/Lisbon
Copenhagen, Denmark|55.68|12.57|Europe/Copenhagen
Oslo, Norway|59.91|10.75|Europe/Oslo
Bergen, Norway|60.39|5.32|Europe/Oslo
Stockholm, Sweden|59.33|18.07|Europe/Stockholm
Gothenburg, Sweden|57.71|11.97|Europe/Stockholm
Helsinki, Finland|60.17|24.94|Europe/Helsinki
Reykjavik, Iceland|64.15|-21.94|Atlantic/Reykjavik
Tallinn, Estonia|59.44|24.75|Europe/Tallinn
Riga, Latvia|56.95|24.11|Europe/Riga
Vilnius, Lithuania|54.69|25.28|Europe/Vilnius
Kyiv, Ukraine|50.45|30.52|Europe/Kyiv
Odesa, Ukraine|46.48|30.72|Europe/Kyiv
Minsk, Belarus|53.90|27.56|Europe/Minsk
Moscow, Russia|55.76|37.62|Europe/Moscow
Saint Petersburg, Russia|59.93|30.34|Europe/Moscow
Novosibirsk, Russia|55.01|82.93|Asia/Novosibirsk
Tbilisi, Georgia|41.72|44.79|Asia/Tbilisi
Yerevan, Armenia|40.18|44.51|Asia/Yerevan
Baku, Azerbaijan|40.41|49.87|Asia/Baku
Cairo, Egypt|30.04|31.24|Africa/Cairo
Alexandria, Egypt|31.20|29.92|Africa/Cairo
Casablanca, Morocco|33.57|-7.59|Africa/Casablanca
Marrakesh, Morocco|31.63|-7.98|Africa/Casablanca
Tunis, Tunisia|36.81|10.18|Africa/Tunis
Algiers, Algeria|36.75|3.06|Africa/Algiers
Lagos, Nigeria|6.52|3.38|Africa/Lagos
Abuja, Nigeria|9.08|7.40|Africa/Lagos
Accra, Ghana|5.60|-0.19|Africa/Accra
Dakar, Senegal|14.72|-17.47|Africa/Dakar
Abidjan, Ivory Coast|5.36|-4.01|Africa/Abidjan
Nairobi, Kenya|-1.29|36.82|Africa/Nairobi
Mombasa, Kenya|-4.04|39.67|Africa/Nairobi
Addis Ababa, Ethiopia|9.03|38.74|Africa/Addis_Ababa
Kampala, Uganda|0.35|32.58|Africa/Kampala
Dar es Salaam, Tanzania|-6.79|39.21|Africa/Dar_es_Salaam
Kigali, Rwanda|-1.94|30.06|Africa/Kigali
Kinshasa, DR Congo|-4.44|15.27|Africa/Kinshasa
Luanda, Angola|-8.84|13.23|Africa/Luanda
Lusaka, Zambia|-15.39|28.32|Africa/Lusaka
Harare, Zimbabwe|-17.83|31.05|Africa/Harare
Johannesburg, South Africa|-26.20|28.05|Africa/Johannesburg
Cape Town, South Africa|-33.92|18.42|Africa/Johannesburg
Durban, South Africa|-29.86|31.02|Africa/Johannesburg
Port Louis, Mauritius|-20.16|57.50|Indian/Mauritius
Antananarivo, Madagascar|-18.88|47.51|Indian/Antananarivo
New York, United States|40.71|-74.01|America/New_York
Boston, United States|42.36|-71.06|America/New_York
Philadelphia, United States|39.95|-75.17|America/New_York
Washington DC, United States|38.91|-77.04|America/New_York
Baltimore, United States|39.29|-76.61|America/New_York
Pittsburgh, United States|40.44|-80.00|America/New_York
Atlanta, United States|33.75|-84.39|America/New_York
Miami, United States|25.76|-80.19|America/New_York
Orlando, United States|28.54|-81.38|America/New_York
Tampa, United States|27.95|-82.46|America/New_York
Charlotte, United States|35.23|-80.84|America/New_York
Raleigh, United States|35.78|-78.64|America/New_York
Detroit, United States|42.33|-83.05|America/Detroit
Cleveland, United States|41.50|-81.69|America/New_York
Columbus, United States|39.96|-83.00|America/New_York
Indianapolis, United States|39.77|-86.16|America/Indiana/Indianapolis
Chicago, United States|41.88|-87.63|America/Chicago
Minneapolis, United States|44.98|-93.27|America/Chicago
St. Louis, United States|38.63|-90.20|America/Chicago
Kansas City, United States|39.10|-94.58|America/Chicago
Nashville, United States|36.16|-86.78|America/Chicago
Memphis, United States|35.15|-90.05|America/Chicago
New Orleans, United States|29.95|-90.07|America/Chicago
Houston, United States|29.76|-95.37|America/Chicago
Dallas, United States|32.78|-96.80|America/Chicago
Austin, United States|30.27|-97.74|America/Chicago
San Antonio, United States|29.42|-98.49|America/Chicago
Milwaukee, United States|43.04|-87.91|America/Chicago
Denver, United States|39.74|-104.99|America/Denver
Salt Lake City, United States|40.76|-111.89|America/Denver
Albuquerque, United States|35.08|-106.65|America/Denver
Phoenix, United States|33.45|-112.07|America/Phoenix
Las Vegas, United States|36.17|-115.14|America/Los_Angeles
Los Angeles, United States|34.05|-118.24|America/Los_Angeles
San Diego, United States|32.72|-117.16|America/Los_Angeles
San Francisco, United States|37.77|-122.42|America/Los_Angeles
San Jose, United States|37.34|-121.89|America/Los_Angeles
Sacramento, United States|38.58|-121.49|America/Los_Angeles
Portland, United States|45.52|-122.68|America/Los_Angeles
Seattle, United States|47.61|-122.33|America/Los_Angeles
Anchorage, United States|61.22|-149.90|America/Anchorage
Toronto, Canada|43.65|-79.38|America/Toronto
Ottawa, Canada|45.42|-75.70|America/Toronto
Montreal, Canada|45.50|-73.57|America/Toronto
Quebec City, Canada|46.81|-71.21|America/Toronto
Halifax, Canada|44.65|-63.57|America/Halifax
Winnipeg, Canada|49.90|-97.14|America/Winnipeg
Calgary, Canada|51.05|-114.07|America/Edmonton
Edmonton, Canada|53.55|-113.49|America/Edmonton
Vancouver, Canada|49.28|-123.12|America/Vancouver
Mexico City, Mexico|19.43|-99.13|America/Mexico_City
Guadalajara, Mexico|20.66|-103.35|America/Mexico_City
Monterrey, Mexico|25.69|-100.32|America/Monterrey
Cancun, Mexico|21.16|-86.85|America/Cancun
Tijuana, Mexico|32.51|-117.04|America/Tijuana
Guatemala City, Guatemala|14.63|-90.51|America/Guatemala
San Jose, Costa Rica|9.93|-84.08|America/Costa_Rica
Panama City, Panama|8.98|-79.52|America/Panama
Havana, Cuba|23.11|-82.37|America/Havana
San Juan, Puerto Rico|18.47|-66.11|America/Puerto_Rico
Santo Domingo, Dominican Republic|18.49|-69.93|America/Santo_Domingo
Kingston, Jamaica|18.00|-76.79|America/Jamaica
Port of Spain, Trinidad and Tobago|10.66|-61.51|America/Port_of_Spain
Bogota, Colombia|4.71|-74.07|America/Bogota
Medellin, Colombia|6.24|-75.58|America/Bogota
Caracas, Venezuela|10.48|-66.90|America/Caracas
Quito, Ecuador|-0.18|-78.47|America/Guayaquil
Lima, Peru|-12.05|-77.04|America/Lima
La Paz, Bolivia|-16.49|-68.12|America/La_Paz
Santiago, Chile|-33.45|-70.67|America/Santiago
Buenos Aires, Argentina|-34.60|-58.38|America/Argentina/Buenos_Aires
Cordoba, Argentina|-31.42|-64.18|America/Argentina/Cordoba
Montevideo, Uruguay|-34.90|-56.16|America/Montevideo
Asuncion, Paraguay|-25.26|-57.58|America/Asuncion
Sao Paulo, Brazil|-23.55|-46.63|America/Sao_Paulo
Rio de Janeiro, Brazil|-22.91|-43.17|America/Sao_Paulo
Brasilia, Brazil|-15.79|-47.88|America/Sao_Paulo
Salvador, Brazil|-12.97|-38.50|America/Bahia
Recife, Brazil|-8.05|-34.88|America/Recife
Fortaleza, Brazil|-3.73|-38.53|America/Fortaleza
Manaus, Brazil|-3.12|-60.02|America/Manaus
Porto Alegre, Brazil|-30.03|-51.23|America/Sao_Paulo
`;

export interface City { name: string; lat: number; lon: number; tz: string }

export const CITIES: City[] = RAW.trim().split("\n").map((line) => {
  const [name, lat, lon, tz] = line.split("|");
  return { name, lat: Number(lat), lon: Number(lon), tz };
});

export const findCity = (name?: string) => {
  if (!name) return null;
  const q = name.trim().toLowerCase().replace(/\s+/g, " ");
  if (!q) return null;
  // Exact "City, Country" first, then just the city name ("colombo"), then a unique start ("nuwara").
  const exact = CITIES.find((c) => c.name.toLowerCase() === q);
  if (exact) return exact;
  const city = q.split(",")[0].trim();
  const byCity = CITIES.filter((c) => c.name.toLowerCase().split(",")[0] === city);
  if (byCity.length) return byCity[0];
  const starts = CITIES.filter((c) => c.name.toLowerCase().startsWith(city));
  return starts.length === 1 ? starts[0] : null;
};
