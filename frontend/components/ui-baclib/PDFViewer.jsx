'use client'

import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { RefreshCw, Maximize2, Minimize2, X, Download, ChevronLeft, ChevronRight } from 'lucide-react'
import Button from './Button'
import LoadingState from './LoadingState'

// Message fallback exact
const PDF_FALLBACK_MESSAGE = 'Votre document ne se charge pas ? Cliquez pour réessayer…'

export default function PDFViewer({
  src,
  title,
  className,
  onClose,
  downloadUrl,
  fullScreenMobile = true,
}) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const iframeRef = useRef(null)

  // Gérer le plein écran sur mobile
  useEffect(() => {
    if (fullScreenMobile && window.innerWidth < 768) {
      setIsFullScreen(true)
    }
  }, [fullScreenMobile])

  // Bloquer le scroll en plein écran
  useEffect(() => {
    if (isFullScreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isFullScreen])

  const handleLoad = () => {
    setIsLoading(false)
    setHasError(false)
  }

  const handleError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  const handleRetry = () => {
    setIsLoading(true)
    setHasError(false)
    setRetryCount((c) => c + 1)
  }

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen)
  }

  const handleDownload = () => {
    if (downloadUrl || src) {
      window.open(downloadUrl || src, '_blank')
    }
  }

  const containerClasses = cn(
    'bg-background border rounded-lg overflow-hidden',
    isFullScreen && 'fixed inset-0 z-50 rounded-none border-0',
    className
  )

  return (
    <div className={containerClasses}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b bg-muted/30">
        <div className="flex items-center gap-2 min-w-0">
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-muted rounded transition-colors"
              aria-label="Fermer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          {title && (
            <span className="text-sm font-medium truncate">{title}</span>
          )}
        </div>

        <div className="flex items-center gap-1">
          {(downloadUrl || src) && (
            <button
              onClick={handleDownload}
              className="p-1.5 hover:bg-muted rounded transition-colors"
              aria-label="Télécharger"
            >
              <Download className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={toggleFullScreen}
            className="p-1.5 hover:bg-muted rounded transition-colors"
            aria-label={isFullScreen ? 'Quitter plein écran' : 'Plein écran'}
          >
            {isFullScreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div
        className={cn(
          'relative bg-muted',
          isFullScreen ? 'h-[calc(100vh-53px)]' : 'h-[500px] sm:h-[600px]'
        )}
      >
        {/* Loading */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background">
            <LoadingState message="Chargement en cours…" />
          </div>
        )}

        {/* Error / Fallback */}
        {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background p-4">
            <p className="text-muted-foreground text-center mb-4">
              {PDF_FALLBACK_MESSAGE}
            </p>
            <Button onClick={handleRetry} variant="secondary">
              <RefreshCw className="h-4 w-4 mr-2" />
              Réessayer
            </Button>
          </div>
        )}

        {/* PDF iframe */}
        {!hasError && (
          <iframe
            ref={iframeRef}
            key={retryCount}
            src={src}
            title={title || 'Document PDF'}
            className="w-full h-full"
            onLoad={handleLoad}
            onError={handleError}
          />
        )}
      </div>
    </div>
  )
}

// Viewer en modal plein écran
PDFViewer.Modal = function PDFViewerModal({
  isOpen,
  onClose,
  src,
  title,
  downloadUrl,
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/90">
      <PDFViewer
        src={src}
        title={title}
        downloadUrl={downloadUrl}
        onClose={onClose}
        fullScreenMobile={false}
        className="h-full rounded-none border-0"
      />
    </div>
  )
}
