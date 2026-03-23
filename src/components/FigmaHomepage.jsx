import { Link } from 'react-router-dom'

const categories = [
  "Woman's Fashion",
  "Men's Fashion",
  'Electronics',
  'Home & Lifestyle',
  'Medicine',
  'Sports & Outdoor',
  "Baby's & Toys",
  'Groceries & Pets',
  'Health & Beauty',
]

const flashProducts = [
  { id: 'f1', name: 'HAVIT HV-G92 Gamepad', price: '$120', oldPrice: '$160', rating: 88, discount: '-40%', art: 'gamepad' },
  { id: 'f2', name: 'AK-900 Wired Keyboard', price: '$960', oldPrice: '$1160', rating: 75, discount: '-35%', art: 'keyboard', cart: true },
  { id: 'f3', name: 'IPS LCD Gaming Monitor', price: '$370', oldPrice: '$400', rating: 99, discount: '-30%', art: 'monitor' },
  { id: 'f4', name: 'S-Series Comfort Chair', price: '$375', oldPrice: '$400', rating: 99, discount: '-25%', art: 'chair' },
  { id: 'f5', name: 'S-Series Comfort Chair', price: '$375', oldPrice: '$400', rating: 99, discount: '-25%', art: 'chair' },
]

const browseCategories = [
  { label: 'Phones', icon: 'phone' },
  { label: 'Computers', icon: 'computer' },
  { label: 'SmartWatch', icon: 'watch' },
  { label: 'Camera', icon: 'camera', active: true },
  { label: 'HeadPhones', icon: 'headphones' },
  { label: 'Gaming', icon: 'gamepad' },
]

const bestSelling = [
  { id: 'b1', name: 'The north coat', price: '$260', oldPrice: '$360', rating: 65, art: 'coat' },
  { id: 'b2', name: 'Gucci duffle bag', price: '$960', oldPrice: '$1160', rating: 65, art: 'bag' },
  { id: 'b3', name: 'RGB liquid CPU Cooler', price: '$160', oldPrice: '$170', rating: 65, art: 'cooler' },
  { id: 'b4', name: 'Small BookSelf', price: '$360', oldPrice: null, rating: 65, art: 'cabinet' },
]

const exploreProducts = [
  { id: 'e1', name: 'Breed Dry Dog Food', price: '$100', rating: 35, art: 'dogfood', badge: 'NEW', colors: ['#fb7185', '#ef4444'] },
  { id: 'e2', name: 'CANON EOS DSLR Camera', price: '$360', rating: 95, art: 'dslr' },
  { id: 'e3', name: 'ASUS FHD Gaming Laptop', price: '$700', rating: 325, art: 'laptop' },
  { id: 'e4', name: 'Curology Product Set', price: '$500', rating: 145, art: 'skincare' },
  { id: 'e5', name: 'Kids Electric Car', price: '$960', rating: 65, art: 'car', badge: 'NEW', colors: ['#ef4444', '#111827'] },
  { id: 'e6', name: 'Jr. Zoom Soccer Cleats', price: '$1160', rating: 35, art: 'boots', colors: ['#facc15', '#ef4444'] },
  { id: 'e7', name: 'GP11 Shooter USB Gamepad', price: '$660', rating: 55, art: 'controller', badge: 'NEW', colors: ['#111827', '#ef4444'] },
  { id: 'e8', name: 'Quilted Satin Jacket', price: '$660', rating: 55, art: 'jacket', colors: ['#166534', '#111827'] },
]

function FigmaHomepage({ currentUser, onLogout, session }) {
  return (
    <div className="min-h-screen bg-white text-black">
      <TopAnnouncement />
      <Header currentUser={currentUser} onLogout={onLogout} session={session} />
      <main className="mx-auto w-full max-w-[1170px] px-4 pb-16 pt-10 md:px-6 xl:px-0">
        <HeroSection />
        <FlashSalesSection />
        <BrowseCategorySection />
        <BestSellingSection />
        <MusicBanner />
        <ExploreProductsSection />
        <NewArrivalSection />
        <ServiceHighlights />
      </main>
      <Footer />
    </div>
  )
}

function TopAnnouncement() {
  return (
    <div className="bg-black text-white">
      <div className="mx-auto flex max-w-[1170px] items-center justify-center gap-4 px-4 py-3 text-center text-[12px] md:px-6 xl:px-0">
        <p className="flex-1 text-white/90">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
          <span className="font-semibold underline underline-offset-2">ShopNow</span>
        </p>
        <button className="hidden items-center gap-1 text-white md:inline-flex">
          English <ChevronDownIcon />
        </button>
      </div>
    </div>
  )
}

function Header({ currentUser, onLogout, session }) {
  return (
    <header className="border-b border-black/10 bg-white">
      <div className="mx-auto flex max-w-[1170px] flex-col gap-4 px-4 py-7 md:px-6 lg:flex-row lg:items-center lg:justify-between xl:px-0">
        <div className="font-display text-2xl font-bold tracking-tight">Exclusive</div>
        <nav className="flex flex-wrap items-center gap-8 text-sm text-black/80">
          <Link className="border-b border-black pb-1" to="/">Home</Link>
          <a href="/">Contact</a>
          <a href="/">About</a>
          <Link to="/register">Sign Up</Link>
        </nav>
        <div className="flex flex-1 items-center gap-4 lg:max-w-[420px] lg:justify-end">
          <label className="flex h-10 flex-1 items-center gap-2 bg-[#f5f5f5] px-4 text-xs text-black/50">
            <input className="w-full bg-transparent outline-none placeholder:text-black/45" placeholder="What are you looking for?" />
            <SearchIcon />
          </label>
          <button className="text-black"><HeartIcon /></button>
          <button className="text-black"><CartIcon /></button>
          {session ? (
            <div className="flex items-center gap-2">
              <Link className="text-sm font-medium" to="/dashboard">{session.role}</Link>
              <button className="text-xs text-black/60" onClick={onLogout}>Logout</button>
            </div>
          ) : (
            <Link className="text-sm font-medium" to="/login">Log In</Link>
          )}
        </div>
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <section className="grid gap-8 lg:grid-cols-[217px_minmax(0,1fr)]">
      <aside className="border-r border-black/10 pr-4">
        <div className="space-y-4 pt-3 text-sm text-black/80">
          {categories.map((item, index) => (
            <a key={item} className="flex items-center justify-between gap-2" href="/">
              <span>{item}</span>
              {index < 2 ? <ChevronRightIcon /> : null}
            </a>
          ))}
        </div>
      </aside>
      <div className="bg-black px-10 py-8 text-white">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_420px]">
          <div className="max-w-[294px] pl-2">
            <div className="flex items-center gap-6 text-base text-white/90">
              <AppleLogo />
              <span className="text-sm">iPhone 14 Series</span>
            </div>
            <h1 className="mt-5 font-display text-[48px] font-semibold leading-[60px] tracking-[-0.02em]">
              Up to 10% off Voucher
            </h1>
            <button className="mt-6 flex items-center gap-2 text-base font-medium">
              <span className="border-b border-white pb-1">Shop Now</span>
              <ArrowRightIcon />
            </button>
          </div>
          <div className="justify-self-end">
            <HeroPhoneArt />
          </div>
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <Dot />
          <Dot />
          <Dot active />
          <Dot />
          <Dot />
        </div>
      </div>
    </section>
  )
}

function FlashSalesSection() {
  return (
    <section className="mt-32 border-b border-black/10 pb-16">
      <SectionLabel label="Today's" />
      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-[87px]">
          <h2 className="font-display text-4xl font-semibold tracking-tight">Flash Sales</h2>
          <div className="flex items-end gap-[17px]">
            {[
              ['Days', '03'],
              ['Hours', '23'],
              ['Minutes', '19'],
              ['Seconds', '56'],
            ].map(([label, value], index) => (
              <div key={label} className="flex items-end gap-[17px]">
                <div>
                  <div className="text-xs font-medium">{label}</div>
                  <div className="mt-1 font-display text-[32px] font-bold leading-none tracking-[0.04em]">{value}</div>
                </div>
                {index < 3 ? <span className="pb-1 text-[28px] font-bold text-[#e07575]">:</span> : null}
              </div>
            ))}
          </div>
        </div>
        <SliderArrows />
      </div>
      <div className="mt-10 overflow-hidden">
        <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {flashProducts.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </div>
      <div className="mt-[60px] flex justify-center">
        <PrimaryButton>View All Products</PrimaryButton>
      </div>
    </section>
  )
}

function BrowseCategorySection() {
  return (
    <section className="mt-20 border-b border-black/10 pb-[70px]">
      <SectionLabel label="Categories" />
      <div className="mt-5 flex items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Browse By Category</h2>
        <SliderArrows />
      </div>
      <div className="mt-[60px] grid gap-[30px] md:grid-cols-3 lg:grid-cols-6">
        {browseCategories.map((item) => (
          <div
            key={item.label}
            className={[
              'flex h-[145px] flex-col items-center justify-center gap-4 border transition',
              item.active ? 'border-[#db4444] bg-[#db4444] text-white' : 'border-black/30 bg-white text-black',
            ].join(' ')}
          >
            <CategoryIcon type={item.icon} active={item.active} />
            <span className="text-base">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function BestSellingSection() {
  return (
    <section className="mt-20">
      <SectionLabel label="This Month" />
      <div className="mt-5 flex items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Best Selling Products</h2>
        <PrimaryButton small>View All</PrimaryButton>
      </div>
      <div className="mt-[60px] grid gap-[30px] md:grid-cols-2 lg:grid-cols-4">
        {bestSelling.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

function MusicBanner() {
  return (
    <section className="mt-[140px] bg-black px-8 py-[37px] text-white md:px-14">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
        <div className="max-w-[443px]">
          <div className="text-base font-semibold text-[#00ff66]">Categories</div>
          <h2 className="mt-8 font-display text-5xl font-semibold leading-[60px] tracking-[-0.04em]">
            Enhance Your Music Experience
          </h2>
          <div className="mt-8 flex gap-6">
            {[
              ['23', 'Hours'],
              ['05', 'Days'],
              ['59', 'Minutes'],
              ['35', 'Seconds'],
            ].map(([value, label]) => (
              <div key={label} className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white text-black">
                <div className="text-base font-semibold leading-none">{value}</div>
                <div className="mt-1 text-[11px]">{label}</div>
              </div>
            ))}
          </div>
          <button className="mt-10 h-14 w-[171px] bg-[#00ff66] text-base font-medium text-white">Buy Now!</button>
        </div>
        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute inset-0 m-auto h-[300px] w-[300px] rounded-full bg-white/30 blur-3xl" />
          <SpeakerBannerArt />
        </div>
      </div>
    </section>
  )
}

function ExploreProductsSection() {
  return (
    <section className="mt-[72px]">
      <SectionLabel label="Our Products" />
      <div className="mt-5 flex items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Explore Our Products</h2>
        <SliderArrows />
      </div>
      <div className="mt-[60px] grid gap-[30px] md:grid-cols-2 lg:grid-cols-4">
        {exploreProducts.map((product) => (
          <ProductCard key={product.id} product={product} explore />
        ))}
      </div>
      <div className="mt-[60px] flex justify-center">
        <PrimaryButton>View All Products</PrimaryButton>
      </div>
    </section>
  )
}

function NewArrivalSection() {
  return (
    <section className="mt-[140px]">
      <SectionLabel label="Featured" />
      <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight">New Arrival</h2>
      <div className="mt-[60px] grid gap-[30px] lg:grid-cols-[1fr_1fr]">
        <ArrivalCard className="min-h-[600px] bg-black" art={<PlaystationArt />} title="PlayStation 5" text="Black and White version of the PS5 coming out on sale." />
        <div className="grid gap-[30px]">
          <ArrivalCard className="min-h-[284px] bg-black" art={<WomenCollectionArt />} title="Women's Collections" text="Featured woman collections that give you another vibe." horizontal />
          <div className="grid gap-[30px] md:grid-cols-2">
            <ArrivalCard className="min-h-[284px] bg-black" art={<SmartSpeakerArt />} title="Speakers" text="Amazon wireless speakers" />
            <ArrivalCard className="min-h-[284px] bg-black" art={<PerfumeArt />} title="Perfume" text="GUCCI INTENSE OUD EDP" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceHighlights() {
  const items = [
    ['FREE AND FAST DELIVERY', 'Free delivery for all orders over $140', 'delivery'],
    ['24/7 CUSTOMER SERVICE', 'Friendly 24/7 customer support', 'service'],
    ['MONEY BACK GUARANTEE', 'We return money within 30 days', 'shield'],
  ]

  return (
    <section className="mx-auto mt-[140px] grid max-w-[943px] gap-[88px] md:grid-cols-3">
      {items.map(([title, text, icon]) => (
        <div key={title} className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-black/10">
            <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black text-white">
              <ServiceIcon type={icon} />
            </div>
          </div>
          <h3 className="mt-6 text-xl font-semibold uppercase">{title}</h3>
          <p className="mt-2 text-sm text-black/70">{text}</p>
        </div>
      ))}
    </section>
  )
}

function Footer() {
  return (
    <footer className="mt-[140px] bg-black text-white">
      <div className="mx-auto grid max-w-[1170px] gap-10 px-4 py-20 md:grid-cols-2 md:px-6 lg:grid-cols-5 xl:px-0">
        <FooterColumn title="Exclusive" items={["Subscribe", 'Get 10% off your first order']}>
          <div className="mt-4 flex h-12 items-center justify-between border border-white px-4 text-sm text-white/40">
            <span>Enter your email</span>
            <SendIcon />
          </div>
        </FooterColumn>
        <FooterColumn title="Support" items={['111 Bijoy sarani, Dhaka,', 'DH 1515, Bangladesh.', 'exclusive@gmail.com', '+88015-88888-9999']} />
        <FooterColumn title="Account" items={['My Account', 'Login / Register', 'Cart', 'Wishlist', 'Shop']} />
        <FooterColumn title="Quick Link" items={['Privacy Policy', 'Terms Of Use', 'FAQ', 'Contact']} />
        <div>
          <h4 className="text-2xl font-semibold">Download App</h4>
          <p className="mt-6 text-xs text-white/70">Save $3 with App New User Only</p>
          <div className="mt-2 flex gap-2">
            <div className="grid h-20 w-20 place-items-center bg-white text-black">QR</div>
            <div className="flex flex-col gap-2">
              <div className="flex h-9 w-[110px] items-center justify-center rounded border border-white text-xs">Google Play</div>
              <div className="flex h-9 w-[110px] items-center justify-center rounded border border-white text-xs">App Store</div>
            </div>
          </div>
          <div className="mt-6 flex gap-6 text-white/80">
            <span>f</span><span>t</span><span>i</span><span>in</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-sm text-white/40">Copyright Rimel 2022. All right reserved</div>
    </footer>
  )
}

function SectionLabel({ label }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-10 w-5 rounded bg-[#db4444]" />
      <span className="text-base font-semibold text-[#db4444]">{label}</span>
    </div>
  )
}

function SliderArrows() {
  return (
    <div className="flex items-center gap-2">
      <CircleArrowButton><ArrowLeftIcon /></CircleArrowButton>
      <CircleArrowButton><ArrowRightIcon /></CircleArrowButton>
    </div>
  )
}

function CircleArrowButton({ children }) {
  return <button className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#f5f5f5]">{children}</button>
}

function PrimaryButton({ children, small = false }) {
  return (
    <button className={small ? 'h-[56px] w-[159px] bg-[#db4444] text-base font-medium text-white' : 'h-[56px] w-[234px] bg-[#db4444] text-base font-medium text-white'}>
      {children}
    </button>
  )
}

function ProductCard({ product, compact = false, explore = false }) {
  return (
    <article>
      <div className="relative bg-[#f5f5f5] px-3 pt-3">
        <span className="absolute left-3 top-3 flex h-[26px] min-w-[55px] items-center justify-center rounded bg-[#db4444] px-3 text-xs text-white">{product.discount || product.badge || '-25%'}</span>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <CircleIcon><HeartMiniIcon /></CircleIcon>
          <CircleIcon><EyeIcon /></CircleIcon>
        </div>
        <div className="flex h-[250px] items-center justify-center px-4 pb-4 pt-8">
          <ProductArt type={product.art} />
        </div>
        {product.cart ? <div className="flex h-[41px] items-center justify-center bg-black text-base text-white">Add To Cart</div> : null}
      </div>
      <div className="mt-4">
        <h3 className="text-base font-medium">{product.name}</h3>
        <div className="mt-2 flex items-center gap-3 text-base font-medium">
          <span className="text-[#db4444]">{product.price}</span>
          {product.oldPrice ? <span className="text-black/50 line-through">{product.oldPrice}</span> : null}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Stars />
          <span className="text-sm font-semibold text-black/50">({product.rating})</span>
        </div>
        {explore && product.colors ? (
          <div className="mt-2 flex gap-2">
            {product.colors.map((color) => (
              <span key={color} className="h-3 w-3 rounded-full border border-black" style={{ backgroundColor: color }} />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  )
}

function CircleIcon({ children }) {
  return <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black">{children}</div>
}

function Stars() {
  return (
    <div className="flex items-center gap-1 text-[#ffad33]">
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} />
      ))}
    </div>
  )
}

function ArrivalCard({ art, className, horizontal = false, text, title }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0">{art}</div>
      <div className={`absolute bottom-8 left-8 z-10 max-w-[255px] text-white ${horizontal ? 'max-w-[255px]' : ''}`}>
        <h3 className="font-display text-2xl font-semibold">{title}</h3>
        <p className="mt-4 text-sm leading-5 text-white/80">{text}</p>
        <button className="mt-4 border-b border-white text-base font-medium">Shop Now</button>
      </div>
    </div>
  )
}

function FooterColumn({ children, items, title }) {
  return (
    <div>
      <h4 className="text-2xl font-semibold">{title}</h4>
      <div className="mt-6 space-y-4 text-base text-white/85">
        {items.map((item) => (
          <div key={item}>{item}</div>
        ))}
      </div>
      {children}
    </div>
  )
}

function Dot({ active = false }) {
  return <span className={`h-3 w-3 rounded-full ${active ? 'bg-[#db4444] ring-2 ring-white' : 'bg-white/50'}`} />
}

function ProductArt({ type }) {
  const arts = {
    gamepad: <GamepadArt />,
    keyboard: <KeyboardArt />,
    monitor: <MonitorArt />,
    chair: <ChairArt />,
    coat: <CoatArt />,
    bag: <BagArt />,
    cooler: <CoolerArt />,
    cabinet: <CabinetArt />,
    dogfood: <DogFoodArt />,
    dslr: <DslrArt />,
    laptop: <LaptopArt />,
    skincare: <SkincareArt />,
    car: <CarArt />,
    boots: <BootsArt />,
    controller: <GamepadBlackArt />,
    jacket: <JacketArt />,
  }

  return arts[type] || <div className="h-36 w-36 rounded-full bg-slate-200" />
}

function CategoryIcon({ active, type }) {
  const color = active ? 'white' : 'currentColor'
  const common = { fill: 'none', stroke: color, strokeWidth: '1.5' }
  switch (type) {
    case 'phone':
      return <svg width="56" height="56" viewBox="0 0 56 56"><rect x="18" y="8" width="20" height="40" rx="3" {...common} /><path d="M24 14h8" {...common} /></svg>
    case 'computer':
      return <svg width="56" height="56" viewBox="0 0 56 56"><rect x="10" y="12" width="36" height="24" rx="2" {...common} /><path d="M22 42h12M18 46h20" {...common} /></svg>
    case 'watch':
      return <svg width="56" height="56" viewBox="0 0 56 56"><rect x="18" y="14" width="20" height="28" rx="6" {...common} /><path d="M23 10h10M23 46h10" {...common} /></svg>
    case 'camera':
      return <svg width="56" height="56" viewBox="0 0 56 56"><rect x="10" y="18" width="36" height="22" rx="3" {...common} /><circle cx="28" cy="29" r="7" {...common} /><path d="M18 18l4-5h12l4 5" {...common} /></svg>
    case 'headphones':
      return <svg width="56" height="56" viewBox="0 0 56 56"><path d="M16 30a12 12 0 1124 0" {...common} /><rect x="14" y="28" width="6" height="12" rx="2" {...common} /><rect x="36" y="28" width="6" height="12" rx="2" {...common} /></svg>
    default:
      return <svg width="56" height="56" viewBox="0 0 56 56"><path d="M18 22h20M28 14v16M16 30l4 10M40 30l-4 10" {...common} /></svg>
  }
}

function ServiceIcon({ type }) {
  switch (type) {
    case 'delivery':
      return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v8H3z" /><path d="M14 10h3l3 3v2h-6z" /><circle cx="7" cy="18" r="1.5" fill="currentColor" stroke="none" /><circle cx="17" cy="18" r="1.5" fill="currentColor" stroke="none" /></svg>
    case 'service':
      return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12a8 8 0 0116 0" /><rect x="3" y="11" width="4" height="7" rx="2" /><rect x="17" y="11" width="4" height="7" rx="2" /></svg>
    default:
      return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3l7 3v6c0 4.2-2.6 7.3-7 9-4.4-1.7-7-4.8-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>
  }
}

function SearchIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" strokeLinecap="round" /></svg> }
function HeartIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20.4L4.8 13.3a4.6 4.6 0 010-6.5 4.5 4.5 0 016.4 0L12 7.6l.8-.8a4.5 4.5 0 016.4 0 4.6 4.6 0 010 6.5z" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function HeartMiniIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20.4L4.8 13.3a4.6 4.6 0 010-6.5 4.5 4.5 0 016.4 0L12 7.6l.8-.8a4.5 4.5 0 016.4 0 4.6 4.6 0 010 6.5z" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function EyeIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2.8 12s3.5-5.6 9.2-5.6 9.2 5.6 9.2 5.6-3.5 5.6-9.2 5.6S2.8 12 2.8 12z" /><circle cx="12" cy="12" r="2.5" /></svg> }
function CartIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3.8 5.2H6l1.8 9.2h10l1.9-7.2H8.1" strokeLinecap="round" strokeLinejoin="round" /><circle cx="10" cy="18.5" r="1.2" fill="currentColor" stroke="none" /><circle cx="17.4" cy="18.5" r="1.2" fill="currentColor" stroke="none" /></svg> }
function ChevronRightIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function ChevronDownIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function ArrowRightIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14" strokeLinecap="round" /><path d="M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function ArrowLeftIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M19 12H5" strokeLinecap="round" /><path d="M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function StarIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.5 5.1 5.6.8-4 3.9 1 5.5-5.1-2.7-5.1 2.7 1-5.5-4-3.9 5.6-.8z" /></svg> }
function SendIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 3L10 14" /><path d="M21 3l-7 18-4-7-7-4 18-7z" /></svg> }
function AppleLogo() { return <svg width="40" height="49" viewBox="0 0 32 40" fill="currentColor"><path d="M20.8 8.7c1.4-1.7 1.2-3.2 1.1-3.8-1.2.1-2.6.9-3.5 2-.8 1-.9 2.2-.8 2.9 1.3.1 2.4-.6 3.2-1.1z" /><path d="M23.6 16.7c0-3.4 2.8-5.1 2.9-5.2-1.6-2.3-4-2.7-4.9-2.7-2.1-.2-4.1 1.2-5.1 1.2s-2.5-1.2-4.2-1.2c-2.2 0-4.2 1.3-5.4 3.3-2.3 4-.6 9.9 1.7 13.1 1.1 1.6 2.4 3.4 4.2 3.3 1.7-.1 2.3-1.1 4.4-1.1s2.6 1.1 4.4 1.1c1.8 0 3-1.7 4.1-3.3.7-1 1.1-1.9 1.4-2.8-.1 0-3.5-1.4-3.5-5.7z" /></svg> }

function HeroPhoneArt() {
  return (
    <svg width="496" height="352" viewBox="0 0 496 352" fill="none">
      <defs>
        <radialGradient id="hero-glow" cx="0" cy="0" r="1" gradientTransform="translate(250 146) rotate(90) scale(124 140)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0a9ff" />
          <stop offset="1" stopColor="#f0a9ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-body" x1="139" y1="20" x2="376" y2="258" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffd0ff" />
          <stop offset="0.38" stopColor="#ca8bf6" />
          <stop offset="1" stopColor="#2a2035" />
        </linearGradient>
      </defs>
      <ellipse cx="250" cy="152" rx="130" ry="112" fill="url(#hero-glow)" />
      <g>
        <rect x="127" y="18" width="250" height="232" rx="35" fill="#2b2233" />
        <rect x="137" y="28" width="230" height="212" rx="30" fill="url(#hero-body)" />
        <rect x="200" y="38" width="104" height="22" rx="11" fill="#151218" />
        <circle cx="192" cy="165" r="34" fill="#0e0e11" />
        <circle cx="254" cy="190" r="34" fill="#0e0e11" />
        <circle cx="210" cy="166" r="18" fill="#383744" />
        <circle cx="272" cy="191" r="18" fill="#383744" />
        <circle cx="224" cy="200" r="13" fill="#1a1b23" />
        <circle cx="224" cy="200" r="6" fill="#737483" />
      </g>
    </svg>
  )
}

function GamepadArt() { return <svg width="190" height="120" viewBox="0 0 190 120" fill="none"><path d="M47 34h82c16 0 28 12 34 31l8 29c2 9-5 17-14 17h-18c-4 0-8-3-10-7l-8-16H69l-8 16c-2 4-6 7-10 7H33c-9 0-16-8-14-17l8-29c6-19 18-31 34-31z" fill="#db2929" /><circle cx="58" cy="72" r="15" fill="#1b1b1b" /><circle cx="133" cy="68" r="15" fill="#1b1b1b" /><rect x="52" y="70" width="12" height="3" rx="1.5" fill="white" /><rect x="56.5" y="65.5" width="3" height="12" rx="1.5" fill="white" /><circle cx="149" cy="54" r="6" fill="#151515" /><circle cx="163" cy="68" r="6" fill="#151515" /><circle cx="149" cy="82" r="6" fill="#151515" /><circle cx="135" cy="68" r="6" fill="#151515" /></svg> }
function KeyboardArt() { return <svg width="180" height="95" viewBox="0 0 180 95" fill="none"><rect x="6" y="22" width="168" height="50" rx="10" fill="#22242b" transform="rotate(-10 6 22)" /><rect x="18" y="28" width="144" height="24" rx="6" fill="url(#kbd)" transform="rotate(-10 18 28)" /><defs><linearGradient id="kbd" x1="18" y1="40" x2="162" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#50e4ff" /><stop offset="0.35" stopColor="#7afe68" /><stop offset="0.7" stopColor="#ffd74a" /><stop offset="1" stopColor="#ff46d2" /></linearGradient></defs></svg> }
function MonitorArt() { return <svg width="190" height="120" viewBox="0 0 190 120" fill="none"><rect x="18" y="16" width="154" height="84" rx="4" fill="#1b1b20" /><rect x="26" y="24" width="138" height="68" rx="2" fill="#7b0a0a" /><path d="M110 38c-26 12-43 28-51 48 14-12 29-17 46-18-14 8-23 19-29 31 18-12 35-18 53-18-4-4-9-8-15-10 18-6 34-15 45-31-16 3-31 2-49-2z" fill="#0a0a0a" opacity=".42" /><rect x="87" y="101" width="16" height="8" rx="2" fill="#20222a" /><path d="M71 113h48" stroke="#24252b" strokeWidth="6" strokeLinecap="round" /></svg> }
function ChairArt() { return <svg width="150" height="140" viewBox="0 0 150 140" fill="none"><path d="M24 34C24 16 38 2 56 2h25c23 0 41 18 41 41v20H24V34z" fill="#bab2aa" /><path d="M14 62c0-10 8-18 18-18h49c25 0 45 20 45 45v7H36c-12 0-22-10-22-22V62z" fill="#d8d1ca" /><path d="M43 95l-10 36M93 95l13 36M30 98l-24 32M108 98l27 31" stroke="#98653a" strokeWidth="4" strokeLinecap="round" /></svg> }
function CoatArt() { return <svg width="140" height="150" viewBox="0 0 140 150" fill="none"><path d="M48 20l22-10 22 10 14 26-11 78H45L34 46l14-26z" fill="#f75f7a" /><path d="M70 10v114" stroke="#d24263" strokeWidth="3" /><path d="M48 20l10 28H35M92 20l-10 28h23" stroke="#e55c79" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function BagArt() { return <svg width="155" height="120" viewBox="0 0 155 120" fill="none"><rect x="20" y="34" width="115" height="72" rx="8" fill="#b39074" /><path d="M49 34c0-17 12-28 28-28s29 11 29 28" stroke="#6a4a32" strokeWidth="5" /><path d="M20 58h115" stroke="#8a674e" strokeWidth="2" strokeDasharray="4 4" /></svg> }
function CoolerArt() { return <svg width="150" height="110" viewBox="0 0 150 110" fill="none"><circle cx="54" cy="56" r="28" fill="#241f3e" /><circle cx="54" cy="56" r="18" fill="#91a4ff" /><circle cx="100" cy="56" r="28" fill="#2f3140" /><circle cx="100" cy="56" r="18" fill="#8ef2ff" /><path d="M10 56h16M124 56h16" stroke="#5f6475" strokeWidth="6" strokeLinecap="round" /></svg> }
function CabinetArt() { return <svg width="150" height="140" viewBox="0 0 150 140" fill="none"><path d="M28 28h84l10 70H18l10-70z" fill="#c08a4d" /><path d="M40 98l-8 30M104 98l10 30" stroke="#7b542f" strokeWidth="4" strokeLinecap="round" /><path d="M66 28v70" stroke="#8b643a" strokeWidth="3" /></svg> }
function DogFoodArt() { return <svg width="120" height="145" viewBox="0 0 120 145" fill="none"><rect x="22" y="10" width="76" height="122" rx="6" fill="#5b3b1f" /><rect x="28" y="18" width="64" height="30" rx="4" fill="#1f1f1f" /><circle cx="60" cy="77" r="26" fill="#fff7cf" /><path d="M47 77h26M60 64v26" stroke="#6f4a2e" strokeWidth="4" strokeLinecap="round" /></svg> }
function DslrArt() { return <svg width="150" height="110" viewBox="0 0 150 110" fill="none"><rect x="20" y="34" width="110" height="52" rx="10" fill="#202327" /><circle cx="78" cy="60" r="22" fill="#141519" /><circle cx="78" cy="60" r="12" fill="#3a3f4d" /><rect x="34" y="24" width="24" height="16" rx="3" fill="#2f333b" /></svg> }
function LaptopArt() { return <svg width="155" height="115" viewBox="0 0 155 115" fill="none"><path d="M42 18h72l12 58H30l12-58z" fill="#0f172a" /><path d="M32 76h94l16 14H16l16-14z" fill="#475569" /><path d="M56 28h44l10 38H46l10-38z" fill="#0ea5e9" opacity=".9" /></svg> }
function SkincareArt() { return <svg width="150" height="130" viewBox="0 0 150 130" fill="none"><rect x="24" y="56" width="102" height="24" rx="4" fill="#c59d6e" /><rect x="42" y="18" width="24" height="52" rx="6" fill="#7d4ec7" /><rect x="80" y="14" width="24" height="56" rx="6" fill="#9b7be3" /><rect x="49" y="10" width="10" height="8" rx="2" fill="#d9d9d9" /><rect x="87" y="8" width="10" height="6" rx="2" fill="#d9d9d9" /></svg> }
function CarArt() { return <svg width="170" height="95" viewBox="0 0 170 95" fill="none"><path d="M38 56l12-20h46l22 20v16H26V60l12-4z" fill="#ef4444" /><circle cx="52" cy="74" r="10" fill="#161616" /><circle cx="106" cy="74" r="10" fill="#161616" /><path d="M56 40h28l12 12H46l10-12z" fill="#fecaca" /></svg> }
function BootsArt() { return <svg width="170" height="100" viewBox="0 0 170 100" fill="none"><path d="M18 62l58-28 16 18-30 18-28 2-16-10z" fill="#d9ff45" /><path d="M84 60l58-28 16 18-30 18-28 2-16-10z" fill="#d9ff45" /><circle cx="53" cy="78" r="5" fill="#111" /><circle cx="119" cy="78" r="5" fill="#db4444" /></svg> }
function GamepadBlackArt() { return <svg width="190" height="120" viewBox="0 0 190 120" fill="none"><path d="M47 34h82c16 0 28 12 34 31l8 29c2 9-5 17-14 17h-18c-4 0-8-3-10-7l-8-16H69l-8 16c-2 4-6 7-10 7H33c-9 0-16-8-14-17l8-29c6-19 18-31 34-31z" fill="#111827" /><circle cx="58" cy="72" r="15" fill="#0b0b0b" /><circle cx="133" cy="68" r="15" fill="#0b0b0b" /><circle cx="149" cy="54" r="6" fill="#ef4444" /><circle cx="163" cy="68" r="6" fill="#ef4444" /><circle cx="149" cy="82" r="6" fill="#ef4444" /><circle cx="135" cy="68" r="6" fill="#ef4444" /></svg> }
function JacketArt() { return <svg width="135" height="150" viewBox="0 0 135 150" fill="none"><path d="M48 18l20-8 20 8 16 28-8 80H39l-8-80 17-28z" fill="#123c3b" /><path d="M68 10v116" stroke="#1d5d5b" strokeWidth="3" /><path d="M48 18l9 24H33M88 18l-9 24h23" stroke="#1a5250" strokeWidth="4" strokeLinecap="round" /></svg> }
function SpeakerBannerArt() { return <svg width="568" height="330" viewBox="0 0 568 330" fill="none"><ellipse cx="304" cy="165" rx="180" ry="110" fill="white" fillOpacity="0.15" /><path d="M120 140c30-78 199-109 308-64 54 22 97 56 98 94 2 59-89 86-212 86S93 242 72 195c-9-20 21-32 48-55z" fill="#1a1a1a" /><ellipse cx="302" cy="194" rx="136" ry="60" fill="#0b0b0b" /><circle cx="186" cy="194" r="24" fill="#232323" /><circle cx="421" cy="193" r="34" fill="#202020" /><rect x="268" y="165" width="32" height="24" rx="4" fill="#d62828" /></svg> }
function PlaystationArt() { return <div className="absolute inset-0 bg-[linear-gradient(180deg,#000_0%,#111_100%)]"><svg className="absolute bottom-0 left-8" width="320" height="540" viewBox="0 0 320 540" fill="none"><path d="M92 42h66v432H92z" fill="#111" /><path d="M162 20h66v456h-66z" fill="#f5f5f5" /><path d="M158 42h8v432h-8z" fill="#2563eb" /></svg></div> }
function WomenCollectionArt() { return <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,#4b5563_0%,#111_45%,#000_100%)]"><svg className="absolute bottom-0 right-8" width="260" height="260" viewBox="0 0 260 260" fill="none"><ellipse cx="140" cy="108" rx="56" ry="62" fill="#111" /><ellipse cx="140" cy="162" rx="88" ry="80" fill="#1f1f1f" /><ellipse cx="142" cy="74" rx="86" ry="22" fill="#222" /></svg></div> }
function SmartSpeakerArt() { return <div className="absolute inset-0 bg-black"><svg className="absolute bottom-4 left-1/2 -translate-x-1/2" width="150" height="180" viewBox="0 0 150 180" fill="none"><rect x="18" y="34" width="114" height="120" rx="16" fill="#7a7a7a" /><circle cx="48" cy="64" r="8" fill="#0ea5e9" /><circle cx="102" cy="64" r="8" fill="#22c55e" /></svg></div> }
function PerfumeArt() { return <div className="absolute inset-0 bg-black"><svg className="absolute bottom-4 right-6" width="180" height="180" viewBox="0 0 180 180" fill="none"><rect x="48" y="62" width="84" height="84" rx="10" fill="#b08968" /><rect x="70" y="34" width="40" height="28" rx="5" fill="#e7d3a5" /><rect x="82" y="18" width="16" height="16" rx="2" fill="#6b7280" /></svg></div> }

export default FigmaHomepage
