import { CoreLessonPage, coreLessonMetadata } from "@/features/lesson/core-lesson-page";
import { ThreeNumbersLesson } from "@/features/lesson/lessons/three-numbers";

export const generateMetadata = () => coreLessonMetadata("klaim");

export default function Page() {
  return (
    <CoreLessonPage id="klaim">
      <ThreeNumbersLesson />
    </CoreLessonPage>
  );
}
