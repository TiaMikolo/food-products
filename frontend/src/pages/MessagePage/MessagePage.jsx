import { useState } from 'react'
import ChatMessageContainer from '../../containers/MessageContainer/ChatMessageContainer/ChatMessageContainer'
import LeftMessageContainer from '../../containers/MessageContainer/LeftMessageContainer/LeftMessageContainer'
import RightMessageContainer from '../../containers/MessageContainer/RightMessageContainer/RightMessageContainer'
import { Mobile, TabletDesktop } from '../../utils/responsive'
import { useStyles } from './MessagePage.css'

const RenderMessageContainer = navigator => {
  switch (navigator) {
    case 0:
      return <LeftMessageContainer />
    case 1:
      return <ChatMessageContainer />
    case 2:
      return <RightMessageContainer />
    default:
      return <ChatMessageContainer />
  }
}

const MessagePage = () => {
  const classes = useStyles()
  const [navigator, setNavigator] = useState(0)

  return (
    <>
      <TabletDesktop>
        <div className={classes.root}>
          <LeftMessageContainer />
          <ChatMessageContainer />
          <RightMessageContainer />
        </div>
      </TabletDesktop>
      <Mobile>
        <div className={classes.root}>{RenderMessageContainer(navigator)}</div>
      </Mobile>
    </>
  )
}

export default MessagePage
