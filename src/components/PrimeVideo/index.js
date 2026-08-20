// Write your code here
import {Component} from 'react'

import MoviesSlider from '../MoviesSlider'

import './index.css'

class PrimeVideo extends Component {
  render() {
    const {moviesList} = this.props
    const actionList = moviesList.filter(each => each.categoryId === 'ACTION')
    const comedyList = moviesList.filter(each => each.categoryId === 'COMEDY')
    return (
      <div className="main-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
          alt="prime video"
          className="prime-img"
        />
        <h1 className="genere-heading">Action Movies</h1>
        <MoviesSlider list={actionList} />
        <h1 className="genere-heading">Comedy Movies</h1>
        <MoviesSlider list={comedyList} />
      </div>
    )
  }
}

export default PrimeVideo
