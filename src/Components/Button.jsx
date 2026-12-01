
import React from 'react'

const Button = ({ button, modelId }) => {
  const links = {
    model3: {
      order: 'https://www.tesla.com/model3/design',
      inventory: 'https://www.tesla.com/inventory/new/model3',
    },
    modelY: {
      order: 'https://www.tesla.com/modely/design',
      inventory: 'https://www.tesla.com/inventory/new/modely',
    },
    modelS: {
      order: 'https://www.tesla.com/models/design',
      inventory: 'https://www.tesla.com/inventory/new/models',
    },
    modelX: {
      order: 'https://www.tesla.com/modelx/design',
      inventory: 'https://www.tesla.com/inventory/new/modelx',
    },
    solarPanels: {
      order: 'https://www.tesla.com/solarpanels',
      learn: 'https://www.tesla.com/solarpanels',
    },
    solarRoof: {
      order: 'https://www.tesla.com/solarroof',
      learn: 'https://www.tesla.com/solarroof',
    },
    accessories: {
      order: 'https://shop.tesla.com/',
      shop: 'https://shop.tesla.com/',
    },
  }

  const getLink = (text) => {
    if (text === 'Custom Order') return links[modelId]?.order
    if (text === 'Demo Drive') return 'https://www.tesla.com/drive'
    if (text === 'View Inventory') return links[modelId]?.inventory
    if (text === 'Learn More') return links[modelId]?.learn
    if (text === 'Order Now') return links[modelId]?.order
    if (text === 'Shop More') return links[modelId]?.shop

    return 'https://www.tesla.com/'
  }

  return (
    <div className='flex flex-col items-center justify-center gap-y-3 sm:flex-row sm:gap-y-0 sm:gap-x-4 px-4 sm:px-8'>
      {button.map((text, id) => (
        <a
          key={id}
          href={getLink(text)}
          target='_blank'
          rel='noopener noreferrer'
          className={`w-[85%] max-w-[280px] sm:w-80 sm:max-w-none text-center ${
            id === 0
              ? 'bg-[#393c41] text-white'
              : 'bg-[#e5e6e5] text-black'
          } cursor-pointer rounded-md py-2 px-3 font-medium hover:opacity-80 transition`}
        >
          {text}
        </a>
      ))}
    </div>
  )
}

export default Button
