"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Alignment,
  Fit,
  Layout,
  RuntimeLoader,
  useRive,
  useViewModelInstanceBoolean,
} from "@rive-app/react-canvas";

RuntimeLoader.setWasmUrl("/rive/rive.wasm");

const STATE_MACHINE = "PanduMachine";

function PanduRiveLive({
  engaged,
  celebrate,
}: {
  engaged: boolean;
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

  const { setValue: setEngaged } = useViewModelInstanceBoolean(
    "isEngaged",
    rive?.viewModelInstance,
  );
  const { setValue: setCelebrate } = useViewModelInstanceBoolean(
    "isCelebrate",
    rive?.viewModelInstance,
  );

  useEffect(() => {
    setEngaged(engaged);
  }, [engaged, setEngaged]);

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
  engaged,
  celebrate,
}: {
  hasRiv: boolean;
  engaged: boolean;
  celebrate: boolean;
}) {
  const [selfHover, setSelfHover] = useState(false);
  const active = engaged || selfHover;

  return (
    <div
      className={`pandu-hero-stage${active ? " is-engaged" : ""}${celebrate ? " is-celebrate" : ""}`}
      onMouseEnter={() => setSelfHover(true)}
      onMouseLeave={() => setSelfHover(false)}
    >
      {hasRiv ? (
        <PanduRiveLive engaged={active} celebrate={celebrate} />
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
