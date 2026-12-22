import { TClassName } from "@/src/types";
import Image from "next/image";
import MotionElement from "../../motionDiv/MotionElement";
import ResumeButton from "./ResumeButton";
import myPicture from "../../../assets/myPicture.jpg";

export default function Designation({ className }: TClassName) {
  return (
    <section
      className={`relative flex min-h-[calc(100svh-65px)] items-center overflow-hidden ${className} `}
      id="home"
    >
      <div className="section-container py-16 sm:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <MotionElement
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="soft-chip mb-5">Full Stack Developer</span>
            <h1 className="mb-4 text-4xl font-bold text-slate-950 dark:text-white sm:text-5xl">
              Mashudur Rahman Mahi
            </h1>
            <h2 className="mb-6 text-2xl font-semibold text-blue-700 dark:text-blue-200">
              Full Stack Developer
            </h2>
            <p className="section-copy mb-8 max-w-xl">
              I build scalable MERN and Next.js applications with clean UI,
              reliable APIs, and production-ready deployment workflows.
            </p>
            <ResumeButton />
          </MotionElement>

          <MotionElement
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[25rem]"
          >
            <div className="relative aspect-square overflow-hidden rounded-lg border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-300/60 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40">
              <Image
                // src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80"
                src={myPicture}
                alt="Mashudur Rahman Mahi"
                className="rounded-md object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 288px"
              />
            </div>
          </MotionElement>
        </div>
      </div>
    </section>
  );
}
