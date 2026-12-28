import { CoreLessonPage, coreLessonMetadata } from "@/features/lesson/core-lesson-page";
import { GridLocationLesson } from "@/features/lesson/lessons/grid-location";

export const generateMetadata = () => coreLessonMetadata("lokasi");

export default function Page() {
  return (
    <CoreLessonPage id="lokasi">
      <GridLocationLesson />
    </CoreLessonPage>
  );
}
