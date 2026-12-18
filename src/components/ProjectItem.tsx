"use client";

import { useState } from "react";
import type { Project } from "@/lib/content";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import PrototypeModal from "./PrototypeModal";

export default function ProjectItem({ project }: { project: Project }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [protoOpen, setProtoOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <Reveal as="article">
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        aria-label={`View ${project.title} full size`}
        className="group relative -mx-6 block aspect-[788/364] w-[calc(100%+48px)] cursor-zoom-in overflow-hidden bg-surface text-left lg:mx-0 lg:w-full lg:rounded-[12px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </button>

      <div className="pt-4">
        {/* Phones: title and period share a row, tags run full width below. Desktop: tags sit under the title. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 lg:flex-nowrap lg:items-start lg:gap-4">
          <div className="contents lg:flex lg:flex-col lg:gap-1">
            <h2 className="order-1 text-base text-foreground lg:order-none">
              {project.title}
            </h2>
            <p className="order-3 basis-full text-sm text-tag lg:order-none lg:basis-auto">
              {project.tags}
            </p>
          </div>
          <span className="order-2 shrink-0 text-sm text-muted lg:order-none lg:mr-4 lg:text-base">
            {project.period}
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          <span
            aria-hidden="true"
            className="hidden w-px shrink-0 self-stretch bg-border lg:block"
          />
          <p className="text-sm font-light text-description">
            {project.description}
          </p>
        </div>

        {project.tryUrl || project.videoUrl ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tryUrl && project.tryExternal ? (
              <a
                href={project.tryUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center rounded-full border border-border px-4 py-1.5 text-sm text-foreground transition-colors hover:bg-surface active:opacity-70"
              >
                {project.tryLabel ?? "Try it out"}
              </a>
            ) : project.tryUrl ? (
              <button
                type="button"
                onClick={() => setProtoOpen(true)}
                className="inline-flex items-center rounded-full border border-border px-4 py-1.5 text-sm text-foreground transition-colors hover:bg-surface active:opacity-70"
              >
                Try it out
              </button>
            ) : null}
            {project.videoUrl ? (
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="inline-flex items-center rounded-full border border-border px-4 py-1.5 text-sm text-foreground transition-colors hover:bg-surface active:opacity-70"
              >
                See how it works
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {protoOpen && project.tryUrl && !project.tryExternal ? (
        <PrototypeModal
          title={project.title}
          url={project.tryUrl}
          options={project.tryOptions}
          variant={project.tryMobile ? "mobile" : "full"}
          onClose={() => setProtoOpen(false)}
        />
      ) : null}

      {videoOpen && project.videoUrl ? (
        <PrototypeModal
          title={project.title}
          url={project.videoUrl}
          variant="media"
          onClose={() => setVideoOpen(false)}
        />
      ) : null}

      <Lightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        slides={[{ src: project.image, alt: project.title }]}
      />
    </Reveal>
  );
}
