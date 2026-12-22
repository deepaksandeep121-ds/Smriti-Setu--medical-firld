import { LanguageOption, MemoryVaultItem, MedicationReminder, NERState } from '../types';
import { ALL_INDIAN_LANGUAGES } from '../utils/i18n';
import nerTeaLandscapeImg from '../assets/images/ner_tea_landscape_1787766873557.jpg';
import elderFamilyMomentImg from '../assets/images/elder_family_moment_1787766896119.jpg';
import meghalayaRootBridgeImg from '../assets/images/meghalaya_root_bridge_1787766917519.jpg';
import tawangMonasteryImg from '../assets/images/tawang_monastery_1787766935366.jpg';

export const APP_IMAGES = {
  teaLandscape: nerTeaLandscapeImg,
  elderFamily: elderFamilyMomentImg,
  rootBridge: meghalayaRootBridgeImg,
  tawangMonastery: tawangMonasteryImg,
};

export const SUPPORTED_LANGUAGES: LanguageOption[] = ALL_INDIAN_LANGUAGES;

export const NER_STATES_INFO: Record<NERState, {
  capital: string;
  majorCities: string[];
  keyFestivals: string[];
  culturalSymbols: string[];
  landmarks: string[];
  traditionalGreetings: string;
  reminiscenceTheme: string;
}> = {
  // --- North East States ---
  'Assam': {
    capital: 'Dispur (Guwahati)',
    majorCities: ['Guwahati', 'Jorhat', 'Dibrugarh', 'Silchar', 'Tezpur', 'Nagaon'],
    keyFestivals: ['Rongali Bihu', 'Bhogali Bihu', 'Kati Bihu', 'Ambubachi Mela'],
    culturalSymbols: ['Gamosa (Woven Silk Scarf)', 'Jaapi (Woven Sun Hat)', 'One-horned Rhinoceros', 'Muga Golden Silk', 'Dhol & Pepa (Flute & Drum)'],
    landmarks: ['Kaziranga National Park', 'Majuli River Island', 'Kamakhya Temple', 'Saraighat Bridge on Brahmaputra'],
    traditionalGreetings: 'Namaskar / How are you doing?',
    reminiscenceTheme: 'Fragrant tea gardens of Jorhat, river ghats of Brahmaputra, and joyful Bihu dances in spring.'
  },
  'Meghalaya': {
    capital: 'Shillong',
    majorCities: ['Shillong', 'Tura', 'Jowai', 'Nongstoin', 'Cherrapunji (Sohra)'],
    keyFestivals: ['Shad Suk Mynsiem', 'Nongkrem Dance', 'Wangala Hundred Drums Festival', 'Behdienkhlam'],
    culturalSymbols: ['Living Root Bridges', 'Khasi Traditional Attire (Jainsem)', 'Garo Wangala Drums', 'Pine Cones'],
    landmarks: ['Umiam Lake', 'Nohkalikai Falls', 'Mawlynnong Clean Village', 'Ward\'s Lake Shillong'],
    traditionalGreetings: 'Kumno (Hello) / Warm Greetings',
    reminiscenceTheme: 'Misty pine hills, soothing morning drizzles in Sohra, and melody of traditional string instruments.'
  },
  'Manipur': {
    capital: 'Imphal',
    majorCities: ['Imphal', 'Churachandpur', 'Thoubal', 'Bishnupur', 'Ukhrul'],
    keyFestivals: ['Yaoshang', 'Lai Haraoba', 'Sangai Festival', 'Ningol Chakouba', 'Kut'],
    culturalSymbols: ['Sangai Brow-antlered Deer', 'Pena string instrument', 'Pung Cholom drum', 'Phanek attire'],
    landmarks: ['Loktak Floating Lake & Keibul Lamjao', 'Kangla Fort', 'Govindajee Temple', 'Ima Keithel (Mother\'s Market)'],
    traditionalGreetings: 'Khurumjari (Warm Greetings)',
    reminiscenceTheme: 'Graceful Ras Leela dances, vibrant morning flowers at Ima Keithel market, and sunset over Loktak Lake.'
  },
  'Nagaland': {
    capital: 'Kohima',
    majorCities: ['Kohima', 'Dimapur', 'Mokokchung', 'Mon', 'Wokha', 'Tuensang'],
    keyFestivals: ['Hornbill Festival', 'Moatsu', 'Sekrenyi', 'Tokhu Emong', 'Aoleang'],
    culturalSymbols: ['Great Indian Hornbill', 'Naga Shawls & Weaves', 'Log Drums', 'Bamboo Architecture'],
    landmarks: ['Dzukou Valley', 'Kohima War Memorial', 'Kisama Heritage Village', 'Shilloi Lake'],
    traditionalGreetings: 'Welcome & Greetings',
    reminiscenceTheme: 'Warm communal hearth fires in the hills, crisp mountain air, and celebratory folk choir songs.'
  },
  'Mizoram': {
    capital: 'Aizawl',
    majorCities: ['Aizawl', 'Lunglei', 'Champhai', 'Serchhip', 'Kolasib'],
    keyFestivals: ['Chapchar Kut', 'Mim Kut', 'Pawl Kut', 'Thalfavang Kut'],
    culturalSymbols: ['Cheraw Bamboo Dance', 'Puan traditional weave', 'Bamboo Flute', 'Hills of Aizawl'],
    landmarks: ['Tamdil Lake', 'Reiek Tlang Peak', 'Solomon\'s Temple Aizawl', 'Vantawng Falls'],
    traditionalGreetings: 'Chibai (Warm Greetings) / Are you doing well?',
    reminiscenceTheme: 'Rhythmic tapping of Cheraw bamboos, church choral chimes echoing in mountain valleys.'
  },
  'Arunachal Pradesh': {
    capital: 'Itanagar',
    majorCities: ['Itanagar', 'Tawang', 'Pasighat', 'Ziro', 'Bomdila', 'Tezu'],
    keyFestivals: ['Losar', 'Nyokum', 'Dree Festival', 'Siang River Festival', 'Torgya'],
    culturalSymbols: ['Hornbill Headdress', 'Monpa Wooden Masks', 'Thangka Paintings', 'Blue Vanda Orchids'],
    landmarks: ['Tawang Monastery', 'Ziro Pine Valley', 'Sela Pass & Lake', 'Namdapha National Park'],
    traditionalGreetings: 'Tashi Delek / Namaste',
    reminiscenceTheme: 'Snowy Himalayan peaks, serene chanting bells of Tawang Monastery, and golden pine forests of Ziro.'
  },
  'Tripura': {
    capital: 'Agartala',
    majorCities: ['Agartala', 'Dharmanagar', 'Udaipur', 'Kailashahar', 'Belonia'],
    keyFestivals: ['Kharchi Puja', 'Garia Puja', 'Neermahal Water Festival', 'Pous Sankranti Mela'],
    culturalSymbols: ['Bamboo & Cane Craft', 'Risa traditional weave', 'Fourteen Gods Iconography', 'Lotus flowers'],
    landmarks: ['Ujjayanta Palace', 'Neermahal Water Palace', 'Unakoti Rock Carvings', 'Tripura Sundari Temple'],
    traditionalGreetings: 'Nomoshkar / Khulumkha (Greetings)',
    reminiscenceTheme: 'Serene lakeside reflection of Neermahal palace, ancient stone carvings of Unakoti, and artisan cane weaving.'
  },
  'Sikkim': {
    capital: 'Gangtok',
    majorCities: ['Gangtok', 'Namchi', 'Gyalshing', 'Mangan', 'Ravangla', 'Pelling'],
    keyFestivals: ['Losar', 'Lhabab Duchen', 'Pang Lhabsol', 'Saga Dawa', 'Bhumchu'],
    culturalSymbols: ['Kanchenjunga Peak', 'Noble Orchid', 'Prayer Flags', 'Singhi Chham (Snow Lion Dance)'],
    landmarks: ['Rumtek Monastery', 'Tsomgo Glacial Lake', 'Nathula Pass', 'Buddha Park of Ravangla'],
    traditionalGreetings: 'Kuzuzangpo / Tashi Delek / Namaste',
    reminiscenceTheme: 'Majestic morning view of Mount Kanchenjunga, fluttering colorful prayer flags in the mountain wind.'
  },

  // --- Southern India ---
  'Andhra Pradesh': {
    capital: 'Amaravati / Visakhapatnam',
    majorCities: ['Visakhapatnam', 'Vijayawada', 'Tirupati', 'Guntur', 'Kakinada', 'Nellore'],
    keyFestivals: ['Sankranti', 'Ugadi', 'Tirupati Brahmotsavam', 'Atla Tadde'],
    culturalSymbols: ['Kalamkari Art', 'Kuchipudi Dance', 'Pootharekulu sweet', 'Kondapalli Toys'],
    landmarks: ['Tirumala Venkateswara Temple', 'Araku Valley', 'Borra Caves', 'Lepakshi Temple'],
    traditionalGreetings: 'Namaskaram / How are you doing?',
    reminiscenceTheme: 'Serene temple bells of Tirumala, morning coffee aroma in Araku Valley, and harvest kites during Sankranti.'
  },
  'Telangana': {
    capital: 'Hyderabad',
    majorCities: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam'],
    keyFestivals: ['Bathukamma', 'Bonalu', 'Sankranti', 'Ramadan / Eid', 'Ugadi'],
    culturalSymbols: ['Bathukamma Flower Stacks', 'Pochampally Ikat Silk', 'Hyderabadi Pearls', 'Bidriware'],
    landmarks: ['Charminar', 'Golconda Fort', 'Ramappa Temple (UNESCO)', 'Thousand Pillar Temple'],
    traditionalGreetings: 'Namaste / Hope you are doing well / Salam',
    reminiscenceTheme: 'Joyous floral songs of Bathukamma, evening breeze near Hussain Sagar, and historic arches of Charminar.'
  },
  'Tamil Nadu': {
    capital: 'Chennai',
    majorCities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Thanjavur'],
    keyFestivals: ['Pongal', 'Tamil New Year (Puthandu)', 'Margazhi Music Festival', 'Karthigai Deepam'],
    culturalSymbols: ['Kanchipuram Silk', 'Bharatanatyam', 'Traditional Filter Coffee', 'Thanjavur Paintings'],
    landmarks: ['Meenakshi Amman Temple Madurai', 'Brihadisvara Temple Thanjavur', 'Marina Beach', 'Nilgiri Mountain Railway'],
    traditionalGreetings: 'Vanakkam / How are you doing?',
    reminiscenceTheme: 'Rich fragrance of morning filter coffee, divine chants in temple corridors, and soulful Carnatic veena melodies.'
  },
  'Karnataka': {
    capital: 'Bengaluru',
    majorCities: ['Bengaluru', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru', 'Belagavi', 'Shivamogga'],
    keyFestivals: ['Mysuru Dasara', 'Ugadi', 'Kambala', 'Gowri Habba', 'Karaga'],
    culturalSymbols: ['Mysore Silk & Sandalwood', 'Yakshagana Dance-Drama', 'Channapatna Wooden Toys', 'Filter Kaapi'],
    landmarks: ['Mysore Palace', 'Hampi Ruins (UNESCO)', 'Gokarna Beach', 'Coorg Coffee Hills'],
    traditionalGreetings: 'Namaskara / How are you?',
    reminiscenceTheme: 'Illuminated Mysore Palace during Dasara, misty morning walks in Coorg plantations, and sweet Mysore Pak.'
  },
  'Kerala': {
    capital: 'Thiruvananthapuram',
    majorCities: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Alappuzha'],
    keyFestivals: ['Onam', 'Vishu', 'Thrissur Pooram', 'Attukal Pongala'],
    culturalSymbols: ['Kathakali Dance', 'Kasavu Gold-bordered Saree', 'Nilavilakku Brass Lamp', 'Coconut Palm Backwaters'],
    landmarks: ['Alappuzha Houseboats & Backwaters', 'Munnar Tea Hills', 'Padmanabhaswamy Temple', 'Fort Kochi'],
    traditionalGreetings: 'Namaskaram / Hope you are well',
    reminiscenceTheme: 'Gentle ripples of backwater houseboats, rhythmic drums of Thrissur Pooram, and delicious Onasadya feast.'
  },

  // --- Western India ---
  'Maharashtra': {
    capital: 'Mumbai',
    majorCities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad (Chhatrapati Sambhajinagar)', 'Kolhapur'],
    keyFestivals: ['Ganeshotsav', 'Gudi Padwa', 'Diwali', 'Makar Sankranti', 'Palkhi Wari'],
    culturalSymbols: ['Paithani Silk Saree', 'Dhol Tasha Troupe', 'Warli Painting', 'Modak sweet'],
    landmarks: ['Gateway of India', 'Ajanta & Ellora Caves', 'Shirdi Sai Temple', 'Mahabaleshwar Hills'],
    traditionalGreetings: 'Namaskar / How are you?',
    reminiscenceTheme: 'Resonant dhol-tasha beats welcoming Lord Ganesha, soothing sea breeze at Marine Drive, and hot Puran Poli.'
  },
  'Gujarat': {
    capital: 'Gandhinagar',
    majorCities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Bhuj'],
    keyFestivals: ['Navratri Garba', 'Uttarayan (Kite Festival)', 'Janmashtami', 'Rann Utsav'],
    culturalSymbols: ['Bandhani & Patola Silk', 'Garba & Dandiya Raas', 'Kutchi Embroidery', 'Dhokla & Fafda'],
    landmarks: ['Statue of Unity', 'Rann of Kutch White Desert', 'Somnath Temple', 'Gir Lion Sanctuary'],
    traditionalGreetings: 'Namaste / How are you? / Jai Shri Krishna',
    reminiscenceTheme: 'Twirling colorful skirts during Navratri Garba nights, sky filled with vibrant kites during Uttarayan, and sweet jalebis.'
  },
  'Goa': {
    capital: 'Panaji',
    majorCities: ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda'],
    keyFestivals: ['Shigmo', 'Goa Carnival', 'Feast of St. Francis Xavier', 'Sao Joao'],
    culturalSymbols: ['Ghumot percussion', 'Kunbi saree', 'Cashew Feni & Bebinca', 'Portuguese colonial architecture'],
    landmarks: ['Basilica of Bom Jesus', 'Dudhsagar Falls', 'Calangute & Palolem Beaches', 'Fort Aguada'],
    traditionalGreetings: 'Dev Borem Korum (Blessings) / Namaskar',
    reminiscenceTheme: 'Golden sunsets over Arabian Sea, church bells ringing over peaceful coconut groves, and delicious Bebinca.'
  },

  // --- Northern & Central India ---
  'Uttar Pradesh': {
    capital: 'Lucknow',
    majorCities: ['Lucknow', 'Varanasi', 'Kanpur', 'Agra', 'Prayagraj', 'Ayodhya', 'Mathura'],
    keyFestivals: ['Dev Deepawali Varanasi', 'Diwali', 'Holi in Mathura-Vrindavan', 'Kumbh Mela', 'Eid'],
    culturalSymbols: ['Chikankari Embroidery', 'Kathak Classical Dance', 'Brassware of Moradabad', 'Ganga Aarti Diyas'],
    landmarks: ['Kashi Vishwanath & Varanasi Ghats', 'Taj Mahal Agra', 'Ram Mandir Ayodhya', 'Triveni Sangam Prayagraj'],
    traditionalGreetings: 'Namaste / Pranam / Adaab',
    reminiscenceTheme: 'Golden evening Ganga Aarti at Dashashwamedh Ghat, sweet aroma of Malaiyyo, and soft notes of shehnai.'
  },
  'Madhya Pradesh': {
    capital: 'Bhopal',
    majorCities: ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar'],
    keyFestivals: ['Khajuraho Dance Festival', 'Ujjain Simhastha Kumbh', 'Lokrang', 'Tansen Music Festival'],
    culturalSymbols: ['Chanderi & Maheshwari Handloom', 'Gond Tribal Art', 'Bagh Print', 'Poha Jalebi'],
    landmarks: ['Mahakaleshwar Jyotirlinga Ujjain', 'Khajuraho Temples', 'Sanchi Stupa (UNESCO)', 'Bhedaghat Marble Rocks'],
    traditionalGreetings: 'Namaste / Jai Shree Mahakal',
    reminiscenceTheme: 'Sacred Bhasma Aarti at Ujjain, morning walk around Upper Lake Bhopal, and heritage weaves of Maheshwar.'
  },
  'Bihar': {
    capital: 'Patna',
    majorCities: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia'],
    keyFestivals: ['Chhath Puja', 'Sama Chakeva', 'Shravani Mela', 'Makar Sankranti'],
    culturalSymbols: ['Madhubani Painting', 'Bhagalpuri Tussar Silk', 'Litti Chokha', 'Thekua Prasad'],
    landmarks: ['Mahabodhi Temple Bodh Gaya', 'Nalanda Ancient University Ruins', 'Vishnupad Temple Gaya', 'Golghar Patna'],
    traditionalGreetings: 'Pranam / How are you doing? / Namaste',
    reminiscenceTheme: 'Devotional hymns sung at river ghats during sunset Chhath Puja, and serene meditation under the Bodhi Tree.'
  },
  'Rajasthan': {
    capital: 'Jaipur',
    majorCities: ['Jaipur', 'Jodhpur', 'Udaipur', 'Bikaner', 'Kota', 'Ajmer', 'Jaisalmer'],
    keyFestivals: ['Pushkar Camel Fair', 'Desert Festival Jaisalmer', 'Teej', 'Gangaur', 'Diwali'],
    culturalSymbols: ['Ghoomar Dance', 'Bandhani & Leheriya Turbans', 'Blue Pottery', 'Dal Baati Churma', 'Ravanahatha Stringed Instrument'],
    landmarks: ['Hawa Mahal & Amber Fort Jaipur', 'Lake Palace Udaipur', 'Mehrangarh Fort Jodhpur', 'Golden Fort Jaisalmer'],
    traditionalGreetings: 'Khamma Ghani / Ram Ram Sa',
    reminiscenceTheme: 'Golden desert sands glowing under starry skies, folk melodies on the Ravanahatha, and grand royal courtyards.'
  },
  'Punjab': {
    capital: 'Chandigarh',
    majorCities: ['Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali'],
    keyFestivals: ['Baisakhi', 'Lohri', 'Gurpurab', 'Hola Mohalla', 'Teeyan'],
    culturalSymbols: ['Bhangra & Giddha', 'Phulkari Embroidery', 'Dhol Drum', 'Sarson da Saag & Makki di Roti'],
    landmarks: ['Golden Temple (Sri Harmandir Sahib)', 'Wagah Border', 'Jallianwala Bagh', 'Qila Mubarak Patiala'],
    traditionalGreetings: 'Sat Sri Akal / How are you?',
    reminiscenceTheme: 'Soulful Gurbani kirtan echoing across the holy Amrit Sarovar at sunrise, and lush green mustard fields.'
  },
  'Haryana': {
    capital: 'Chandigarh',
    majorCities: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Karnal', 'Kurukshetra'],
    keyFestivals: ['Surajkund International Crafts Mela', 'Gugga Navami', 'Baisakhi', 'Teej'],
    culturalSymbols: ['Haryanvi Hookah & Chopal', 'Handloom Durries', 'Desi Ghee & Lassi', 'Folk Saang Theatre'],
    landmarks: ['Brahma Sarovar Kurukshetra', 'Surajkund Lake', 'Yadavindra Gardens Pinjore', 'Sultanpur Bird Sanctuary'],
    traditionalGreetings: 'Ram Ram Ji / Namaste',
    reminiscenceTheme: 'Warm chopal discussions under the banyan tree, earthen cups of fresh sweet lassi, and Kurukshetra morning walks.'
  },
  'Himachal Pradesh': {
    capital: 'Shimla (Summer) / Dharamshala (Winter)',
    majorCities: ['Shimla', 'Dharamshala', 'Mandi', 'Solan', 'Kullu', 'Manali'],
    keyFestivals: ['Kullu Dussehra', 'Minjar Mela', 'Shivratri of Mandi', 'Losar'],
    culturalSymbols: ['Kullu & Kinnauri Woolen Caps', 'Himachali Nati Folk Dance', 'Chamba Rumal', 'Apple Orchards'],
    landmarks: ['Rohtang Pass & Solang Valley', 'Ridge of Shimla & Christ Church', 'Dalai Lama Temple McLeodGanj', 'Hadimba Temple Manali'],
    traditionalGreetings: 'Namaste / Julley / Warm Mountain Greetings',
    reminiscenceTheme: 'Fragrant pine breezes in Shimla, snow-dusted Dhauladhar ranges, and warm cups of spiced mountain tea.'
  },
  'Uttarakhand': {
    capital: 'Dehradun (Winter) / Gairsain (Summer)',
    majorCities: ['Dehradun', 'Haridwar', 'Rishikesh', 'Haldwani', 'Nainital', 'Almora'],
    keyFestivals: ['Ganga Dussehra', 'Kumbh Mela Haridwar', 'Kumaoni Holi', 'Phool Dei', 'Harela'],
    culturalSymbols: ['Aipan Art', 'Brahma Kamal flower', 'Garhwali & Kumaoni Jhora Chanchari Dance', 'Bal Mithai'],
    landmarks: ['Badrinath & Kedarnath Temples', 'Har Ki Pauri Haridwar', 'Rishikesh Laxman Jhula', 'Naini Lake'],
    traditionalGreetings: 'Pranam / Namaste / Warm Greetings',
    reminiscenceTheme: 'Sacred evening bells ringing at Har Ki Pauri on the Holy Ganga, and magnificent Himalayan snow peaks.'
  },
  'Odisha': {
    capital: 'Bhubaneswar',
    majorCities: ['Bhubaneswar', 'Cuttack', 'Puri', 'Rourkela', 'Sambalpur', 'Berhampur'],
    keyFestivals: ['Ratha Yatra Puri', 'Raja Parba', 'Durga Puja Cuttack', 'Bali Yatra', 'Konark Dance Festival'],
    culturalSymbols: ['Odissi Classical Dance', 'Pattachitra Scroll Painting', 'Sambalpuri Ikat Weave', 'Chhena Poda sweet'],
    landmarks: ['Jagannath Temple Puri', 'Sun Temple Konark (UNESCO)', 'Lingaraj Temple Bhubaneswar', 'Chilika Lake'],
    traditionalGreetings: 'Jai Jagannath / Namaskar',
    reminiscenceTheme: 'Magnificent chariot procession of Lord Jagannath in Puri, ocean breeze along Chandrabhaga beach, and sweet Chhena Poda.'
  },
  'West Bengal': {
    capital: 'Kolkata',
    majorCities: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol', 'Darjeeling'],
    keyFestivals: ['Durga Puja (UNESCO Heritage)', 'Poila Boishakh', 'Kali Puja', 'Saraswati Puja', 'Rabindra Jayanti'],
    culturalSymbols: ['Dhak Drum & Dhunuchi Dance', 'Baluchari & Jamdani Saree', 'Rabindra Sangeet', 'Rosogolla & Sandesh'],
    landmarks: ['Victoria Memorial Kolkata', 'Howrah Bridge', 'Dakshineswar Kali Temple', 'Darjeeling Himalayan Toy Train'],
    traditionalGreetings: 'Nomoshkar / How are you doing?',
    reminiscenceTheme: 'The thunderous rhythm of Dhak drums during Durga Puja, soothing strains of Rabindra Sangeet, and morning walks along the Hooghly.'
  },
  'Jharkhand': {
    capital: 'Ranchi',
    majorCities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh'],
    keyFestivals: ['Sarhul', 'Karma Festival', 'Sohrai', 'Chhath Puja', 'Shravani Mela Deoghar'],
    culturalSymbols: ['Sohrai & Khovar Painting', 'Chhau Dance', 'Tribal Flutes (Mandar & Nagara)', 'Sal Tree Blossom'],
    landmarks: ['Baidyanath Dham Deoghar (Jyotirlinga)', 'Hundru & Jonha Waterfalls', 'Parasnath Hill', 'Betla National Park'],
    traditionalGreetings: 'Johar / Pranam',
    reminiscenceTheme: 'The sacred sound of Mandar drums under blooming Sal forests during Sarhul, and refreshing mist of Hundru Falls.'
  },
  'Chhattisgarh': {
    capital: 'Raipur',
    majorCities: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Jagdalpur (Bastar)', 'Rajnandgaon'],
    keyFestivals: ['Bastar Dussehra (75-day festival)', 'Hareli', 'Pola', 'Madai Festival', 'Rajim Kumbh'],
    culturalSymbols: ['Dhokra Bell-metal Craft', 'Bastar Wooden Crafts', 'Panthi & Karma Dance', 'Kosa Silk'],
    landmarks: ['Chitrakote Falls (Niagara of India)', 'Tirathgarh Falls', 'Bhoramdeo Temple', 'Danteshwari Temple Dantewada'],
    traditionalGreetings: 'Jai Johar / Ram Ram',
    reminiscenceTheme: 'Spectacular thunder of Chitrakote waterfalls, artisan bells ringing in Bastar craft villages, and peaceful forest retreats.'
  },

  // --- Union Territories ---
  'Delhi (NCT)': {
    capital: 'New Delhi',
    majorCities: ['New Delhi', 'Old Delhi', 'Dwarka', 'Rohini', 'Saket'],
    keyFestivals: ['Diwali', 'Independence Day / Republic Day', 'Eid', 'Holi', 'Phool Walon Ki Sair'],
    culturalSymbols: ['Dilli ki Chaat & Mughlai Cuisine', 'India Gate Eternal Flame', 'Heritage Mehrauli Monuments'],
    landmarks: ['India Gate', 'Red Fort & Jama Masjid', 'Qutub Minar', 'Lotus Temple', 'Akshardham Temple'],
    traditionalGreetings: 'Namaste / Adaab / Sat Sri Akal',
    reminiscenceTheme: 'Morning strolls in the lush gardens of Lodhi Garden, aroma of hot parathas in Chandni Chowk, and the grandeur of India Gate.'
  },
  'Jammu and Kashmir': {
    capital: 'Srinagar (Summer) / Jammu (Winter)',
    majorCities: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur', 'Gulmarg'],
    keyFestivals: ['Herath (Maha Shivratri)', 'Tulip Festival', 'Eid', 'Baisakhi', 'Navreh'],
    culturalSymbols: ['Pashmina Shawl & Kashmiri Paper Mache', 'Kashmiri Kahwa Green Tea & Samovar', 'Shikara Boat & Chinar Leaf', 'Santoor'],
    landmarks: ['Dal Lake & Mughal Gardens', 'Vaishno Devi Shrine Katra', 'Gulmarg Meadow of Flowers', 'Pahalgam Valley'],
    traditionalGreetings: 'Adaab / Namaste / As-salamu alaykum',
    reminiscenceTheme: 'Gliding peacefully on a wooden Shikara across Dal Lake at sunrise, and sipping hot saffron Kahwa with almonds.'
  },
  'Ladakh': {
    capital: 'Leh',
    majorCities: ['Leh', 'Kargil', 'Diskit (Nubra)', 'Padum (Zanskar)'],
    keyFestivals: ['Hemis Festival', 'Losar', 'Ladakh Festival', 'Saka Dawa'],
    culturalSymbols: ['Prayer Wheels & Mani Stones', 'Double-humped Bactrian Camel', 'Thangka Silk Scrolls', 'Butter Tea (Gur Gur Chai)'],
    landmarks: ['Pangong Tso Glacial Lake', 'Hemis & Thiksey Monasteries', 'Nubra Valley Sand Dunes', 'Magnetic Hill'],
    traditionalGreetings: 'Julley (Greetings & Blessings)',
    reminiscenceTheme: 'Crystalline sapphire blue of Pangong Tso, spinning prayer wheels echoing blessings across high mountain passes.'
  },
  'Chandigarh': {
    capital: 'Chandigarh',
    majorCities: ['Chandigarh (Sectors 1-60)'],
    keyFestivals: ['Rose Festival', 'Baisakhi', 'Teej', 'Chandigarh Carnival'],
    culturalSymbols: ['Open Hand Monument', 'Rock Garden Sculptures', 'Clean Tree-lined Avenues'],
    landmarks: ['Rock Garden of Nek Chand', 'Sukhna Lake', 'Zakir Hussain Rose Garden', 'Capitol Complex (UNESCO)'],
    traditionalGreetings: 'Sat Sri Akal / Namaste / Hello',
    reminiscenceTheme: 'Peaceful morning walks around Sukhna Lake with migrating birds and the fragrance of blossoming roses.'
  },
  'Puducherry': {
    capital: 'Puducherry',
    majorCities: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'],
    keyFestivals: ['Bastille Day', 'Pongal', 'Sri Aurobindo Birth Anniversary', 'Villianur Temple Car Festival'],
    culturalSymbols: ['French Colonial Yellow Villas', 'Handmade Paper & Pottery', 'Matrimandir Golden Dome', 'Croissants & Filter Coffee'],
    landmarks: ['Promenade Beach', 'Auroville & Matrimandir', 'Sri Aurobindo Ashram', 'French Quarter (White Town)'],
    traditionalGreetings: 'Vanakkam / Bonjour / Namaste',
    reminiscenceTheme: 'Gentle morning ocean breeze along the Promenade, cycling through quiet French quarters, and meditation at Matrimandir.'
  },
  'Andaman and Nicobar Islands': {
    capital: 'Port Blair',
    majorCities: ['Port Blair', 'Havelock (Swaraj Dweep)', 'Neil Island (Shaheed Dweep)', 'Diglipur'],
    keyFestivals: ['Island Tourism Festival', 'Subhash Mela', 'Diwali', 'Christmas', 'Panguni Uthiram'],
    culturalSymbols: ['Dugong (Sea Cow)', 'Padauk Wood Art', 'Coral Reefs & Seashell Crafts'],
    landmarks: ['Cellular Jail National Memorial', 'Radhanagar Beach Havelock', 'Ross Island (Netaji Subhash Chandra Bose Dweep)', 'Baratang Caves'],
    traditionalGreetings: 'Namaste / Vanakkam / Nomoshkar',
    reminiscenceTheme: 'Crystal turquoise waters of Radhanagar beach, gentle ocean waves, and the eternal light at Cellular Jail.'
  },
  'Dadra and Nagar Haveli and Daman and Diu': {
    capital: 'Daman',
    majorCities: ['Silvassa', 'Daman', 'Diu'],
    keyFestivals: ['Nariyal Poornima', 'Tarpa Dance Festival', 'Christmas', 'Garba'],
    culturalSymbols: ['Tarpa Folk Instrument', 'Warli Tribal Art', 'Portuguese Forts & Sea Walls'],
    landmarks: ['Diu Fort & Naida Caves', 'Devka & Jampore Beaches Daman', 'Dudhni Lake Silvassa', 'St. Paul\'s Church'],
    traditionalGreetings: 'Namaste / Kem Chho / Jai Jinendra',
    reminiscenceTheme: 'Rhythmic music of the Tarpa horn during village moonlight dances, and cool sea breeze along Daman fort.'
  },
  'Lakshadweep': {
    capital: 'Kavaratti',
    majorCities: ['Kavaratti', 'Agatti', 'Minicoy', 'Andrott', 'Kalpeni'],
    keyFestivals: ['Eid-ul-Fitr', 'Milad-un-Nabi', 'Bakrid'],
    culturalSymbols: ['Kolkali Folk Dance', 'Parichakali Shield Dance', 'Coconut & Coral Lagoon Heritage'],
    landmarks: ['Agatti Island Lagoon', 'Kavaratti Marine Aquarium & Lighthouse', 'Minicoy Lighthouse', 'Bangaram Atoll'],
    traditionalGreetings: 'As-salamu alaykum / Namaskaram',
    reminiscenceTheme: 'Glittering crystal turquoise lagoons with vibrant tropical fish, swaying green palms, and soft sea melodies.'
  }
};

// Default User Alarms & Reminders for Seniors
export const DEFAULT_USER_ALARMS: import('../types').UserAlarm[] = [
  {
    id: 'alarm_morning_tea',
    title: 'Morning Tea & Prayers',
    nativeTitle: 'Morning Chai, Fresh Verandah Air & Daily Prayers',
    time: '07:00',
    period: 'morning',
    category: 'tea_prayer',
    isEnabled: true,
    repeatDays: ['Everyday'],
    soundType: 'temple_bell',
    voiceAnnouncement: true,
    voiceMessage: 'Good morning! It is 7:00 AM. Time for your warm tea, fresh morning air, and peaceful prayers.',
    icon: '🍵'
  },
  {
    id: 'alarm_morning_meds',
    title: 'Morning Medicine & Blood Pressure Check',
    nativeTitle: 'Morning Medicine & Wellness Check',
    time: '09:00',
    period: 'morning',
    category: 'medication',
    isEnabled: true,
    repeatDays: ['Everyday'],
    soundType: 'gentle_chime',
    voiceAnnouncement: true,
    voiceMessage: 'Time for your morning vitamins and blood pressure medicine. Have a glass of warm water.',
    icon: '💊'
  },
  {
    id: 'alarm_cognitive_games',
    title: 'Joyful Memory & Cognitive Game Time',
    nativeTitle: 'Memory Games & Joyful Activity Time',
    time: '11:30',
    period: 'morning',
    category: 'games',
    isEnabled: true,
    repeatDays: ['Everyday'],
    soundType: 'soothing_chord',
    voiceAnnouncement: true,
    voiceMessage: 'Let us enjoy a quick, relaxing memory matching game and chime melodies!',
    icon: '🧠'
  },
  {
    id: 'alarm_afternoon_rest',
    title: 'Afternoon Quiet Rest & Peaceful Nap',
    nativeTitle: 'Afternoon Rest & Peaceful Nap',
    time: '14:00',
    period: 'afternoon',
    category: 'walk_rest',
    isEnabled: true,
    repeatDays: ['Everyday'],
    soundType: 'flute',
    voiceAnnouncement: true,
    voiceMessage: 'Time for your afternoon rest. Relax your eyes and listen to peaceful sounds.',
    icon: '😴'
  },
  {
    id: 'alarm_evening_sandhya',
    title: 'Evening Sandhya Diya & Family Chat',
    nativeTitle: 'Evening Lamp & Family Conversation',
    time: '18:30',
    period: 'evening',
    category: 'tea_prayer',
    isEnabled: true,
    repeatDays: ['Everyday'],
    soundType: 'temple_bell',
    voiceAnnouncement: true,
    voiceMessage: 'The sun has set. Time to light the evening lamp and share a story with family.',
    icon: '🪔'
  },
  {
    id: 'alarm_night_meds',
    title: 'Night Medicine & Warm Milk',
    nativeTitle: 'Night Medicine & Bedtime Routine',
    time: '21:00',
    period: 'night',
    category: 'medication',
    isEnabled: true,
    repeatDays: ['Everyday'],
    soundType: 'flute',
    voiceAnnouncement: true,
    voiceMessage: 'Time for your night medicine and a warm cup of milk. Sleep peacefully tonight.',
    icon: '🌙'
  }
];

// Default Elderly-Friendly Timer Presets
export const DEFAULT_TIMER_PRESETS: import('../types').TimerPreset[] = [
  { id: 'timer_tea', label: '3 Mins: Perfect Chai Brew', nativeLabel: 'Chai Brewing Time', seconds: 180, icon: '🫖', category: 'tea' },
  { id: 'timer_breathe', label: '5 Mins: Calming Breathing', nativeLabel: 'Calm Breathing', seconds: 300, icon: '🧘', category: 'rest' },
  { id: 'timer_stroll', label: '10 Mins: Courtyard Stroll', nativeLabel: 'Courtyard Walk', seconds: 600, icon: '🚶', category: 'exercise' },
  { id: 'timer_puzzle', label: '15 Mins: Memory Puzzle', nativeLabel: 'Memory Practice', seconds: 900, icon: '🧩', category: 'exercise' },
  { id: 'timer_nap', label: '30 Mins: Peaceful Nap', nativeLabel: 'Afternoon Nap', seconds: 1800, icon: '😴', category: 'nap' },
  { id: 'timer_read', label: '45 Mins: Folklore Reading', nativeLabel: 'Story Reading Time', seconds: 2700, icon: '📖', category: 'reading' },
  { id: 'timer_rest', label: '60 Mins: Deep Afternoon Rest', nativeLabel: 'Complete Rest', seconds: 3600, icon: '⏳', category: 'rest' },
];

export const INITIAL_MEMORY_ITEMS: MemoryVaultItem[] = [
  {
    id: 'mem_1',
    title: 'Tea Garden Mornings in Jorhat',
    category: 'place',
    image: APP_IMAGES.teaLandscape,
    caption: 'Walking through lush green tea bushes at sunrise, smelling the dewy fresh young leaves.',
    dateOrEra: '1975 - 1985',
    location: 'Jorhat, Assam',
    audioPrompt: 'Remember the wooden tea-tasting cups and the bell ringing at 6 AM in the estate?',
    promptQuestion: 'What did you like to drink first thing in the morning when the misty breeze arrived?',
    answers: ['Strong CTC Assam Tea with Cardamom', 'Light Green Tea', 'Warm Milk with Jaggery']
  },
  {
    id: 'mem_family',
    title: 'Family Gathering & Courtyard Laughter',
    category: 'family',
    image: APP_IMAGES.elderFamily,
    caption: 'Sitting together with daughter and grandchild on a sunny morning, sharing hot chai and warm stories.',
    dateOrEra: 'Cherished Family Days',
    location: 'Family Courtyard, Jorhat',
    audioPrompt: 'The gentle sound of your daughter laughing and your grandchild holding your hand brings peace.',
    promptQuestion: 'What did the family always look forward to on Sunday mornings?',
    answers: ['Steaming cups of tea with hot luchis', 'Listening to old gramophone songs', 'Garden walks among blooming orchids']
  },
  {
    id: 'mem_rootbridge',
    title: 'Cherrapunji Living Root Bridge Adventure',
    category: 'place',
    image: APP_IMAGES.rootBridge,
    caption: 'Marveling at the ancient living ficus root bridges spanning across crystal turquoise rainforest streams.',
    dateOrEra: 'Summer 1989',
    location: 'Nongriat, Meghalaya',
    audioPrompt: 'Can you feel the gentle mist from the waterfalls and the fresh scent of green moss?',
    promptQuestion: 'Who helped guide the family safely across the natural bridge?',
    answers: ['Local Khasi village elders with warm bamboo walking sticks', 'Brother driving our family jeep', 'Old school friends on excursion']
  },
  {
    id: 'mem_tawang',
    title: 'Tawang Monastery in the Morning Sun',
    category: 'spiritual',
    image: APP_IMAGES.tawangMonastery,
    caption: 'Golden monastery rooftops gleaming against snow-capped Himalayan ridges with colorful prayer flags.',
    dateOrEra: 'Spring 1993',
    location: 'Tawang, Arunachal Pradesh',
    audioPrompt: 'The deep reverberating sound of Tibetan prayer bells bringing deep spiritual calm to the mind.',
    promptQuestion: 'What was fluttering peacefully in the cool mountain breeze outside the monastery?',
    answers: ['Colorful five-colored prayer flags (Lungta)', 'Golden prayer wheels turning', 'White ceremonial Khatas']
  },
  {
    id: 'mem_2',
    title: 'Bihu Celebration with Family & Neighbors',
    category: 'festival',
    image: 'https://images.unsplash.com/photo-1609137144827-0c7f12e858db?auto=format&fit=crop&w=800&q=80',
    caption: 'Gathering in the courtyard with red-embroidered Gamosa, beating the Dhol and singing joyful folk songs.',
    dateOrEra: 'Spring 1988',
    location: 'Tezpur Village Courtyard',
    audioPrompt: 'The rhythm of the dhol brings such joy to our hearts. Can you hear the pepa sound?',
    promptQuestion: 'Which festive pitha (sweet rice cake) did everyone love making together?',
    answers: ['Til Pitha (sesame filled)', 'Ghila Pitha', 'Narikol Laru (coconut sweets)']
  },
  {
    id: 'mem_3',
    title: 'Shillong Hills & Pine Forest Picnic',
    category: 'youth',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    caption: 'The cool breeze carrying the scent of pine needles by Umiam lake with brothers and cousins.',
    dateOrEra: 'Autumn 1982',
    location: 'Barapani / Shillong, Meghalaya',
    audioPrompt: 'Wearing warm woollen sweaters and laughing with cousins as the clouds floated near our heads.',
    promptQuestion: 'Who was the driver on that lovely family road trip up the winding mountain road?',
    answers: ['Uncle Pranab in his blue Ambassador', 'Father with the family jeep', 'Bus journey with school friends']
  },
  {
    id: 'mem_4',
    title: 'Majuli Ferry Across the Brahmaputra',
    category: 'place',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    caption: 'Standing on the wooden ferry deck, watching river dolphins leap in the wide silver Brahmaputra waters.',
    dateOrEra: 'Winter 1994',
    location: 'Nimati Ghat to Majuli Island',
    audioPrompt: 'The gentle rocking of the ferry and the cool river wind felt like pure tranquility.',
    promptQuestion: 'What sweet treat did we buy from the ferry ghat vendors before boarding?',
    answers: ['Fresh hot samosas & Lal Chai', 'Roasted peanuts in paper cone', 'Sweet sugarcane juice']
  }
];

export const INITIAL_MEDICATIONS: MedicationReminder[] = [
  {
    id: 'med_1',
    name: 'Donepezil (Aricept) 5mg',
    dosage: '1 tablet with water',
    time: '08:30 AM',
    period: 'Morning',
    taken: false,
    notes: 'Cognitive memory health tablet after breakfast',
    color: 'emerald'
  },
  {
    id: 'med_2',
    name: 'Multivitamin & Ginkgo Biloba',
    dosage: '1 capsule',
    time: '01:30 PM',
    period: 'Afternoon',
    taken: false,
    notes: 'Neuro-protective vitamin after afternoon lunch',
    color: 'amber'
  },
  {
    id: 'med_3',
    name: 'Blood Pressure Tablet (Amlodipine 5mg)',
    dosage: '1 tablet',
    time: '08:00 PM',
    period: 'Night',
    taken: false,
    notes: 'Take before dinner with warm water',
    color: 'indigo'
  }
];

// Cultural items for cognitive matching game
export interface CulturalMatchCard {
  id: string;
  name: string;
  nativeName: string;
  state: NERState;
  symbolEmoji: string;
  iconName: string;
  description: string;
}

export const CULTURAL_MATCH_CARDS: CulturalMatchCard[] = [
  {
    id: 'gamosa',
    name: 'Assam Gamosa',
    nativeName: 'Phulam Gamosa (Woven Silk Scarf)',
    state: 'Assam',
    symbolEmoji: '🧣',
    iconName: 'Scroll',
    description: 'Traditional red-bordered woven towel of respect'
  },
  {
    id: 'hornbill',
    name: 'Great Hornbill',
    nativeName: 'Great Hornbill Bird',
    state: 'Nagaland',
    symbolEmoji: '🪶',
    iconName: 'Feather',
    description: 'Majestic revered bird symbol of Nagaland & Arunachal'
  },
  {
    id: 'rhino',
    name: 'Kaziranga Rhino',
    nativeName: 'One-horned Rhinoceros',
    state: 'Assam',
    symbolEmoji: '🦏',
    iconName: 'Shield',
    description: 'Magnificent one-horned rhino of Brahmaputra valley'
  },
  {
    id: 'tealeaf',
    name: 'Assam Gold Tea',
    nativeName: 'Assam Golden Tea Leaves',
    state: 'Assam',
    symbolEmoji: '🍵',
    iconName: 'Coffee',
    description: 'Two leaves and a bud picked from lush misty gardens'
  },
  {
    id: 'loktak',
    name: 'Loktak Floating Phumdi',
    nativeName: 'Loktak Floating Lake Island',
    state: 'Manipur',
    symbolEmoji: '🌸',
    iconName: 'Flower2',
    description: 'Unique floating circular islands on Manipur lake'
  },
  {
    id: 'rootbridge',
    name: 'Living Root Bridge',
    nativeName: 'Cherrapunji Root Bridge',
    state: 'Meghalaya',
    symbolEmoji: '🌿',
    iconName: 'Trees',
    description: 'Hand-woven rubber tree root bridges of Cherrapunji'
  },
  {
    id: 'bamboodance',
    name: 'Cheraw Bamboo Dance',
    nativeName: 'Cheraw Bamboo Step Dance',
    state: 'Mizoram',
    symbolEmoji: '🎋',
    iconName: 'Music',
    description: 'Rhythmic traditional bamboo step dance of Mizo hills'
  },
  {
    id: 'monastery',
    name: 'Tawang Monastery Bell',
    nativeName: 'Tawang Monastery Golden Bell',
    state: 'Arunachal Pradesh',
    symbolEmoji: '🔔',
    iconName: 'Bell',
    description: 'Golden prayer bells overlooking Himalayan snow peaks'
  }
];

// Everyday functional living sequence items for Dementia Rehabilitation
export interface SequencePuzzle {
  id: string;
  title: string;
  culturalContext: string;
  steps: { id: number; text: string; icon: string; audioHelp: string }[];
}

// Easy 1-Tap Semantic Association Puzzles (Specially designed for early/moderate dementia)
export interface ObjectAssociationPuzzle {
  id: string;
  themeTitle: string;
  themeDescription: string;
  themeEmoji: string;
  themeImage?: string;
  question: string;
  options: {
    text: string;
    emoji: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const EASY_OBJECT_ASSOCIATIONS: ObjectAssociationPuzzle[] = [
  {
    id: 'tea_time_pair',
    themeTitle: 'Morning Assam Tea Time',
    themeDescription: 'The comforting morning ritual of hot tea with family in the verandah.',
    themeEmoji: '🍵',
    themeImage: APP_IMAGES.teaLandscape,
    question: 'Which item belongs to drinking morning Assam tea in the courtyard?',
    options: [
      { text: 'Clay Chai Cup & Saucer', emoji: '☕', isCorrect: true, explanation: 'Yes! A steaming cup of hot chai brings warmth and joy to morning conversations.' },
      { text: 'Garden Shovel', emoji: '🪴', isCorrect: false, explanation: 'A shovel is for gardening outdoors, not for savoring morning tea.' },
      { text: 'Car Spanner', emoji: '🔧', isCorrect: false, explanation: 'Tools are for fixing machines; for tea we need a cozy cup!' }
    ]
  },
  {
    id: 'bihu_festival_pair',
    themeTitle: 'Rongali Bihu Celebrations',
    themeDescription: 'Springtime festival of joy, blossoming orchids, and music across Assam.',
    themeEmoji: '🌸',
    question: 'What traditional woven red-and-white cloth is presented with love and respect during Bihu?',
    options: [
      { text: 'Phulam Gamosa (Woven Silk Scarf)', emoji: '🧣', isCorrect: true, explanation: 'Wonderful! The Phulam Gamosa is given to elders as a token of deepest respect and blessings.' },
      { text: 'Woolen Winter Coat', emoji: '🧥', isCorrect: false, explanation: 'A heavy winter coat is for cold snow, while Bihu is celebrated in warm springtime.' },
      { text: 'Office Briefcase', emoji: '💼', isCorrect: false, explanation: 'During joyful Bihu dancing, we wear traditional handloom attire!' }
    ]
  },
  {
    id: 'evening_prayer_pair',
    themeTitle: 'Evening Prayer Altar',
    themeDescription: 'Lighting the sacred lamp at sunset for home peace and safety.',
    themeEmoji: '🪔',
    question: 'What sacred item do we gently light at dusk before the altar?',
    options: [
      { text: 'Brass Oil Lamp / Diya', emoji: '🪔', isCorrect: true, explanation: 'Spot on! The gentle golden flame of the diya fills the house with peace and blessings.' },
      { text: 'Cricket Bat', emoji: '🏏', isCorrect: false, explanation: 'Cricket bats are for playing games on the sports ground!' },
      { text: 'Kitchen Scissors', emoji: '✂️', isCorrect: false, explanation: 'Scissors belong in the sewing kit or craft table.' }
    ]
  },
  {
    id: 'rhino_kaziranga_pair',
    themeTitle: 'Kaziranga Wildlife Heritage',
    themeDescription: 'The world-famous sanctuary on the banks of Brahmaputra.',
    themeEmoji: '🦏',
    question: 'Which legendary animal with a single horn is the proud symbol of Kaziranga?',
    options: [
      { text: 'One-Horned Rhinoceros', emoji: '🦏', isCorrect: true, explanation: 'Correct! The great one-horned rhino grazes peacefully in Kaziranga’s elephant grass.' },
      { text: 'Arctic Polar Bear', emoji: '🐻‍❄️', isCorrect: false, explanation: 'Polar bears live in snowy icebergs far away in the Arctic.' },
      { text: 'Desert Camel', emoji: '🐪', isCorrect: false, explanation: 'Camels live in desert sand dunes; Assam is blessed with lush greenery and rivers.' }
    ]
  },
  {
    id: 'rootbridge_nature_pair',
    themeTitle: 'Living Root Bridges of Meghalaya',
    themeDescription: 'Ancient botanical bridges woven across crystal mountain streams.',
    themeEmoji: '🌿',
    themeImage: APP_IMAGES.rootBridge,
    question: 'What natural living marvel is used by Khasi villagers to make these river crossings?',
    options: [
      { text: 'Living Fig Tree Roots', emoji: '🌳', isCorrect: true, explanation: 'Excellent! The aerial roots of the Rubber Fig tree are lovingly guided over decades.' },
      { text: 'Plastic Pipes', emoji: '🪈', isCorrect: false, explanation: 'These heritage bridges are 100% grown naturally from living trees!' },
      { text: 'Steel Iron Rods', emoji: '🔩', isCorrect: false, explanation: 'No steel or concrete is used; nature itself forms the living pathways.' }
    ]
  }
];

// Easy Rhymes, Proverbs & Familiar Word Recall
export interface EasyRhymePuzzle {
  id: string;
  title: string;
  state: NERState;
  promptPhrase: string;
  missingWordHint: string;
  options: { text: string; emoji: string; isCorrect: boolean }[];
  audioHelp: string;
  explanation: string;
}

export const EASY_RHYME_PUZZLES: EasyRhymePuzzle[] = [
  {
    id: 'rhyme_bihu_spring',
    title: 'Joy of Spring Bihu',
    state: 'Assam',
    promptPhrase: 'When spring winds blow across the verandah, what festive instruments play in the courtyard?',
    missingWordHint: 'In the spring festival of Bohag, which traditional instruments ring across the village?',
    options: [
      { text: 'Dhol & Pepa (Flute & Drum)', emoji: '🥁', isCorrect: true },
      { text: 'Tractor Horn', emoji: '🚜', isCorrect: false },
      { text: 'Syringe & Medicine', emoji: '💉', isCorrect: false }
    ],
    audioHelp: 'When spring arrives, everyone rejoices with the beats of the traditional Dhol drum and buffalo horn Pepa flute.',
    explanation: 'Joyful music! The rhythmic beats of Dhol and melodious Pepa bring festive energy to our hearts.'
  },
  {
    id: 'rhyme_brahmaputra_river',
    title: 'The Great Brahmaputra River',
    state: 'Assam',
    promptPhrase: 'Flowing through the valley with silver waves and fertile banks is the sacred river...',
    missingWordHint: 'Which grand sacred river flows across the heart of Assam?',
    options: [
      { text: 'Brahmaputra River', emoji: '🌊', isCorrect: true },
      { text: 'Amazon River', emoji: '🛶', isCorrect: false },
      { text: 'Nile River', emoji: '🏜️', isCorrect: false }
    ],
    audioHelp: 'The mighty Brahmaputra flows with pride, carrying holy water and fertile soil.',
    explanation: 'The lifeline of the valley! The Brahmaputra cradles the entire civilization of the region.'
  },
  {
    id: 'rhyme_sohra_rain',
    title: 'Misty Clouds of Cherrapunji',
    state: 'Meghalaya',
    promptPhrase: 'Across the green hills and pine valleys of Meghalaya falls the refreshing...',
    missingWordHint: 'What gently falls from the misty mountain skies of Meghalaya?',
    options: [
      { text: 'Cool Rain Showers', emoji: '🌧️', isCorrect: true },
      { text: 'Sandstorm', emoji: '🌪️', isCorrect: false },
      { text: 'Fire Sparks', emoji: '🔥', isCorrect: false }
    ],
    audioHelp: 'Meghalaya is known as the Abode of Clouds, blessed with gentle, nourishing rainwater.',
    explanation: 'Peaceful rain! The refreshing raindrops make the pines, orchids, and waterfalls glisten.'
  },
  {
    id: 'rhyme_tawang_peace',
    title: 'Himalayan Prayer Bells',
    state: 'Arunachal Pradesh',
    promptPhrase: 'High in the snow peaks at Tawang Monastery, what sacred sound rings with morning peace?',
    missingWordHint: 'What peaceful sound rings through Tawang Monastery in the mountains?',
    options: [
      { text: 'Sacred Monastery Bell', emoji: '🔔', isCorrect: true },
      { text: 'Train Whistle', emoji: '🚆', isCorrect: false },
      { text: 'Factory Siren', emoji: '🏭', isCorrect: false }
    ],
    audioHelp: 'Golden prayer bells ring softly in Tawang Monastery, spreading blessings across the snow-clad mountains.',
    explanation: 'Soothing bells! The pure chime of the monastery bells brings quiet peace to the mind.'
  }
];

// Soothing Chime Tone Notes for Calming Sound Recall Game
export interface ChimeTone {
  id: string;
  name: string;
  nativeName: string;
  color: string;
  freq: number;
  emoji: string;
}

export const CALMING_CHIMES: ChimeTone[] = [
  { id: 'lotus', name: 'Rose Lotus', nativeName: 'Pink Lotus Blossom', color: 'rose', freq: 261.63, emoji: '🌸' },
  { id: 'bell', name: 'Golden Bell', nativeName: 'Temple Golden Bell', color: 'amber', freq: 329.63, emoji: '🔔' },
  { id: 'leaf', name: 'Emerald Leaf', nativeName: 'Green Tea Leaf', color: 'emerald', freq: 392.00, emoji: '🌿' },
  { id: 'river', name: 'Blue River', nativeName: 'Blue Mountain Stream', color: 'teal', freq: 523.25, emoji: '🌊' }
];

export const DAILY_SEQUENCE_PUZZLES: SequencePuzzle[] = [
  {
    id: 'assam_tea_ritual',
    title: 'Making Traditional Morning Tea',
    culturalContext: 'A soothing step-by-step recall of morning hospitality and mindfulness',
    steps: [
      { id: 1, text: '1. Put fresh spring water in saucepan & turn on stove', icon: 'Flame', audioHelp: 'First, let us boil the fresh water in the kettle.' },
      { id: 2, text: '2. Add 2 spoons of fragrant Assam tea leaves & crushed ginger/cardamom', icon: 'Coffee', audioHelp: 'Next, add our aromatic Assam tea leaves and ginger.' },
      { id: 3, text: '3. Pour fresh milk and let the golden liquor boil to a warm frothy simmer', icon: 'Milk', audioHelp: 'Now add fresh milk and let it boil into rich golden chai.' },
      { id: 4, text: '4. Strain with brass strainer into your favourite cup and enjoy with family', icon: 'CupSoda', audioHelp: 'Finally, strain into the cup and sip with love and happiness.' }
    ]
  },
  {
    id: 'morning_temple_lamp',
    title: 'Lighting the Evening Brass Diya / Sandhya Lamp',
    culturalContext: 'Sacred evening peaceful routine practiced across traditional homes',
    steps: [
      { id: 1, text: '1. Wash hands and place the brass lamp on the clean prayer altar', icon: 'Sparkles', audioHelp: 'First, place the clean brass diya on the altar.' },
      { id: 2, text: '2. Place a fresh pure cotton wick into the mustard / sesame oil', icon: 'Droplets', audioHelp: 'Next, soak the cotton wick with fragrant oil.' },
      { id: 3, text: '3. Light the flame gently with matchstick and offer peaceful prayers', icon: 'Flame', audioHelp: 'Light the flame and feel the warm glowing peace.' },
      { id: 4, text: '4. Ring the gentle prayer bell and share blessings with household', icon: 'Bell', audioHelp: 'Ring the brass bell for peace and health in our home.' }
    ]
  },
  {
    id: 'medicine_box_routine',
    title: 'Taking Afternoon Memory Vitamins with Water',
    culturalContext: 'Ensuring safe medication habits with visual reassurance',
    steps: [
      { id: 1, text: '1. Check the medicine box marked for Afternoon', icon: 'Calendar', audioHelp: 'Check your daily pill box marked for afternoon.' },
      { id: 2, text: '2. Pour a glass of lukewarm clean drinking water', icon: 'Droplet', audioHelp: 'Pour a fresh cup of clean drinking water.' },
      { id: 3, text: '3. Swallow the single prescribed tablet gently with water', icon: 'Pill', audioHelp: 'Take the tablet gently with a sip of water.' },
      { id: 4, text: '4. Mark the medicine box checkbox as taken for peace of mind', icon: 'CheckCircle2', audioHelp: 'Mark it as done so your family and doctor know you are well.' }
    ]
  }
];

// Wayfinding / Landmark Spatial Reasoning
export interface WayfindingQuestion {
  id: string;
  city: string;
  state: NERState;
  scenario: string;
  landmarkImage: string;
  question: string;
  options: { text: string; isCorrect: boolean; explanation: string }[];
}

export const WAYFINDING_QUESTIONS: WayfindingQuestion[] = [
  {
    id: 'guwahati_kamakhya',
    city: 'Guwahati',
    state: 'Assam',
    scenario: 'You are walking down Nilachal Hill after morning prayers looking towards the great river.',
    landmarkImage: 'https://images.unsplash.com/photo-1626014303757-64663d27bf9d?auto=format&fit=crop&w=800&q=80',
    question: 'Which mighty holy river flows majestically alongside Guwahati city below Nilachal hill?',
    options: [
      { text: 'The Brahmaputra River', isCorrect: true, explanation: 'Correct! The holy Brahmaputra cradles Guwahati, flowing past Umananda and Saraighat.' },
      { text: 'Yamuna River', isCorrect: false, explanation: 'Yamuna is in Delhi/Agra; our grand North Eastern river is the Brahmaputra.' },
      { text: 'Godavari River', isCorrect: false, explanation: 'Godavari is in Southern India; our lifeline is the Brahmaputra.' }
    ]
  },
  {
    id: 'cherrapunji_rootbridge',
    city: 'Sohra / Cherrapunji',
    state: 'Meghalaya',
    scenario: 'You are trekking through lush rainforest valleys surrounded by waterfalls and turquoise natural pools.',
    landmarkImage: APP_IMAGES.rootBridge,
    question: 'What famous living botanical wonder crafted by Khasi ancestors across centuries are you observing?',
    options: [
      { text: 'Living Root Bridge (Jingkieng Jri)', isCorrect: true, explanation: 'Brilliant! The living rubber fig tree root bridges grow stronger over centuries.' },
      { text: 'Howrah Bridge', isCorrect: false, explanation: 'Howrah Bridge is an iconic steel cantilever bridge in Kolkata.' },
      { text: 'Golden Gate Bridge', isCorrect: false, explanation: 'Golden Gate is in California, USA.' }
    ]
  },
  {
    id: 'tawang_monastery_land',
    city: 'Tawang',
    state: 'Arunachal Pradesh',
    scenario: 'You hear peaceful prayer chanting echoing across snow-peaked Himalayan mountain ridges.',
    landmarkImage: APP_IMAGES.tawangMonastery,
    question: 'Which renowned 17th-century Himalayan monastery stands tall in this peaceful mountain town?',
    options: [
      { text: 'Tawang Monastery (Galden Namgey Lhatse)', isCorrect: true, explanation: 'Exactly right! Tawang Monastery is India\'s largest monastery and the second largest in the world.' },
      { text: 'Golden Temple', isCorrect: false, explanation: 'Golden Temple (Harmandir Sahib) is in Amritsar, Punjab.' },
      { text: 'Meenakshi Temple', isCorrect: false, explanation: 'Meenakshi Temple is in Madurai, Tamil Nadu.' }
    ]
  },
  {
    id: 'shillong_wards_lake',
    city: 'Shillong',
    state: 'Meghalaya',
    scenario: 'You are standing on the beautiful wooden curved bridge surrounded by pink cherry blossom trees in November.',
    landmarkImage: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
    question: 'What is this iconic scenic lake located in the heart of Shillong near Governor House?',
    options: [
      { text: 'Ward\'s Lake (Nan Polok)', isCorrect: true, explanation: 'Spot on! Ward\'s Lake is famous for its wooden bridge, white swans, and peaceful garden walks.' },
      { text: 'Dal Lake', isCorrect: false, explanation: 'Dal Lake is in Srinagar, Kashmir.' },
      { text: 'Chilika Lake', isCorrect: false, explanation: 'Chilika is in Odisha on the eastern coast.' }
    ]
  },
  {
    id: 'imphal_kangla',
    city: 'Imphal',
    state: 'Manipur',
    scenario: 'You are near the historic moat and grand twin white dragon statues (Kangla Sha) in Imphal.',
    landmarkImage: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80',
    question: 'Which ancient royal fort and spiritual heart of Manipur are you visiting?',
    options: [
      { text: 'Kangla Fort', isCorrect: true, explanation: 'Wonderful memory! Kangla Fort was the ancient seat of the Meitei Kingdom.' },
      { text: 'Red Fort', isCorrect: false, explanation: 'Red Fort is located in Old Delhi.' },
      { text: 'Golconda Fort', isCorrect: false, explanation: 'Golconda Fort is in Hyderabad.' }
    ]
  }
];
