import { createUseStyles } from 'react-jss'

export const useStyles = createUseStyles(() => ({
  containerButton: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    alignItems: 'center',
    gap: '2px',
    fontSize: '10px',
    color: '#B0BAC9',
    cursor: 'pointer',
    width: '100%',
    padding: '6px 0',
    '&:hover': {
      cursor: 'pointer',
    },
  },
  icon: {
    fontSize: '20px',
  },
  badge: {
    position: 'absolute',
    top: '-2px',
    right: '10px',
    background: '#1677FF',
    color: 'white',
    borderRadius: '8px',
    fontSize: '8px',
    fontWeight: '700',
    padding: '1px 4px',
  },
  noBadge: {
    display: 'none',
  },
}))
