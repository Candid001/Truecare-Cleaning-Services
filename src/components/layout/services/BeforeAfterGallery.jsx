import React from "react";
import kitchenBefore from "@assets/construction/kitchen-before.jpg";
import kitchenAfter from "@assets/construction/kitchen-after.jpg";
import tubBefore from "@assets/construction/tub-before.jpg";
import tubAfter from "@assets/construction/tub-after.jpg";
import vanityBefore from "@assets/construction/vanity-before.jpg";
import vanityAfter from "@assets/construction/vanity-after.jpg";
import stairsBefore from "@assets/construction/stairs-before.jpg";
import stairsAfter from "@assets/construction/stairs-after.jpg";

const pairs = [
  { label: "Bathtub & fixtures", before: tubBefore, after: tubAfter },
  { label: "Kitchen", before: kitchenBefore, after: kitchenAfter },
  { label: "Vanity", before: vanityBefore, after: vanityAfter },
  { label: "Stairs & floors", before: stairsBefore, after: stairsAfter },
];

const Tag = ({ children, after }) => (
  <span
    className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full text-white ${
      after ? "bg-btn-sec" : "bg-blue-tertiary/85"
    }`}
  >
    {children}
  </span>
);

const BeforeAfterGallery = () => (
  <section className="w-[92%] max-w-7xl mx-auto py-16 md:py-20">
    <div className="max-w-2xl mb-10 space-y-3">
      <p className="bg-muted-blue text-btn-primary font-medium text-sm w-fit px-3 py-1 rounded-sm">
        Before &amp; After
      </p>
      <h2 className="font-semibold text-3xl md:text-[40px] leading-tight">
        From Builders&apos; Mess to Move-In Ready
      </h2>
      <p className="text-grey-pri">
        A recent Regina post-construction job. Dust, paint buckets and debris on
        the left; the finished result on the right.
      </p>
    </div>
    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-10">
      {pairs.map((p) => (
        <div key={p.label} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <img src={p.before} alt={`${p.label} before cleaning`} loading="lazy" className="w-full h-full object-cover" />
              <Tag>Before</Tag>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <img src={p.after} alt={`${p.label} after cleaning`} loading="lazy" className="w-full h-full object-cover" />
              <Tag after>After</Tag>
            </div>
          </div>
          <p className="font-semibold">{p.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default BeforeAfterGallery;
