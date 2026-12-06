import { site } from './site'

export const themeStyle = {
  '--blue': site.theme.blue,
  '--cream': site.theme.cream,
  '--navy': site.theme.navy,
  '--lime': site.theme.lime,
  '--pale-blue': site.theme.paleBlue,
  '--product-backdrop': `url("${site.decorations.productBackdrop}")`,
  '--scallop-image': `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="20" viewBox="0 0 48 20"><path fill="${site.theme.blue}" d="M0 0H48C46 7 39 20 24 20C9 20 2 7 0 0Z"/></svg>`)}")`,
}
