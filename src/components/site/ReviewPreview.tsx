const samples = {
  "partial-demolition": [
    [
      "Rear extension",
      "We needed the old extension down before our builder could start. Billy walked around the back with us and marked out exactly where the work would stop."
    ],
    [
      "Deck removal",
      "The deck was right against our back door, so access was my main concern. The crew explained how they’d get the timber out through the side gate."
    ],
    [
      "Shed removal",
      "I wanted the shed gone but still needed the slab. That detail was written into the quote, and the slab was there ready for me to use afterwards."
    ],
    [
      "Veranda removal",
      "We were keeping the paving under the veranda. It was good being able to point that out to the same person who talked us through the job."
    ]
  ],
  "strip-out": [
    [
      "Kitchen",
      "The cabinets and splashback had to go, but we wanted to keep the timber floor. Billy went through it with us before the crew started taking the kitchen apart."
    ],
    [
      "Bathroom",
      "Our tiler had given us a list of what needed to come out. We sent it over with a few photos, and Metro quoted against that list. Made the handover easy."
    ],
    [
      "Flooring",
      "We’d pulled up a corner of the old flooring and realised it was a bigger job than we thought. The crew took care of the rest, including the stubborn bits around the doorways."
    ],
    [
      "Shop fit-out",
      "Our landlord wanted the counters and display fittings removed. We could see from the quote what Metro would take out and what we needed to leave in the shop."
    ]
  ],
  "rubbish-removal": [
    [
      "Household furniture",
      "The old sofa was too awkward for us to get down the front steps. I sent a photo of the doorway as well as the sofa, so the crew knew what to expect."
    ],
    [
      "Garage clean-out",
      "Half the garage was rubbish and half was stuff we were keeping. They checked the two piles with me before loading up. I appreciated that."
    ],
    [
      "Yard clean-up",
      "The pile was behind the shed, a fair way from the driveway. They collected it from there, which saved me dragging everything out to the kerb."
    ],
    [
      "Renovation waste",
      "We had timber offcuts, plasterboard and broken tiles left after the kitchen reno. Being able to send photos of the whole pile made getting a quote straightforward."
    ]
  ]
} as const;

export function ReviewPreview({ service }: { service: keyof typeof samples }) {
  if (process.env.VERCEL_ENV !== "preview" && process.env.NODE_ENV !== "development") return null;

  return (
    <section aria-label="Sample reviews" className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="mb-6 text-3xl font-bold">Sample reviews</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {samples[service].map(([job, copy]) => (
          <article key={job} className="rounded-lg border border-neutral-300 bg-white p-5 text-neutral-900">
            <small>Sample review · Design preview</small>
            <h3 className="my-2 font-bold">{job}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
