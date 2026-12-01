
import React, { useState } from 'react'

import { hero } from '../Constant'
import { downArrow } from '../assets'
import Button from './Button'

const Hero = () => {
  const [activeDetails, setActiveDetails] = useState(null)

  return (
    <section id="home">
      {hero.map(({ id, img, title, desc, button }) => (
        <div
          id={id}
          key={id}
          className='relative flex flex-col items-center justify-center'
        >
          <img
            src={img}
            alt={title}
            className="h-[70vh] min-h-[500px] sm:h-screen w-full object-cover"
          />

          <div className='absolute inset-0 flex flex-col w-full items-center justify-between pt-20 sm:pt-24 pb-6 sm:pb-10'>

            <div className='flex flex-col items-center'>
              <h1 className='text-3xl sm:text-4xl md:text-5xl font-medium text-center px-3'>
                {title}
              </h1>

              <p className='text-base sm:text-xl text-center px-3'>
                {desc}
              </p>
            </div>

            <div className='flex flex-col w-full gap-y-6 sm:flex translate-y-6 sm:translate-y-0'>
              <Button button={button} modelId={id} />

              <button
                onClick={() => setActiveDetails(activeDetails === id ? null : id)}
                aria-label="Show details"
                className="mx-auto"
              >
                <img
                  src={downArrow}
                  alt="Show details"
                  className="mb-12 h-8 animate-bounce cursor-pointer"
                />
              </button>
            </div>
          </div>

          {activeDetails === id && (
            <div className="absolute bottom-24 left-1/2 z-30 w-[90%] max-w-lg -translate-x-1/2 rounded-xl bg-white/95 p-5 text-center shadow-2xl sm:bottom-28 sm:p-8">

              <button
                onClick={() => setActiveDetails(null)}
                className="absolute right-3 top-2 text-xl text-gray-500"
              >
                ✕
              </button>

              <h2 className="text-2xl font-semibold">
                {title}
              </h2>

              <p className="mt-3 text-gray-600">
                {desc || 'Explore Tesla Accessories'}
              </p>

              <a
                href={`https://www.tesla.com/${id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-md bg-black px-8 py-3 text-white hover:bg-gray-700"
              >
                Explore {title}
              </a>

            </div>
          )}

        </div>
      ))}
    </section>
  )
}

export default Hero
