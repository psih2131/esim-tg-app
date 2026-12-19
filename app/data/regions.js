import europe from '~/assets/image/regions/europe.jpg'
import asia from '~/assets/image/regions/asia.webp'
import africa from '~/assets/image/regions/afrika.jpg'
import southAmerica from '~/assets/image/regions/sous-amerika.jpg'
import australia from '~/assets/image/regions/australia.jpg'
import northAmerica from '~/assets/image/regions/north-america.jpg'

export const regions = [
    {
        id: 'europe',
        image: europe,
        name: 'Европа',
        count: '50 стран',
        to: '/catalog/regions/europe',
        tall: true,
    },
    {
        id: 'africa',
        image: africa,
        name: 'Африка',
        count: '47 стран',
        to: '/catalog/regions/africa',
        tall: false,
    },
    {
        id: 'australia',
        image: australia,
        name: 'Австралия и Океания',
        count: '11 стран',
        to: '/catalog/regions/australia',
        tall: false,
    },
    {
        id: 'asia',
        image: asia,
        name: 'Азия',
        count: '41 страна',
        to: '/catalog/regions/asia',
        tall: false,
    },
    {
        id: 'south-america',
        image: southAmerica,
        name: 'Южная Америка',
        count: '13 стран',
        to: '/catalog/regions/south-america',
        tall: true,
    },
    {
        id: 'north-america',
        image: northAmerica,
        name: 'Северная Америка',
        count: '36 стран',
        to: '/catalog/regions/north-america',
        tall: false,
    },
]
