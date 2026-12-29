import { useEffect, useRef, useState } from "react";

export default function NightLamp() {
  const [isOn, setIsOn] = useState(false);
  const pullStartY = useRef(null);

  // Apply selected theme to the entire website
  useEffect(() => {
    if (isOn) {
      document.documentElement.setAttribute("data-theme", "golden");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [isOn]);

  // Start pulling the rope
  const handlePointerDown = (e) => {
    pullStartY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  // Detect downward rope pull
  const handlePointerUp = (e) => {
    if (pullStartY.current === null) return;

    const pullDistance = e.clientY - pullStartY.current;

    if (pullDistance >= 20) {
      setIsOn((previous) => !previous);
    }

    pullStartY.current = null;
  };

  return (
    <div className={`night-lamp-container ${isOn ? "is-on" : ""}`}>
      <div className="lamp-aura"></div>

      <div className="lamp-wall-mount">
        <span className="mount-screw screw-top"></span>
        <span className="mount-screw screw-bottom"></span>
      </div>

      <div className="lamp-arm">
        <span className="arm-joint"></span>
      </div>

      <div className="lamp-shade">
        <div className="lamp-reflector"></div>
        <div className="lamp-bulb"></div>
      </div>

      <div className="lamp-rope">
        <button
          className="lamp-pull"
          type="button"
          aria-label="Pull lamp to change theme"
          aria-pressed={isOn}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pullStartY.current = null;
          }}
          onClick={(e) => {
            // Keyboard accessibility
            if (e.detail === 0) {
              setIsOn((previous) => !previous);
            }
          }}>
          <span></span>
        </button>
      </div>
    </div>
  );
}
