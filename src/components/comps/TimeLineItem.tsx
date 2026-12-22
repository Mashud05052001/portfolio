import { TEducation } from "@/src/types";
import MotionElement from "../motionDiv/MotionElement";
import moment from "moment";

type TProps = {
  education: TEducation;
  index: number;
};

export default function TimelineItem({ education, index }: TProps) {
  return (
    <MotionElement
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="relative flex gap-4 dark:text-white sm:gap-6 md:gap-8"
    >
      {/* Timeline line */}
      <div className="absolute left-[111px] top-0 block h-full w-[2px] bg-blue-100 dark:bg-blue-500/60 sm:left-[151px] md:left-[167px]" />

      {/* Date */}
      <div className="w-24 shrink-0 pt-1 text-xs font-medium text-slate-500 dark:text-slate-300 sm:w-32 sm:text-sm">
        <span>{moment(education?.startDate).format("MM/YYYY")}</span>
        <span className="mx-1">-</span>
        <span>
          {education?.endDate ? (
            moment(education?.endDate).format("MM/YYYY")
          ) : (
            <>Running</>
          )}
        </span>
      </div>

      {/* Timeline dot */}
      <div className="z-10 mt-2 flex h-4 w-4 shrink-0">
        <MotionElement
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.4, delay: index * 0.2 }}
          className="h-full w-full rounded-full border-4 border-white bg-blue-500 shadow-sm dark:border-slate-900 dark:bg-blue-300"
        >
          <></>
        </MotionElement>
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <h3 className="mb-1 font-bold text-slate-900 dark:text-white sm:text-xl">
          {education?.course}
        </h3>
        <h4 className="mb-2 text-sm text-blue-700 dark:text-blue-200 sm:text-lg">
          {education?.institution}
        </h4>
        {/* {description && (
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
            {description}
          </p>
        )} */}
      </div>
    </MotionElement>
  );
}
