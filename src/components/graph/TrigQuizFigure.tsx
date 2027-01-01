import { fitTriangleScale, RightTriangleDiagram } from "@/components/graph/RightTriangleDiagram";
import { rightFromHypAngle, rightFromLegs } from "@/lib/trig";
import type { GeometryFigure } from "@/lib/quiz";

/** Renders the Right Triangles quiz figures (single right triangle, similar pair). */
export function TrigFigureView({ figure }: { figure: GeometryFigure }) {
  if (figure.kind === "trig-right") {
    const tri = rightFromLegs(figure.a, figure.b) ?? rightFromLegs(3, 4);
    if (!tri) return null;
    return (
      <RightTriangleDiagram
        a={tri.a}
        b={tri.b}
        reference={figure.reference ?? "A"}
        sideText={figure.sideText}
        angleText={figure.angleText}
        highlight={figure.highlight}
        showRightLabel={figure.showRightLabel}
        className="geo-quiz-svg"
        width={440}
        height={264}
        ariaLabel={
          figure.ariaLabel ??
          "A right triangle with the right angle marked and labels on its sides and angles."
        }
      />
    );
  }

  if (figure.kind === "trig-similar") {
    const first = rightFromHypAngle(figure.firstHyp, figure.angle);
    const second = rightFromHypAngle(figure.secondHyp, figure.angle);
    if (!first || !second) return null;
    const theta = `${figure.angle}°`;
    // Shared scale from the larger triangle: the smaller one is drawn at its true relative size.
    const sharedScale = fitTriangleScale(second.a, second.b, 240, 188);
    return (
      <div
        className="trig-pair trig-pair-quiz"
        role="group"
        aria-label={
          figure.ariaLabel ??
          `Two similar right triangles sharing a ${figure.angle} degree angle, drawn at different sizes.`
        }
      >
        <RightTriangleDiagram
          a={first.a}
          b={first.b}
          reference="A"
          sideText={{ a: figure.firstLabels.opposite, b: null, c: figure.firstLabels.hypotenuse }}
          angleText={{ A: null, B: null }}
          vertexLabels={{ A: null, B: null, C: null }}
          width={240}
          height={188}
          fixedScale={sharedScale}
          ariaLabel={`Smaller right triangle with reference angle ${theta}, opposite side ${figure.firstLabels.opposite}, and hypotenuse ${figure.firstLabels.hypotenuse}.`}
        />
        <RightTriangleDiagram
          a={second.a}
          b={second.b}
          reference="A"
          sideText={{ a: figure.secondLabels.opposite, b: null, c: figure.secondLabels.hypotenuse }}
          angleText={{ A: theta, B: null }}
          vertexLabels={{ A: null, B: null, C: null }}
          width={240}
          height={188}
          fixedScale={sharedScale}
          ariaLabel={`Larger right triangle with reference angle ${theta}, opposite side ${figure.secondLabels.opposite}, and hypotenuse ${figure.secondLabels.hypotenuse}.`}
        />
      </div>
    );
  }

  return null;
}
