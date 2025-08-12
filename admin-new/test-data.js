// Sample test data for Arctic Travel Admin CMS
// Run this to populate initial content for testing

const fs = require('fs');
const path = require('path');

// Sample destinations
const sampleDestinations = [
    {
        id: '1',
        name: {
            en: 'Svalbard',
            no: 'Svalbard',
            de: 'Spitzbergen',
            ar: 'سفالبارد'
        },
        description: {
            en: 'Experience the untouched Arctic wilderness of Svalbard, home to polar bears, walruses, and stunning glaciers.',
            no: 'Opplev den urørte arktiske villmarken på Svalbard, hjem til isbjørner, hvalrosser og fantastiske isbreer.',
            de: 'Erleben Sie die unberührte arktische Wildnis Spitzbergens, Heimat von Eisbären, Walrossen und atemberaubenden Gletschern.',
            ar: 'استمتع بالبرية القطبية الساحرة في سفالبارد، موطن الدببة القطبية وفرس النهر والأنهار الجليدية المذهلة.'
        },
        location: {
            country: 'Norway',
            region: 'Arctic Ocean'
        },
        bestTimeToVisit: 'May - September',
        heroImage: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '2',
        name: {
            en: 'Greenland',
            no: 'Grønland',
            de: 'Grönland',
            ar: 'غرينلاند'
        },
        description: {
            en: 'Discover the world\'s largest island with its massive ice sheet, colorful houses, and rich Inuit culture.',
            no: 'Oppdag verdens største øy med sitt massive isdekke, fargerike hus og rik inuitkultur.',
            de: 'Entdecken Sie die größte Insel der Welt mit ihrer massiven Eisdecke, bunten Häusern und reichen Inuit-Kultur.',
            ar: 'اكتشف أكبر جزيرة في العالم مع صفيحتها الجليدية الضخمة والبيوت الملونة وثقافة الإينويت الغنية.'
        },
        location: {
            country: 'Greenland',
            region: 'Arctic'
        },
        bestTimeToVisit: 'June - August',
        heroImage: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Sample trips
const sampleTrips = [
    {
        id: '1',
        title: {
            en: 'Svalbard Polar Bear Expedition',
            no: 'Svalbard Isbjørneventyr',
            de: 'Spitzbergen Eisbären-Expedition',
            ar: 'رحلة الدببة القطبية في سفالبارد'
        },
        summary: {
            en: 'Join us for an unforgettable 8-day expedition to witness polar bears in their natural habitat.',
            no: 'Bli med på en uforglemmelig 8-dagers ekspedisjon for å se isbjørner i sitt naturlige miljø.',
            de: 'Begleiten Sie uns auf eine unvergessliche 8-tägige Expedition, um Eisbären in ihrer natürlichen Umgebung zu beobachten.',
            ar: 'انضم إلينا في رحلة استثنائية لمدة 8 أيام لمشاهدة الدببة القطبية في بيئتها الطبيعية.'
        },
        overview: {
            en: 'Experience the ultimate Arctic adventure as we navigate through Svalbard\'s pristine fjords and witness polar bears hunting on sea ice.',
            no: 'Opplev det ultimate arktiske eventyret mens vi navigerer gjennom Svalbards uberørte fjorder og observerer isbjørner som jakter på sjøis.',
            de: 'Erleben Sie das ultimative arktische Abenteuer, während wir durch Spitzbergens unberührte Fjorde navigieren und Eisbären beim Jagen auf dem Meereis beobachten.',
            ar: 'استمتع بالمغامرة القطبية النهائية بينما نبحر خلال المضايق البكر في سفالبارد ونشاهد الدببة القطبية تتصيد على الجليد البحري.'
        },
        included: {
            en: 'All meals, accommodation on expedition ship, expert guides, polar bear safety equipment, photography workshops.',
            no: 'Alle måltider, overnatting på ekspedisjonsskip, ekspertguider, isbjørnesikkerhetsutstyr, fotograferingsverksteder.',
            de: 'Alle Mahlzeiten, Unterkunft auf dem Expeditionsschiff, Expertenführer, Eisbären-Sicherheitsausrüstung, Fotografie-Workshops.',
            ar: 'جميع الوجبات، الإقامة على سفينة الرحلات، المرشدون الخبراء، معدات سلامة الدببة القطبية، ورش التصوير.'
        },
        price: 4500,
        duration: '8 Days',
        maxGroupSize: 12,
        difficulty: 'moderate',
        isFeatured: true,
        destinations: ['1'],
        featuredImage: null,
        gallery: [],
        itinerary: [
            {
                dayNumber: 1,
                dayTitle: {
                    en: 'Arrival in Longyearbyen',
                    no: 'Ankomst Longyearbyen',
                    de: 'Ankunft in Longyearbyen',
                    ar: 'الوصول إلى لونغييربين'
                },
                dayDescription: {
                    en: 'Arrive in Longyearbyen, the world\'s northernmost settlement. Meet your expedition team and prepare for your Arctic adventure.',
                    no: 'Ankomst til Longyearbyen, verdens nordligste bosetning. Møt ekspedisjonsteamet ditt og forbered deg på ditt arktiske eventyr.',
                    de: 'Ankunft in Longyearbyen, der nördlichsten Siedlung der Welt. Treffen Sie Ihr Expeditionsteam und bereiten Sie sich auf Ihr arktisches Abenteuer vor.',
                    ar: 'الوصول إلى لونغييربين، أقصى مستوطنة شمالية في العالم. التقاء فريق الرحلة والاستعداد للمغامرة القطبية.'
                }
            },
            {
                dayNumber: 2,
                dayTitle: {
                    en: 'Isfjorden Exploration',
                    no: 'Utforskning av Isfjorden',
                    de: 'Isfjorden-Erkundung',
                    ar: 'استكشاف إيسفجوردن'
                },
                dayDescription: {
                    en: 'Navigate the stunning Isfjorden, keeping watch for polar bears, seals, and Arctic birds.',
                    no: 'Naviger den fantastiske Isfjorden og hold utkikk etter isbjørner, sel og arktiske fugler.',
                    de: 'Navigieren Sie durch die atemberaubende Isfjorden und halten Sie Ausschau nach Eisbären, Robben und arktischen Vögeln.',
                    ar: 'الإبحار في إيسفجوردن المذهلة والبحث عن الدببة القطبية والفقماء والطيور القطبية.'
                }
            }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Sample journal posts
const sampleJournalPosts = [
    {
        id: '1',
        title: {
            en: '10 Essential Tips for Arctic Photography',
            no: '10 essensielle tips for arktisk fotografering',
            de: '10 wichtige Tipps für die Arktisfotografie',
            ar: '10 نصائح أساسية للتصوير القطبي'
        },
        excerpt: {
            en: 'Master the art of capturing the Arctic\'s stunning landscapes and wildlife with these expert tips.',
            no: 'Mester kunsten å fange Arktis fantastiske landskap og dyreliv med disse eksperttipsene.',
            de: 'Meistern Sie die Kunst, die atemberaubenden Landschaften und Tiere der Arktis einzufangen.',
            ar: 'أتقن فن التقاط المناظر الطبيعية والحياة البرية المذهلة في القطب الشمالي بهذه النصائح الخبيرة.'
        },
        body: {
            en: 'Arctic photography presents unique challenges and rewards. From the midnight sun to the northern lights, every moment is an opportunity for stunning imagery.',
            no: 'Arktisk fotografering byr på unike utfordringer og belønninger. Fra midnattssolen til nordlyset er hvert øyeblikk en mulighet for fantastiske bilder.',
            de: 'Die Arktisfotografie bietet einzigartige Herausforderungen und Belohnungen. Von der Mitternachtssonne bis zum Polarlicht ist jeder Moment eine Gelegenheit für atemberaubende Bilder.',
            ar: 'يقدم التصوير القطبي تحديات ومكافآت فريدة. من شمس منتصف الليل إلى الشفق القطبي، كل لحظة هي فرصة لصور مذهلة.'
        },
        author: 'Sarah Johnson',
        publishedAt: new Date().toISOString(),
        featuredImage: null,
        featured: true,
        tags: ['photography', 'tips', 'arctic', 'wildlife'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Sample testimonials
const sampleTestimonials = [
    {
        id: '1',
        authorName: 'Emma Wilson',
        quote: {
            en: 'The Svalbard expedition was absolutely incredible! We saw polar bears, whales, and the most beautiful ice formations. The guides were knowledgeable and safety-conscious.',
            no: 'Svalbard-ekspedisjonen var helt utrolig! Vi så isbjørner, hvaler og de vakreste isformasjonene. Guidene var kunnskapsrike og sikkerhetsbevisste.',
            de: 'Die Spitzbergen-Expedition war absolut unglaublich! Wir haben Eisbären, Wale und die schönsten Eisformationen gesehen. Die Guides waren sachkundig und sicherheitsbewusst.',
            ar: 'كانت رحلة سفالبارد لا تصدق! رأينا الدببة القطبية والحيتان وأجمل تشكيلات الجليد. كان المرشدون على دراية وواعين للسلامة.'
        },
        rating: 5,
        date: '2024-01-15',
        authorImage: null,
        relatedTrip: '1',
        approved: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Function to save test data
function saveTestData() {
    const data = {
        destinations: sampleDestinations,
        trips: sampleTrips,
        journalPosts: sampleJournalPosts,
        testimonials: sampleTestimonials
    };

    fs.writeFileSync(
        path.join(__dirname, 'test-data.json'),
        JSON.stringify(data, null, 2)
    );
    
    console.log('✅ Test data saved successfully!');
    console.log('📊 Generated content:');
    console.log(`   - ${sampleDestinations.length} destinations`);
    console.log(`   - ${sampleTrips.length} trips`);
    console.log(`   - ${sampleJournalPosts.length} journal posts`);
    console.log(`   - ${sampleTestimonials.length} testimonials`);
}

// Export for use in other files
module.exports = {
    sampleDestinations,
    sampleTrips,
    sampleJournalPosts,
    sampleTestimonials,
    saveTestData
};

// Run if called directly
if (require.main === module) {
    saveTestData();
}