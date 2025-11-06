"use client"

import { TextScroll } from "./ui/text-scroll"


export function TextScrollDemo() {
  return (
    <TextScroll
      className="font-display text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-7xl font-semibold tracking-tighter text-black dark:text-white md:leading-[3rem] lg:leading-[4rem] xl:leading-[5rem]"
      text="Order Now  "
      default_velocity={5}
    />
  )
}