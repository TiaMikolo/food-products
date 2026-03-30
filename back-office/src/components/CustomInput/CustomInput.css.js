import { createUseStyles } from 'react-jss'

export const useStyles = createUseStyles(() => ({
  input: {
    width: '340px',
    '@media (max-width : 450px)': {
      width: '200px',
    },
  },
}))
