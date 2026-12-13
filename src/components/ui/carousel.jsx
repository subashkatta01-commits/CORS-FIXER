import * as React from "react"
import { cn } from "@/lib/utils"
import * as CarouselPrimitive from "@radix-ui/react-carousel"

const Carousel = React.forwardRef(({ className, ...props }, ref) => (
  <CarouselPrimitive.Root
    ref={ref}
    className={cn("relative", className)}
    {...props}
  />
))
Carousel.displayName = CarouselPrimitive.Root.displayName

const CarouselContent = React.forwardRef(({ className, ...props }, ref) => (
  <CarouselPrimitive.Viewport
    ref={ref}
    className={cn("aspect-video overflow-hidden", className)}
    {...props}
  />
))
CarouselContent.displayName = CarouselPrimitive.Viewport.displayName

const CarouselItem = React.forwardRef(({ className, ...props }, ref) => (
  <CarouselPrimitive.Item
    ref={ref}
    className={cn(
      "flex h-full w-full shrink-0 items-center justify-center border-b border-border transition-colors",
      className,
    )}
    {...props}
  />
))
CarouselItem.displayName = CarouselPrimitive.Item.displayName

export { Carousel, CarouselContent, CarouselItem }
