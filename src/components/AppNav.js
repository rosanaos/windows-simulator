import { ReactComponent as Close } from "./../images/close.svg";

export default function AppNav({ appName }) {
  return (
    <div className="appNav">
      <div></div>
      <div className="windowapp">{appName}</div>
      <div className="appnav-close">
        <div className="icon-close">x</div>
      </div>
    </div>
  );
}
