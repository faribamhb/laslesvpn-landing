"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Container from "@/app/components/ui/Container";
import SectionHeading from "@/app/components/ui/SectionHeading";

type Testimonial = {
  key: string;
  name: string;
  location: string;
  rating: string;
  quote: string;
  avatar: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    key: "viezh",
    name: "Viezh Robert",
    location: "Warsaw, Poland",
    rating: "4.5",
    quote:
      '"Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best".',
    avatar: "/assets/Ellipse 175 (2).png",
  },
  {
    key: "yessica",
    name: "Yessica Christy",
    location: "Shanxi, China",
    rating: "4.5",
    quote:
      '"I like it because I like to travel far and still can connect with high speed.".',
    avatar: "/assets/Ellipse 175 (1).png",
  },
  {
    key: "kim",
    name: "Kim Young Jou",
    location: "Seoul, South Korea",
    rating: "4.5",
    quote:
      '"This is very unusual for my business that currently requires a virtual private network that has high security.".',
    avatar: "/assets/Ellipse 175.png",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () =>
    setActiveIndex(
      (index) => (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  const goNext = () =>
    setActiveIndex((index) => (index + 1) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="w-full bg-white">
      <Container className="flex flex-col items-center gap-10 py-16 lg:py-24">
        <SectionHeading
          align="center"
          title={
            <>
              Trusted by Thousands of <br /> Happy Customer
            </>
          }
          subtitle="These are the stories of our customers who have joined us with great pleasure when using this crazy feature."
        />

        <div className="w-full max-w-[1100px] overflow-hidden">
          <div className="flex flex-col gap-6 md:flex-row">
            {TESTIMONIALS.map((testimonial, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={testimonial.key}
                  className={`w-full shrink-0 flex-col gap-4 rounded-2xl border bg-white p-6 md:flex md:w-[380px] ${
                    isActive ? "flex" : "hidden"
                  } ${
                    isActive
                      ? "border-primary shadow-[0_20px_40px_-20px_rgba(245,56,56,0.35)]"
                      : "border-black/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Image
                        src={testimonial.avatar}
                        alt=""
                        width={50}
                        height={50}
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-ink">
                          {testimonial.name}
                        </span>
                        <span className="text-xs text-body">
                          {testimonial.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <span className="text-sm font-semibold text-ink">
                        {testimonial.rating}
                      </span>
                      <Star
                        size={16}
                        className="text-amber-400"
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-body">
                    {testimonial.quote}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((testimonial, index) => (
              <button
                key={testimonial.key}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to ${testimonial.name}'s testimonial`}
                aria-current={index === activeIndex}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? "w-8 bg-primary" : "w-2 bg-black/15"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary text-primary transition-colors hover:bg-primary/5"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-dark"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
