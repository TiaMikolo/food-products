import { useStyles } from './ButtonItem.css'

const ButtonItem = ({ icon, text, number, haveBadge = false, onClick }) => {
  const classes = useStyles()
  return (
    <div className={classes.containerButton} onClick={onClick}>
      <span className={classes.icon}>{icon}</span>
      <span className={classes.text}>{text}</span>
      <span className={haveBadge ? classes.badge : classes.noBadge}>{number}</span>
    </div>
  )
}
export default ButtonItem
