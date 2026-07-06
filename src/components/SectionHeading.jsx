import React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center"
}) {
  const alignment =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`mx-auto flex max-w-3xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span className="rounded-full bg-dental-50 px-4 py-2 text-sm font-semibold text-dental-700">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {text && <p className="text-base leading-8 text-slate-600">{text}</p>}
    </div>
  );
}
