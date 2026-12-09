import { site } from './site'

export const themeStyle = {
  '--blue': site.theme.blue,
  '--cream': site.theme.cream,
  '--navy': site.theme.navy,
  '--lime': site.theme.lime,
  '--pale-blue': site.theme.paleBlue,
  '--product-backdrop': `url("${site.decorations.productBackdrop}")`,
  '--scallop-image': `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="20" viewBox="0 0 48 20"><path fill="${site.theme.blue}" d="M0 0H48V3C40 3 35 17 24 17C13 17 8 3 0 3Z"/></svg>`)}")`,
}
