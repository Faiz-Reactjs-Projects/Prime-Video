// Write your code here
import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'
import {IoMdClose} from 'react-icons/io'

import './index.css'

const MovieItem = props => {
  const {each} = props
  console.log(`https://www.youtube.com/embed/${each.videoUrl.split('v=')[1]}`)
  return (
    <div>
      <Popup
        className="popup-content"
        modal
        trigger={
          <img
            src={each.thumbnailUrl}
            alt="thumbnail"
            className="thumbnailUrl"
          />
        }
      >
        {close => (
          <div className="popup-item">
            <button
              type="button"
              data-testid="closeButton"
              onClick={() => close()}
              className="trigger-button"
            >
              <IoMdClose />
            </button>
            <div>
              <iframe
                src={`https://www.youtube.com/embed/${
                  each.videoUrl.split('v=')[1]
                }`}
                title="movie video"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="video-player"
              />
            </div>
          </div>
        )}
      </Popup>
    </div>
  )
}

export default MovieItem
