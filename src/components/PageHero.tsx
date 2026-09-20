interface PageHeroProps {
  title: string
  subtitle?: string
}

// Plain, light page header used at the top of interior pages.
export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="page-head">
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p className="page-head-sub">{subtitle}</p>}
      </div>
    </section>
  )
}
