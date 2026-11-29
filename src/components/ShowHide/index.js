import './index.css'

import {Component} from 'react'

class ShowHide extends Component {
  state = {firstname: false, lastname: false}
  firstnamebtn = () =>
    this.setState(prevState => ({
      firstname: !prevState.firstname,
    }))
  lastnamebtn = () =>
    this.setState(prevState => ({
      lastname: !prevState.lastname,
    }))

  render() {
    const {firstname, lastname} = this.state
    return (
      <div className="bgcontainer">
        <h1 className="heading">Show/Hide </h1>
        <div className="card">
          <div className="showhide">
            <button type="button" onClick={this.firstnamebtn}>
              Show/Hide Firstname
            </button>
            {firstname ? <p className="para">Joe</p> : null}
          </div>

          <div className="showhide">
            <button type="button" onClick={this.lastnamebtn}>
              Show/Hide Lastname
            </button>
          </div>
          {lastname ? <p className="para">jonas</p> : null}
        </div>
      </div>
    )
  }
}

export default ShowHide
