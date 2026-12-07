"use client";

import { useEffect, useRef, useState } from "react";
import { KECAMATAN_LIST } from "@/src/data/bengkalis";
import detailedData from "@/src/data/bengkalis-detailed.json";
import { filterKecamatan } from "@/src/lib/kecamatan";
import { ThreeMapScene } from "@/src/features/map/ThreeMapScene";
import { MapSidebar } from "@/src/features/map/MapSidebar";
import {
  MapOverlayControls,
  type SelectedDesaInfo,
} from "@/src/features/map/MapOverlayControls";

interface BengkalisInteractiveMapProps {
  embedded?: boolean;
}

export default function BengkalisInteractiveMap({
  embedded = false,
}: BengkalisInteractiveMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const threeRef = useRef<ThreeMapScene | null>(null);

  const [search, setSearch] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [selectedDesa, setSelectedDesa] = useState<SelectedDesaInfo | null>(null);
  const [isTilt, setIsTilt] = useState(false);

  const filteredKecamatan = filterKecamatan(KECAMATAN_LIST, search);
  const activeKec = KECAMATAN_LIST.find((k) => k.slug === selectedSlug) ?? null;

  const getThreeDist = (span?: number): number =>
    Math.max(2.1, Math.min(4.6, (span ?? 2.4) * 1.25));

  const resetAllView = () => {
    setSelectedSlug(null);
    setSelectedDesa(null);
    threeRef.current?.focusXY(-0.15, 0.05, 11.4, isTilt);
  };

  const handleSelectKecamatan = (slug: string) => {
    setSelectedSlug(slug);
    setSelectedDesa(null);
    const kData = detailedData.kecamatans.find((k) => k.slug === slug);
    if (kData) {
      threeRef.current?.focusXY(kData.center[0], kData.center[1], getThreeDist(kData.span), isTilt);
    }
  };

  const toggleTilt = () => {
    const next = !isTilt;
    setIsTilt(next);
    const kData = detailedData.kecamatans.find((k) => k.slug === selectedSlug);
    if (kData) {
      threeRef.current?.focusXY(kData.center[0], kData.center[1], getThreeDist(kData.span), next);
    } else {
      threeRef.current?.focusXY(-0.15, 0.05, 11.4, next);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const three = new ThreeMapScene(container, {
      onSelectKecamatan: handleSelectKecamatan,
      onSelectDesa: (info) => setSelectedDesa(info),
    });
    threeRef.current = three;

    return () => {
      three.destroy();
      threeRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    threeRef.current?.setSelection(selectedSlug, selectedDesa?.name ?? null);
  }, [selectedSlug, selectedDesa]);

  const outerHeight = embedded ? "h-[580px] sm:h-[640px]" : "h-screen";

  return (
    <div
      className={`flex w-full flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-white shadow-sm lg:flex-row ${outerHeight}`}
    >
      <MapSidebar
        search={search}
        onSearchChange={setSearch}
        selectedSlug={selectedSlug}
        onResetAll={resetAllView}
        onSelectKecamatan={handleSelectKecamatan}
        kecamatanList={filteredKecamatan}
      />

      <div className="relative flex-1 bg-[#63a6d0]">
        <div ref={containerRef} className="h-full w-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: "inset 0 0 28px rgba(99, 166, 208, 0.55)" }}
        />
        <MapOverlayControls
          isTilt={isTilt}
          onZoomIn={() => threeRef.current?.zoomStep(0.75)}
          onZoomOut={() => threeRef.current?.zoomStep(1.3)}
          onReset={resetAllView}
          onToggleTilt={toggleTilt}
          activeKec={activeKec}
          selectedDesa={selectedDesa}
        />
      </div>
    </div>
  );
}
