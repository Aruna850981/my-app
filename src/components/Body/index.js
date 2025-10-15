// Write your code here
import './index.css'
import ConfigurationContext from '../../context/ConfigurationContext'

const Body = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {showContent, showLeftNavbar, showRightNavbar} = value

      return (
        <div className="bodyContainer">
          {showContent ? (
            <div className="content">
              <h1 className="title">Content</h1>
              <p className="text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam.
              </p>
            </div>
          ) : null}
          {showLeftNavbar ? (
            <div className="leftNavbarcont">
              <h1 className="title">Left Navbar Menu</h1>
              <ul className="listContainer">
                <li className="listItem">Item 1</li>
                <li className="listItem">Item 2</li>
                <li className="listItem">Item 3</li>
                <li className="listItem">Item 4</li>
              </ul>
            </div>
          ) : null}
          {showRightNavbar ? (
            <div className="rightNavbarcont">
              <h1 className="title">Right Navbar</h1>
              <div className="box">
                <p className="ad">Ad 1</p>
                <p className="ad">Ad 2</p>
              </div>
            </div>
          ) : null}
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)
export default Body
