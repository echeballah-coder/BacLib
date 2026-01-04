export default function PageTitle({ title, subtitle }) {
  return (
    <div className="mb-6 sm:mb-8">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  )
}
