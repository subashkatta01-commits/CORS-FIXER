import { useState, useEffect } from "react"

export function useResponsiveImage({ src, widths = [320, 640, 960, 1280] }) {
  const [imageSrc, setImageSrc] = useState(src)

  useEffect(() => {
    const selectSource = () => {
      const width = window.innerWidth * window.devicePixelRatio
      const closest = widths.reduce((prev, curr) => {
        return Math.abs(curr - width) < Math.abs(prev - width) ? curr : prev
      })
      if (src.includes("{width}")) {
        setImageSrc(src.replace("{width}", closest))
      }
    }

    selectSource()
    window.addEventListener("resize", selectSource)
    return () => window.removeEventListener("resize", selectSource)
  }, [src, widths])

  return imageSrc
}
