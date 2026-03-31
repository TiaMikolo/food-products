import { useState } from 'react'
import ChatMessageContainer from '../../containers/MessageContainer/ChatMessageContainer/ChatMessageContainer'
import LeftMessageContainer from '../../containers/MessageContainer/LeftMessageContainer/LeftMessageContainer'
import RightMessageContainer from '../../containers/MessageContainer/RightMessageContainer/RightMessageContainer'
import { Mobile, TabletDesktop } from '../../utils/responsive'
import { useStyles } from './MessagePage.css'
import ButtonNav from '../../components/ButtonNav/ButtonNav'

const RenderMessageContainer = (navigator, classChatContainer) => {
  switch (navigator) {
    case 0:
      return <LeftMessageContainer />
    case 1:
      return <ChatMessageContainer classChatContainer={classChatContainer} />
    case 2:
      return <RightMessageContainer />
    default:
      return <ChatMessageContainer classChatContainer={classChatContainer} />
  }
}

const items = [
  { id: 0, icon: '💬', text: 'Messages', badge: '2' },
  { id: 1, icon: '👥', text: 'Amis' },
  { id: 2, icon: '🏠', text: 'Rooms' },
  { id: 3, icon: '👤', text: 'Profil' },
]

const MessagePage = () => {
  const classes = useStyles()
  const [navigator, setNavigator] = useState(0)

  const onClickButtonNav = id => {
    setNavigator(id)
  }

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
        <div className={classes.root}>
          {RenderMessageContainer(navigator, classes.chatContainer)}
        </div>
        <ButtonNav items={items} onClick={onClickButtonNav} />
      </Mobile>
    </>
  )
}

export default MessagePage
