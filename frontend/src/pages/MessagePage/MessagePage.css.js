import { createUseStyles } from 'react-jss'

export const useStyles = createUseStyles(() => ({
  root: {
    display: 'flex',
    height: '100vh',
    overflow: 'hidden',
  },
  chatContainer: {
    height: 'calc(100vh - 53px)',
  },
}))
