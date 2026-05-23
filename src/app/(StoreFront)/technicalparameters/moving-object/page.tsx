import { Move, Settings, ArrowRightCircle, Gauge, Package } from "lucide-react";

export default function MovingObjectTRIZ() {
  return (
    <div className=" bg-gray-50 flex justify-center py-20">
      <div className="w-full max-w-7xl bg-white rounded-xl shadow-md p-8 space-y-8">
        {/* Title */}
        <h1 className="text-center text-2xl font-semibold text-orange-500">
          Moving object (TRIZ parameter meaning)
        </h1>

        {/* Definition */}
        <section className="space-y-4">
          <p className="text-gray-700">
            <strong>A moving object</strong> is any object that{" "}
            <strong>can change its position in space</strong> during the
            situation you’re analyzing—either:
          </p>

          {/* Box 1 */}
          <div className="border rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 font-semibold">
              <Move className="text-orange-500" size={18} />
              <span>1. By its own action</span>
            </div>
            <p className="text-sm text-gray-600">(self-driven / actuated)</p>
            <p className="text-sm text-gray-600">
              <strong>Examples:</strong> robot, drone, vehicle, powered conveyor
              shuttle, motorized tool head, AGV.
            </p>
          </div>

          {/* Box 2 */}
          <div className="border rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 font-semibold">
              <ArrowRightCircle className="text-orange-500" size={18} />
              <span>2. Because external forces move it</span>
            </div>
            <p className="text-sm text-gray-600">
              <strong>Examples:</strong> a package carried by a worker, a part
              sliding down a chute, a cart pushed manually, a component
              transported by a conveyor, a workpiece moved by a robot gripper.
            </p>
          </div>
        </section>

        {/* TRIZ Practice */}
        <section className="space-y-3">
          <h2 className="font-semibold text-gray-800">
            What counts as “moving” in TRIZ practice:
          </h2>

          <div className="border rounded-lg p-4 space-y-2 text-sm text-gray-700">
            <p>
              TRIZ uses “moving” in a{" "}
              <strong>functional and contextual sense</strong>:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                If the object’s position is intentionally changed as part of the
                main function (transporting, scanning, delivering, feeding,
                repositioning, aligning), treat it as moving.
              </li>
              <li>
                If motion is only vibration/noise and doesn’t matter to the
                function, you might still model it as “stationary” for that
                analysis.
              </li>
            </ul>
          </div>
        </section>

        {/* Engineering implications */}
        <section className="space-y-3">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <Settings size={18} className="text-orange-500" />
            Key engineering implications
          </h2>

          <div className="border rounded-lg p-4 text-sm text-gray-700">
            <p className="mb-2">
              When an object is “moving”, design trade-offs often involve:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Inertial effects (acceleration/deceleration loads)</li>
              <li>
                Stability during motion (tipping, sloshing, sway, vibration)
              </li>
              <li>Energy/Power required to move</li>
              <li>Wear and friction (rolling/sliding contact)</li>
              <li>Safety (collision risk, guarding)</li>
              <li>Portability constraints (size/weight/ergonomics)</li>
            </ul>
          </div>
        </section>

        {/* Measurable attributes */}
        <section className="space-y-3">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <Gauge size={18} className="text-orange-500" />
            Typical measurable attributes you may be improving (examples)
          </h2>

          <div className="border rounded-lg p-4 text-sm text-gray-700">
            <ul className="list-disc pl-5 space-y-1">
              <li>Weight/length/area/volume of the moving object</li>
              <li>Speed, acceleration, travel time</li>
              <li>Energy/Power required to move</li>
              <li>Dynamic loads, vibration levels during motion</li>
              <li>Positioning repeatability while moving (if applicable)</li>
              <li>Portability constraints (size/weight/ergonomics)</li>
            </ul>
          </div>
        </section>

        {/* Examples */}
        <section className="space-y-3">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <Package size={18} className="text-orange-500" />
            Quick examples (to remove ambiguity)
          </h2>

          <div className="border rounded-lg p-4 text-sm text-gray-700">
            <ul className="list-disc pl-5 space-y-1">
              <li>
                A handheld drill: the drill is a moving object (it’s
                repositioned constantly by the user).
              </li>
              <li>
                A CNC spindle head moving on rails: moving object (even though
                the whole machine stays in place).
              </li>
              <li>
                A workpiece on a conveyor: moving object relative to the factory
                floor.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
