// Write your code here
import ConfigurationContext from '../../context/ConfigurationContext'
import './index.css'

const ConfigurationController = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {
        showContent,
        showLeftNavbar,
        showRightNavbar,
        onToggleShowContent,
        onToggleShowLeftNavbar,
        onToggleShowRightNavbar,
      } = value
      const changeContent = () => {
        onToggleShowContent()
      }
      const changeleftNavbar = event => {
        onToggleShowLeftNavbar(event.target.value)
      }
      const changeRightNavbar = event => {
        onToggleShowRightNavbar(event.target.value)
      }

      return (
        <div className="controllerContainer">
          <h1 className="heading">Layout</h1>
          <div className="chekboxContainer">
            <div className="checkBoxItem">
              <input
                type="checkbox"
                id="content"
                checked={showContent}
                onChange={changeContent}
              />
              <label htmlFor="content">Content</label>
            </div>
            <div className="checkBoxItem">
              <input
                type="checkbox"
                id="leftNav"
                checked={showLeftNavbar}
                onChange={changeleftNavbar}
              />
              <label htmlFor="leftNav">Left Navbar</label>
            </div>
            <div className="checkBoxItem">
              <input
                type="checkbox"
                id="rightav"
                checked={showRightNavbar}
                onChange={changeRightNavbar}
              />
              <label htmlFor="rightav">Right Navbar</label>
            </div>
          </div>
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)
export default ConfigurationController
