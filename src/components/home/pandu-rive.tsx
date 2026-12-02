"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import {
  Alignment,
  Fit,
  Layout,
  RuntimeLoader,
  useRive,
  useViewModelInstanceBoolean,
  useViewModelInstanceNumber,
} from "@rive-app/react-canvas";

RuntimeLoader.setWasmUrl("/rive/rive.wasm");

const STATE_MACHINE = "PanduMachine";

function PanduRiveLive({
  activeStep,
  celebrate,
}: {
  activeStep: number;
  celebrate: boolean;
}) {
  const layout = useMemo(
    () => new Layout({ fit: Fit.Contain, alignment: Alignment.BottomCenter }),
    [],
  );

  const { rive, RiveComponent } = useRive(
    {
      src: "/pandu/pandu.riv",
      artboard: "Pandu",
      stateMachine: STATE_MACHINE,
      autoBind: true,
      autoplay: true,
      layout,
    },
    { useOffscreenRenderer: false },
  );

  const { setValue: setActiveStep } = useViewModelInstanceNumber(
    "activeStep",
    rive?.viewModelInstance,
  );
  const { setValue: setCelebrate } = useViewModelInstanceBoolean(
    "isCelebrate",
    rive?.viewModelInstance,
  );

  useEffect(() => {
    setActiveStep(activeStep);
  }, [activeStep, setActiveStep]);

  useEffect(() => {
    setCelebrate(celebrate);
  }, [celebrate, setCelebrate]);

  return (
    <RiveComponent
      className="pandu-rive-canvas"
      aria-label="Animasi karakter Pandu BPS Kabupaten Solok Selatan"
    />
  );
}

export function PanduRiveStage({
  hasRiv,
  activeStep = 0,
  celebrate,
}: {
  hasRiv: boolean;
  activeStep?: number;
  celebrate: boolean;
}) {
  const step = activeStep >= 1 && activeStep <= 7 ? activeStep : 0;

  return (
    <div
      className={`pandu-hero-stage${celebrate ? " is-celebrate" : ""}`}
    >
      {hasRiv ? (
        <PanduRiveLive activeStep={step} celebrate={celebrate} />
      ) : (
        <Image
          src="/pandu/pointing.webp"
          alt="Karakter Pandu BPS Kabupaten Solok Selatan"
          width={360}
          height={440}
          priority
          unoptimized
          className="pandu-fallback-img"
        />
      )}
    </div>
  );
}
