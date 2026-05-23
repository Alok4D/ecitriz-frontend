/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Info,
  MoveRight,
  Anchor,
  Settings,
  Ruler,
  CheckCircle,
} from "lucide-react";

const Card = ({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: any;
  children: React.ReactNode;
}) => (
  <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-3">
    <div className="flex items-center gap-2 font-semibold text-gray-900">
      <Icon className="w-5 h-5 text-orange-500" />
      <h3>{title}</h3>
    </div>
    <div className="text-gray-700 text-sm leading-relaxed space-y-2">
      {children}
    </div>
  </div>
);

const MovingObjectMeaning = () => {
  return (
    <div className="max-w-7xl mx-auto py-20 space-y-6">
      {/* Title */}
      <h1 className="text-center text-2xl font-semibold text-orange-500">
        Moving object (TRIZ parameter meaning)
      </h1>

      {/* Definition */}
      <Card title="Definition" icon={Info}>
        <p>
          A stationary object is any object that <b>does not change</b> its
          position in space during the situation you’re analyzing—again either:
        </p>
        <ul className="list-decimal pl-5 space-y-1">
          <li>
            It <b>doesn’t move by itself</b>, and
          </li>
          <li>
            It is <b>not being moved by external forces</b> (in the operating
            scenario).
          </li>
        </ul>
        <p className="font-medium">
          TRIZ emphasizes an important idea: decide “stationary” based on the
          conditions of use.
        </p>
      </Card>

      {/* Functional Meaning */}
      <Card title="TRIZ functional interpretation" icon={MoveRight}>
        <p>
          TRIZ uses “moving” in a <b>functional and contextual sense</b>.
        </p>
        <p>
          An object is treated as stationary if it acts as the{" "}
          <b>fixed base, support, environment, or reference</b> while the
          function happens:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Machine bed, fixture, frame, building structure, anchored tank,
            mounted bracket, workstation, wall, floor.
          </li>
          <li>
            Also components that are <b>constrained</b> (clamped/bolted) for the
            operation, even if they could be moved in another context.
          </li>
        </ul>
      </Card>

      {/* Conditions of use */}
      <Card title='Why "conditions of use" matters' icon={Settings}>
        <p>
          Motion is always relative to a reference. In engineering analysis, you
          choose the reference that matches the real use case:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            A car seat is stationary relative to the car interior (even though
            the car moves relative to the road).
          </li>
          <li>
            A fixture is stationary relative to the machine table, even if the
            entire machine is on a truck during transport.
          </li>
        </ul>
      </Card>

      {/* Engineering implications */}
      <Card title="Key engineering implications" icon={Anchor}>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <b>Structural stiffness/strength</b> (holding loads without
            deflection)
          </li>
          <li>
            <b>Stability and anchoring</b> (no shifting, no creep)
          </li>
          <li>
            <b>Precision alignment</b> (maintaining geometry)
          </li>
          <li>
            <b>Heat dissipation</b> (often easier with stationary mass)
          </li>
          <li>
            <b>Accessibility/maintainability</b> (clearances, service paths)
          </li>
        </ul>
      </Card>

      {/* Measurable attributes */}
      <Card
        title="Typical measurable attributes you may be improving"
        icon={Ruler}
      >
        <ul className="list-disc pl-5 space-y-1">
          <li>Weight / length / area / volume of the stationary object</li>
          <li>Rigidity, deflection, settling</li>
          <li>Strength, fatigue life, static load capacity</li>
          <li>Installation footprint and mounting constraints</li>
          <li>Ease of manufacture/repair of the fixed structure</li>
        </ul>
      </Card>

      {/* Examples */}
      <Card title="Quick examples (to remove ambiguity)" icon={CheckCircle}>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            A <b>bolted machine frame</b>: stationary object.
          </li>
          <li>
            A <b>wall-mounted phone holder base</b>: stationary object (during
            use).
          </li>
          <li>
            A <b>clamped workpiece</b>: stationary object (during machining),
            even if it was moved earlier.
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default MovingObjectMeaning;
