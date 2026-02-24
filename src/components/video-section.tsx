import { videos } from "@/lib/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

export function VideoSection() {
  return (
    <section className="bg-secondary py-12 md:py-20">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">
          Vídeos e Reviews
        </h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto w-full max-w-sm md:max-w-2xl lg:max-w-4xl"
        >
          <CarouselContent>
            {videos.map((video) => (
              <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-video flex-col items-center justify-center p-2">
                       <iframe
                          className="h-full w-full rounded-lg"
                          src={video.embedUrl.replace('watch?v=', 'embed/')}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                    </CardContent>
                  </Card>
                  <p className="mt-2 text-center text-sm font-medium text-muted-foreground">{video.title}</p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
