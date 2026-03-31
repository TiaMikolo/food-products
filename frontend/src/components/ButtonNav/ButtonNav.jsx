import ButtonItem from '../ButtonItem/ButtonItem'
import { useStyles } from './ButtonNav.css'

const ButtonNav = ({ items, onClick }) => {
  const classes = useStyles()

  return (
    <div className={classes.buttonNavContainer}>
      {items?.map(item => (
        <ButtonItem
          key={item.id}
          icon={item.icon}
          text={item.text}
          number={item.badge}
          haveBadge={item.badge}
          onClick={() => onClick(item.id)}
        />
      ))}
    </div>
  )
}

export default ButtonNav
