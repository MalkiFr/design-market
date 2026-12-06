import type { Board } from '../../features/boards'

export const BOARD_FIXTURES: readonly Board[] = [
  {
    id: 'living-room',
    name: 'סלון',
    coverImages: [
      {
        src: import.meta.env.BASE_URL + 'images/pins/living-rooms/living01.jpeg',
        alt: 'עיצוב סלון בהשראה',
        width: 736,
        height: 919,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/living-rooms/living02.jpeg',
        alt: 'עיצוב סלון בהשראה',
        width: 736,
        height: 1349,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/living-rooms/living03.jpeg',
        alt: 'עיצוב סלון בהשראה',
        width: 736,
        height: 1104,
      },
    ],
  },
  {
    id: 'bedroom',
    name: 'חדר שינה',
    coverImages: [
      {
        src: import.meta.env.BASE_URL + 'images/pins/bedrooms/bedroom01.jpeg',
        alt: 'עיצוב חדר שינה בהשראה',
        width: 736,
        height: 981,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/bedrooms/bedroom02.jpeg',
        alt: 'עיצוב חדר שינה בהשראה',
        width: 736,
        height: 736,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/bedrooms/bedroom03.jpeg',
        alt: 'עיצוב חדר שינה בהשראה',
        width: 736,
        height: 901,
      },
    ],
  },
  {
    id: 'kids-room',
    name: 'חדר ילדים',
    coverImages: [
      {
        src: import.meta.env.BASE_URL + 'images/pins/kids-rooms/kids-room01.jpeg',
        alt: 'עיצוב חדר ילדים בהשראה',
        width: 736,
        height: 1308,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/kids-rooms/kids-room02.jpeg',
        alt: 'עיצוב חדר ילדים בהשראה',
        width: 736,
        height: 920,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/kids-rooms/kids-room03.jpeg',
        alt: 'עיצוב חדר ילדים בהשראה',
        width: 564,
        height: 705,
      },
    ],
  },
  {
    id: 'teen-room',
    name: 'חדר נוער',
    coverImages: [
      {
        src: import.meta.env.BASE_URL + 'images/pins/teen-rooms/teen-room01.jpeg',
        alt: 'עיצוב חדר נוער בהשראה',
        width: 735,
        height: 919,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/teen-rooms/teen-room02.jpeg',
        alt: 'עיצוב חדר נוער בהשראה',
        width: 735,
        height: 919,
      },
      {
        src: import.meta.env.BASE_URL + 'images/pins/teen-rooms/teen-room03.jpeg',
        alt: 'עיצוב חדר נוער בהשראה',
        width: 736,
        height: 1312,
      },
    ],
  },
]
