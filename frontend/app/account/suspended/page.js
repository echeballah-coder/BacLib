import PageTitle from '@/components/navigation/PageTitle'

export default function SuspendedPage() {
  return (
    <div className="baclib-page">
      <div className="baclib-container max-w-md mx-auto">
        <PageTitle 
          title="Compte suspendu" 
          subtitle="Votre compte a été suspendu"
        />

        {/* Placeholder Content */}
        <div className="baclib-card p-6 sm:p-8 border-error">
          <p className="text-center text-muted-foreground">
            {/* TODO: Message de suspension et contact support */}
            Contenu à venir
          </p>
        </div>
      </div>
    </div>
  )
}
