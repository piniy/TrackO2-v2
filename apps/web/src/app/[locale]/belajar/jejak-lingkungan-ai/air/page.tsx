import { CoreLessonPage, coreLessonMetadata } from "@/features/lesson/core-lesson-page";
import { WaterLesson } from "@/features/lesson/lessons/water";

export const generateMetadata = () => coreLessonMetadata("air");

export default function Page() {
  return (
    <CoreLessonPage id="air">
      <WaterLesson />
    </CoreLessonPage>
  );
}
