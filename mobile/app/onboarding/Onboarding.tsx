import { useState } from "react";
import FirstOnboardingRoute from "./First";
import SecondOnboardingRoute from "./Second";
import ThirdOnboardingRoute from "./Third";

interface OnboardingRoutesProp {
  onFinished: () => void;
}

const onboardingScreens = [
  FirstOnboardingRoute,
  SecondOnboardingRoute,
  ThirdOnboardingRoute,
];

export default function OnboardingRoutes({ onFinished }: OnboardingRoutesProp) {
  const [steps, setSteps] = useState(0);
  const Screen = onboardingScreens[steps];

  const handleNext = () => {
    if (steps < onboardingScreens.length - 1) {
      setSteps((prev) => prev + 1);
    } else {
      onFinished();
    }
  };
  return <Screen onDone={handleNext} />;
}
