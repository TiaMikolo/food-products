import * as medias from './responsiveMedias'
import ResponsiveWrapper from 'react-responsive'

const media = '@media '
export const miniMobile = media + medias.miniMobile
export const mobile = media + medias.mobile
export const tablet = media + medias.tablet
export const desktop = media + medias.desktop

export const Mobile = props => <ResponsiveWrapper {...props} maxWidth={600} />
export const Tablet = props => <ResponsiveWrapper {...props} minWidth={601} maxWidth={1023} />
export const MobileTablet = props => <ResponsiveWrapper {...props} maxWidth={1023} />
export const TabletDesktop = props => <ResponsiveWrapper {...props} minWidth={601} />
export const Desktop = props => <ResponsiveWrapper {...props} minWidth={1024} />
