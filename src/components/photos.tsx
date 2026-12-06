import Image from 'next/image'
import { photos } from '@/data/site'

export function Photos() {
  return (
    <section id="photos" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
        <h2 className="section-title" data-reveal>
          Photos
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {photos.map((photo) => (
            <figure key={photo.src} data-reveal className="photo-frame">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-auto w-full rounded-md"
              />
              <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
