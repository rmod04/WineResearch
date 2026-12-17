import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'From Duero to Ebro — Cork To Table',
  description:
    'Two rivers form the backbone of Spanish wine. A road journey from Ribera del Duero to Rioja and Laguardia, first published in Liquid magazine (Volume 5, Issue 3, Q3 2026).',
}

export default function SpainTravelDiariesPage() {
  return (
    <>
      {/* ── Article header ───────────────────────────────────────── */}
      <section className="bg-burgundy pt-32 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-montserrat text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
            Travel
          </p>
          <h1 className="font-cormorant text-4xl md:text-6xl font-light text-cream leading-tight mb-3">
            From Duero to Ebro
          </h1>
          <p className="font-cormorant text-2xl italic text-cream/70 mb-6">
            A journey through Spain’s most celebrated wine regions
          </p>
          <div className="w-12 h-px bg-gold mb-6" />
          <p className="font-montserrat text-[11px] tracking-widest uppercase text-cream/60">
            December 2026
          </p>
          <p className="font-montserrat text-[11px] italic text-cream/50 leading-relaxed mt-4">
            This piece was first published in{' '}
            <span className="text-gold">Liquid</span> magazine, Volume 5, Issue 3 (Q3 2026),
            the Fourth Anniversary Special.
          </p>
        </div>
      </section>

      {/* ── Featured image ───────────────────────────────────────── */}
      <div className="relative h-[50vh] min-h-[320px]">
        <Image
          src="/images/spain/emilio-moro-toast.jpg"
          alt="Two glasses of Emilio Moro white wine raised in a toast above the vineyard rows"
          fill
          sizes="100vw"
          className="object-cover object-[center_15%]"
          priority
        />
      </div>

      {/* ── Body: text as published in Liquid, Vol 5 Issue 3, pp 24-27 ── */}
      <section className="bg-cream py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="font-montserrat text-sm text-charcoal leading-loose space-y-6">
            <p className="font-cormorant text-xl italic text-burgundy leading-relaxed">
              Two rivers form the backbone of Spanish wine. The Duero carves its way west across the high plateau of Castilla y León, past Ribera del Duero, before becoming the Douro in Port country; the Ebro flows east through Rioja and Navarra on its way to the Mediterranean. Between them, they water some of Spain’s most celebrated vineyards.
            </p>
            <p>
              Following them is a must-do for any wine professional or enthusiast. Driving north out of Madrid, we watched the flat plains of the Meseta Central give way to river valleys and vine-covered slopes. First came Ribera del Duero; further north, the landscape opened into Rioja’s famous sub-regions along the Ebro, before finally merging into the Basque countryside.
            </p>
            <p>
              As in any great wine region, the story behind the glass proved just as important as the aromas and flavours themselves. Our experience is captured.
            </p>
            <figure className="w-full my-10">
              <Image src="/images/spain/duero-valley.jpg" alt="Terraced vineyards along a bend of the Duero river" width={847} height={830} sizes="(min-width: 720px) 672px, 100vw" className="w-full h-auto" />
            </figure>

            <h2 className="font-cormorant text-2xl md:text-3xl font-light text-burgundy pt-4">
              DO Ribera del Duero
            </h2>
            <p>
              Ribera del Duero is well known for its bold and powerful red wines, primarily made from Tempranillo. Some of the oldest vines in Spain can be found here, and the landscape can vary between terraces, steep slopes and vast plateaus. Even more drastic are the landlocked region’s climatic conditions, which range from summer heat above 40 degrees Celsius to spring frosts and bitterly cold winters, when temperatures can plummet to below minus 10 degrees Celsius.
            </p>
            <blockquote className="my-8 border-l-4 border-gold pl-6 py-2">
              <p className="font-cormorant text-2xl italic text-burgundy leading-relaxed">
                From scorching summers above 40°C to spring frosts and winters below -10°C, Ribera del Duero’s extreme climate gives its old vines plenty to contend with.
              </p>
            </blockquote>
            <p>
              But with this variation comes the potential for stylistic differences in the wines produced here, and Tempranillo, or Tinto Fino as it’s called locally, can present itself in more than one style.
            </p>
            <p>
              <strong className="font-semibold text-burgundy">Bodegas Emilio Moro:</strong> Our first stop. It sits in Pesquera de Duero at an elevation of 700 metres, overlooking the Duero river. The Moro family has farmed its estate vineyards, at altitudes of roughly 730 to 915 metres, for generations.
            </p>
            <figure className="max-w-md mx-auto my-10">
              <Image src="/images/spain/emilio-moro-sign.jpg" alt="The Bodegas Emilio Moro sign behind a row of vines" width={1200} height={1200} sizes="(min-width: 640px) 448px, 100vw" className="w-full h-auto" />
            </figure>
            <p>
              Our tour began in the vineyard, where we walked the land, immersed in the history of the winery and the family’s origins. After learning about the subtle differences in terroir and altitude, we continued into the winemaking area and ageing cellar. We tasted several wines – some are highlighted.
            </p>
            <figure className="w-full my-10">
              <Image src="/images/spain/emilio-moro-bottle.jpg" alt="A bottle of Emilio Moro 2021 on a bed of river stones beside a glass of red wine" width={2560} height={1709} sizes="(min-width: 720px) 672px, 100vw" className="w-full h-auto" />
            </figure>
            <p>
              <em>La Revelía</em> is made from Godello grapes in Bierzo – this is a wine that surprised us. Citrusy and mineral on the nose, then creamy and generous on the palate, with peach, apricot, white flowers and a long, fresh finish. It’s the kind of bottle you open and end up talking about all evening.
            </p>
            <p>
              <em>Malleolus</em>, the winery’s signature red wine, is made with 100% Tempranillo grapes from some of the oldest vineyards in the region. The result is a glass of deep dark fruit – black cherry, plum, cassis – layered with tobacco, cedar and dark chocolate, with tannins that are smooth and velvety. Any given vintage may need some time, but it is absolutely worth the wait.
            </p>
            <p>
              What struck us most is how much these rich and elegant wines vary from plot to plot. Malleolus de Sanchomartín sits higher, with more limestone in the soil, producing minerality and freshness; Malleolus de Valderramiro sits lower, on clay, producing wines that have a riper profile and are powerful on the palate. The Malleolus comes from stony soils and achieves a fine balance between the two – a perfect example of the Tempranillo styles in Ribera del Duero.
            </p>
            <blockquote className="my-8 border-l-4 border-gold pl-6 py-2">
              <p className="font-cormorant text-2xl italic text-burgundy leading-relaxed">
                Every bottle from Ribera del Duero tells a different story of its vineyard, where soil, altitude and the character of the land shape each expression of Tempranillo.
              </p>
            </blockquote>

            <h2 className="font-cormorant text-2xl md:text-3xl font-light text-burgundy pt-4">
              DOCa Rioja
            </h2>
            <p>
              Carrying on north from Ribera del Duero to the Rioja region, we halted for the night in Logroño, the capital of La Rioja. This is a city where wine is ingrained in the local culture and is not just a mere tourist attraction. Calle Laurel is a 300-metre-long pedestrian street lined with tapas bars, each specialising in a single dish, from classic cooked prawns, octopus, mushrooms, foie gras, chorizo, pork shoulder and patatas bravas (spicy fried potatoes). We tried the speciality with the house speciality glass of Crianza, then moved on to the next bar – just like the locals.
            </p>
            <figure className="max-w-sm mx-auto my-10">
              <Image src="/images/spain/rioja-vineyard-gate.jpg" alt="A wooden gate opening onto vineyards in Rioja" width={425} height={564} sizes="(min-width: 640px) 384px, 100vw" className="w-full h-auto" />
            </figure>
            <p>
              Haro, in the sub-region of Rioja Alta, is the historic heart of Rioja wine, and home to the Barrio de la Estación – a neighbourhood where several of Rioja’s most celebrated bodegas sit side by side near the Ebro River. Our visits to a few will be discussed in another piece.
            </p>
            <p>
              We took a scenic half-hour drive to the quaint hilltop village of Laguardia. Surrounded by a medieval wall, this village is perched well above the valley, and offers a quiet interlude from the round-the-clock bustle of the large-scale wineries. Part of the Rioja Alavesa sub-region, this area typically produces wines (including more expressions of Tempranillo) in a more elegant and fresher style than the more traditional, structured and age-worthy wines that emerge from Rioja Alta.
            </p>
            <p>
              What makes Laguardia’s story unique is the extensive network of tunnel cellars carved into the rock beneath the village, creating natural cooling chambers that hold a steady temperature and humidity. An overnight stay at Eguren Ugarte, a boutique hotel near the village, is a must-do. Our room was partially embedded in a functioning wine cellar and we woke up to beautiful views of endless vineyards and valleys – a memory worth taking away.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-10 items-start">
              <figure>
                <Image src="/images/spain/laguardia-cellar.jpg" alt="Barrels lining a stone tunnel cellar beneath Laguardia" width={425} height={663} sizes="(min-width: 640px) 336px, 100vw" className="w-full h-auto" />
              </figure>
              <figure>
                <Image src="/images/spain/eguren-ugarte.jpg" alt="The Eguren Ugarte hotel and winery below the Sierra de Cantabria" width={426} height={468} sizes="(min-width: 640px) 336px, 100vw" className="w-full h-auto" />
                <figcaption className="font-montserrat text-[10px] tracking-widest uppercase text-mid mt-2">Eguren Ugarte</figcaption>
              </figure>
            </div>
            <p>
              <strong className="font-semibold text-burgundy">Casa Primicia:</strong> Said to be the oldest building in the village, it dates from the early 15th century, when the Church collected its ‘first fruits’ and taxes from farmers in the form of their harvest. We walked past the 15th century stone wine presses that revealed some fascinating history. Then, as we walked through the complex network of underground cellars – we felt an instant drop in temperature, which, combined with the wind whistling through the tunnels, gave the tour an almost eerie character. Yet, this visit would simply be one of the most memorable wine experiences in Europe.
            </p>
            <p>
              <em>Cofradía</em> is the winery’s signature expression of 100% Tempranillo. Made from 80-year-old vines and aged for 20 months in French oak, the wine is well structured and persistent, with notes of ripe cherries, charred wood and a touch of peppery spice.
            </p>
            <p>
              <em>Julián Madrid</em> is named after the family patriarch and carries the weight of that history in the glass. A blend of Tempranillo and Cabernet Sauvignon, this is a rich and full-bodied wine. It shares the bold, oaky backbone of many classic Rioja wines, but the Cabernet Sauvignon brings subtle elegance, with notes of black cherry, cassis, blackberry and eucalyptus. The finish lingers well after the glass is empty.
            </p>
            <p>
              As our journey through Rioja ended, there was the chance to venture further north into the Basque Country and towards the gastronomic city of San Sebastián. It was also a moment to reflect. One of the main takeaways from visiting these renowned wine regions of Spain was the sheer breadth of styles, even within a single grape variety. In one trip, we found multiple expressions of Tempranillo, each with its own story of soil, altitude, history and commitment. Each label tells a story that no tasting note can fully capture, giving it a distinctive, intangible character: an identity.
            </p>
            <figure className="w-full my-10">
              <Image src="/images/spain/ebro-river.jpg" alt="A bend of the Ebro river curving past vineyards in Rioja" width={847} height={540} sizes="(min-width: 720px) 672px, 100vw" className="w-full h-auto" />
            </figure>
          </div>
        </div>
      </section>

      {/* ── Back link ────────────────────────────────────────────── */}
      <section className="bg-cream pb-20 px-6">
        <div className="max-w-2xl mx-auto border-t border-gold/20 pt-8">
          <Link
            href="/stories-and-trends"
            className="font-montserrat text-[10px] tracking-widest uppercase text-burgundy hover:text-rose transition-colors"
          >
            ← Back to Stories &amp; Trends
          </Link>
        </div>
      </section>
    </>
  )
}
